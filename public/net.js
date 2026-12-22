// Online: zuerst über den Raum-Server bei Cloudflare, sonst direkt von Gerät zu Gerät (PeerJS)
const PRE='sperrstunde-v2-';
const load=()=>window.Peer?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='lib/peerjs.min.js';s.onload=r;s.onerror=()=>j(new Error('Verbindungsmodul fehlt'));document.head.append(s)});
export const newCode=()=>Array.from({length:4},()=>'ABCDEFGHKLMNPRSTUVWXYZ'[Math.random()*22|0]).join('');
let mode;const kind=async()=>mode||(mode=await(async()=>{try{const c=new AbortController(),t=setTimeout(()=>c.abort(),4000),r=await fetch('/ws/ping',{signal:c.signal,cache:'no-store'});clearTimeout(t);return(await r.text())==='ok'?'ws':'p2p'}catch{return'p2p'}})());
const E=t=>Object.assign(new Error(t),{type:t});
class Sock{ // WebSocket mit Wiederverbindung
 constructor(url,on){this.url=url;this.on=on;this.q=[]}
 open(){return new Promise((res,rej)=>{let ok=0;const go=()=>{if(this.bye)return;const w=this.w=new WebSocket(this.url);const t=setTimeout(()=>w.readyState===0&&w.close(),9000);w.onopen=()=>{clearTimeout(t);this.n=0;this.hb=setInterval(()=>{if(w.readyState===1)w.send('ping')},20000);this.on.open?.();this.q.splice(0).forEach(m=>w.send(m));setTimeout(()=>{if(!ok&&w.readyState===1){ok=1;res()}},180)};w.onmessage=e=>{if(e.data!=='pong')this.on.msg(JSON.parse(e.data))};w.onclose=e=>{clearTimeout(t);clearInterval(this.hb);if(this.bye||this.w!==w)return;const c=e.code;if(c===4009||c===4004||c===4003||c===4000){const x=E(c===4009?'belegt':c===4004?'kein-raum':'voll');if(!ok){ok=1;rej(x)}else this.on.end?.(x);return}if(c===4001)return;if(!ok&&(this.n||0)>2){ok=1;rej(E('netz'));return}this.on.down?.();this.n=(this.n||0)+1;setTimeout(go,Math.min(6000,500*this.n))}};this.vis=()=>{if(document.visibilityState==='visible'&&this.w.readyState>1&&!this.bye)go()};document.addEventListener('visibilitychange',this.vis);go()})}
 send(m){const s=JSON.stringify(m);if(this.w?.readyState===1)this.w.send(s);else if(this.q.length<40)this.q.push(s)}
 close(){this.bye=1;clearInterval(this.hb);document.removeEventListener('visibilitychange',this.vis);this.w?.close()}}
const ws=(code,role,id,n)=>`${location.protocol==='http:'?'ws':'wss'}://${location.host}/ws/${code}?role=${role}&id=${encodeURIComponent(id)}&n=${encodeURIComponent(n||'')}`;
export class Host{constructor(h,id){this.h=h;this.id=id;this.c=new Map()}
 async open(code){this.code=code;if(await kind()==='ws'){this.s=new Sock(ws(code,'host',this.id),{msg:m=>{if(m.t==='_join')this.h.join(m.id,m.n);else if(m.t==='_leave')this.h.leave(m.id);else if(m.t==='_msg')this.h.msg(m.id,m.m)},down:()=>this.h.down?.(),open:()=>this.h.up?.(),end:e=>this.h.end?.(e)});await this.s.open();return code}
  await load();return new Promise((res,rej)=>{const p=this.p=new Peer(PRE+code,window.__peer||{});let ok=0;p.on('open',()=>{ok=1;res(code)});p.on('error',e=>{if(!ok)rej(E(e.type==='unavailable-id'?'belegt':'netz'))});p.on('disconnected',()=>{if(!p.destroyed)setTimeout(()=>{try{p.reconnect()}catch{}},1500)});p.on('connection',c=>{let id=null;c.on('data',m=>{if(m.t==='hello'){id=String(m.id).slice(0,40);const o=this.c.get(id);this.c.set(id,c);if(o&&o!==c)o.close();this.h.join(id,String(m.n||'Gast').slice(0,14))}else if(id&&this.c.get(id)===c)this.h.msg(id,m)});const bye=()=>{if(id&&this.c.get(id)===c){this.c.delete(id);this.h.leave(id)}};c.on('close',bye);c.on('error',bye)})})}
 all(m){if(this.s)this.s.send({m});else for(const c of this.c.values())if(c.open)c.send(m)}
 to(id,m){if(this.s)this.s.send({to:id,m});else{const c=this.c.get(id);if(c?.open)c.send(m)}}
 close(){this.s?.close();this.p?.destroy()}}
export class Client{constructor(h){this.h=h}
 async open(code,id,n){if(await kind()==='ws'){this.s=new Sock(ws(code,'gast',id,n),{msg:m=>{if(m.t==='_host')m.on?this.h.up?.():this.h.hostGone?.();else if(m.t!=='_ok')this.h.msg(m)},down:()=>this.h.down?.(),open:()=>this.h.up?.(),end:e=>this.h.end?.(e)});return this.s.open()}
  await load();this.a=[code,id,n];return new Promise((res,rej)=>{const p=this.p=new Peer(undefined,window.__peer||{});let ok=0;const t=setTimeout(()=>{if(!ok)rej(E('netz'))},15000);p.on('open',()=>this.dial(()=>{ok=1;clearTimeout(t);res()}));p.on('error',e=>{if(!ok){clearTimeout(t);rej(E(e.type==='peer-unavailable'?'kein-raum':'netz'))}else if(e.type==='peer-unavailable')setTimeout(()=>this.re(),3000)})})}
 dial(cb){const[code,id,n]=this.a,c=this.c=this.p.connect(PRE+code,{reliable:true});c.on('open',()=>{c.send({t:'hello',id,n});cb?.();this.h.up?.()});c.on('data',m=>this.h.msg(m));c.on('close',()=>{if(this.bye||this.c!==c)return;this.h.down?.();setTimeout(()=>this.re(),1500)})}
 re(){if(this.bye||this.c?.open)return;if(this.p.disconnected&&!this.p.destroyed)try{this.p.reconnect()}catch{}this.dial()}
 send(m){if(this.s)this.s.send(m);else if(this.c?.open)this.c.send(m);else this.h.down?.()}
 close(){this.bye=1;this.s?.close();this.p?.destroy()}}
