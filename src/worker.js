// Cloudflare-Worker: liefert das Spiel aus und vermittelt Online-Räume (ein Durable Object je Raumcode)
import {DurableObject} from 'cloudflare:workers';
const CODE = /^\/ws\/([A-Z]{4})$/;
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/ws/ping') return new Response('ok', {headers: {'cache-control': 'no-store'}});
    const m = url.pathname.match(CODE);
    if (m) {
      if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket erwartet', {status: 426});
      return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
    }
    return env.ASSETS.fetch(req);
  }
};
const MAX = 12, LIMIT = 200_000;
export class Room extends DurableObject {
  constructor(ctx, env) { super(ctx, env); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); }
  socks(role) { return this.ctx.getWebSockets(role); }
  info(ws) { return ws.deserializeAttachment() || {}; }
  send(ws, m) { try { ws.send(JSON.stringify(m)); } catch {} }
  async fetch(req) {
    const q = new URL(req.url).searchParams, role = q.get('role') === 'host' ? 'host' : 'gast', id = (q.get('id') || '').slice(0, 40), n = (q.get('n') || 'Gast').slice(0, 14);
    const [a, b] = Object.values(new WebSocketPair());
    const no = c => { b.accept(); b.close(c, ''); return new Response(null, {status: 101, webSocket: a}); };
    if (!id) return no(4000);
    const host = this.socks('host');
    if (role === 'host') {
      if (host.length && this.info(host[0]).id !== id) return no(4009); // Code belegt
      for (const h of host) { h.serializeAttachment({alt: 1}); h.close(4001, ''); }
    } else {
      const own = await this.ctx.storage.get('host');
      if (!host.length && !own) return no(4004); // Raum gibt es nicht
      if (this.socks('gast').length >= MAX) return no(4003);
      for (const g of this.socks('gast')) if (this.info(g).id === id) { g.serializeAttachment({alt: 1}); g.close(4001, ''); }
    }
    this.ctx.acceptWebSocket(b, [role]);
    b.serializeAttachment({role, id, n});
    if (role === 'host') {
      await this.ctx.storage.put('host', id); await this.ctx.storage.deleteAlarm();
      for (const g of this.socks('gast')) { const i = this.info(g); if (!i.alt) { this.send(b, {t: '_join', id: i.id, n: i.n}); this.send(g, {t: '_host', on: 1}); } }
    } else {
      this.send(b, {t: '_ok', host: host.length > 0});
      for (const h of host) this.send(h, {t: '_join', id, n});
    }
    return new Response(null, {status: 101, webSocket: a});
  }
  webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > LIMIT) return;
    const i = this.info(ws); let m; try { m = JSON.parse(msg); } catch { return; }
    if (i.role === 'host') {
      if (m.to) { for (const g of this.socks('gast')) if (this.info(g).id === m.to) this.send(g, m.m); }
      else for (const g of this.socks('gast')) this.send(g, m.m);
    } else if (i.role === 'gast') for (const h of this.socks('host')) this.send(h, {t: '_msg', id: i.id, m});
  }
  async webSocketClose(ws) { await this.gone(ws); }
  async webSocketError(ws) { await this.gone(ws); }
  async gone(ws) {
    const i = this.info(ws); if (i.alt) return; ws.serializeAttachment({alt: 1});
    if (i.role === 'host') { for (const g of this.socks('gast')) this.send(g, {t: '_host', on: 0}); await this.ctx.storage.setAlarm(Date.now() + 20 * 60 * 1000); }
    else if (i.role === 'gast') for (const h of this.socks('host')) this.send(h, {t: '_leave', id: i.id});
  }
  async alarm() { if (this.socks('host').some(h => !this.info(h).alt)) return; for (const g of this.socks('gast')) g.close(4004, ''); await this.ctx.storage.deleteAll(); }
}
