// SPERRSTUNDE – Spielregeln (ohne Grafik, läuft auch in Node zum Simulieren)
export const D4=[[1,0],[0,1],[-1,0],[0,-1]];
export const XP=[0,7,18,34];
export const LV=['Blau','Gelb','Orange','Rot'];
// n Name, r Reichweite, d Würfel, h Treffer ab, p Wucht, l laut, o öffnet Türen (1 leise, 2 laut), v Wert für KI
// n Name, r Reichweite, d Würfel, h Treffer ab, p Wucht, l laut, o öffnet Türen (1 leise, 2 laut), v Wert für KI, t Seltenheit 0–3
// x zusätzliche Ziele je Treffer, dm Schaden je Treffer, am Ladungen (danach leer), f Kampfart, s Klang [Name,Tonhöhe], e Wirkung, i Hinweis
export const W={
 // --- Nahkampf ---
 pan:{n:'Bratpfanne',r:[0,0],d:2,h:5,p:1,v:1,t:0,f:'mel',s:['clang',1]},
 knife:{n:'Kampfmesser',r:[0,0],d:2,h:4,p:1,v:2,t:0,f:'mel',c:1,s:['slice',1.2]},
 bat:{n:'Baseballschläger',r:[0,0],d:2,h:4,p:1,v:3,t:0,f:'mel',s:['crush',1]},
 crow:{n:'Brecheisen',r:[0,0],d:2,h:5,p:1,o:1,v:2,t:0,f:'mel',s:['clang',.9]},
 wrench:{n:'Rohrzange',r:[0,0],d:2,h:4,p:1,o:1,v:3,t:0,f:'mel',s:['clang',.8]},
 shovel:{n:'Spaten',r:[0,0],d:2,h:4,p:2,v:5,t:0,f:'mel',c:1,s:['clang',1.1]},
 guitar:{n:'E-Gitarre',r:[0,0],d:3,h:4,p:1,l:1,v:5,t:1,f:'mel',s:['twang',1],i:'Ein letztes Konzert'},
 nbat:{n:'Nagelkeule',r:[0,0],d:3,h:4,p:1,v:5,t:1,f:'mel',s:['crush',.95]},
 tomahawk:{n:'Tomahawk',r:[0,0],d:2,h:3,p:1,v:5,t:1,f:'mel',c:1,s:['slice',1]},
 karambit:{n:'Karambit',r:[0,0],d:4,h:5,p:1,v:5,t:1,f:'mel',c:1,s:['slice',1.35]},
 axe:{n:'Feuerwehraxt',r:[0,0],d:2,h:4,p:2,o:2,v:6,t:1,f:'mel',c:1,s:['slice',.8]},
 machete:{n:'Machete',r:[0,0],d:2,h:3,p:2,v:7,t:1,f:'mel',c:1,s:['slice',1]},
 spear:{n:'Speer',r:[0,1],d:2,h:4,p:2,v:6,t:1,f:'mel',c:1,s:['slice',.9],i:'Reicht auf das Nachbarfeld'},
 mace:{n:'Morgenstern',r:[0,0],d:3,h:4,p:2,v:7,t:1,f:'mel',s:['crush',.8]},
 sledge:{n:'Vorschlaghammer',r:[0,0],d:2,h:4,p:2,dm:2,x:1,o:2,v:8,t:2,f:'mel',s:['crush',.7],i:'Jeder Treffer erwischt noch einen'},
 taser:{n:'Elektroknüppel',r:[0,0],d:3,h:4,p:1,x:1,v:7,t:2,f:'mel',e:'zap',s:['zap',1],i:'Der Schlag springt über'},
 katana:{n:'Katana',r:[0,0],d:4,h:4,p:1,v:7,t:2,f:'mel',c:1,s:['slice',1.15]},
 sword:{n:'Langschwert',r:[0,0],d:3,h:3,p:2,v:8,t:2,f:'mel',c:1,s:['slice',.9]},
 sawbat:{n:'Sägeblattkeule',r:[0,0],d:4,h:4,p:2,v:8,t:2,f:'mel',c:1,s:['slice',.75]},
 scythe:{n:'Sense',r:[0,0],d:3,h:4,p:2,x:1,v:9,t:3,f:'mel',c:1,s:['slice',.7],i:'Mäht zwei auf einmal'},
 fsword:{n:'Flammenschwert',r:[0,0],d:4,h:3,p:2,v:10,t:3,f:'mel',e:'fire',s:['flame',1.2],i:'Setzt alles in Brand'},
 saw:{n:'Kettensäge',r:[0,0],d:5,h:5,p:2,l:1,o:2,v:9,t:2,f:'beam',s:['saw',1],i:'Gedrückt halten und durchziehen'},
 // --- Pistolen ---
 pistol:{n:'Pistole',r:[0,1],d:2,h:5,p:1,l:1,v:3,t:0,f:'tap',s:['pistol',1]},
 nail:{n:'Nagelpistole',r:[0,1],d:3,h:5,p:1,v:4,t:0,f:'tap',s:['nail',1],i:'Leise'},
 revolver:{n:'Magnum-Revolver',r:[0,2],d:2,h:4,p:2,l:1,v:6,t:1,f:'tap',s:['rifle',1.1]},
 spistol:{n:'Schalldämpferpistole',r:[0,2],d:2,h:4,p:1,v:6,t:1,f:'tap',s:['sil',1],i:'Lautlos'},
 apistol:{n:'Reihenfeuerpistole',r:[0,1],d:4,h:5,p:1,l:1,v:5,t:1,f:'auto',s:['pistol',1.2]},
 flare:{n:'Leuchtpistole',r:[0,2],d:1,h:3,p:2,x:2,am:4,v:5,t:1,f:'boom',e:'fire',s:['launch',1.4],i:'Setzt eine Gruppe in Brand'},
 // --- Maschinenpistolen und Flinten ---
 smg:{n:'Maschinenpistole',r:[0,1],d:4,h:5,p:1,l:1,v:6,t:1,f:'auto',s:['smg',1]},
 ssmg:{n:'Flüster-MP',r:[0,1],d:4,h:5,p:1,v:7,t:2,f:'auto',s:['sil',1.15],i:'Lautlos'},
 drum:{n:'Trommel-MP',r:[0,1],d:6,h:5,p:1,l:1,v:8,t:2,f:'auto',s:['smg',.88]},
 sawn:{n:'Abgesägte',r:[0,0],d:2,h:3,p:2,x:1,l:1,v:6,t:1,f:'pel',s:['shotgun',1.1],i:'Verheerend, aber nur ganz nah'},
 shotgun:{n:'Schrotflinte',r:[0,1],d:2,h:4,p:2,l:1,v:6,t:1,f:'pel',s:['shotgun',1]},
 double:{n:'Doppelflinte',r:[0,1],d:2,h:3,p:2,x:1,l:1,v:8,t:2,f:'pel',s:['shotgun',.9]},
 autosg:{n:'Automatikflinte',r:[0,1],d:4,h:4,p:2,l:1,v:9,t:3,f:'pel',s:['shotgun',1.15]},
 // --- Gewehre ---
 rifle:{n:'Jagdgewehr',r:[1,4],d:2,h:3,p:1,l:1,v:6,t:1,f:'tap',s:['rifle',1]},
 ar:{n:'Sturmgewehr',r:[0,3],d:4,h:4,p:1,l:1,v:9,t:2,f:'auto',s:['rifle',1.3]},
 ak:{n:'Altes Sturmgewehr',r:[0,2],d:4,h:5,p:2,l:1,v:9,t:2,f:'auto',s:['rifle',1.12]},
 dmr:{n:'Präzisionsgewehr',r:[1,4],d:3,h:3,p:2,l:1,v:9,t:2,f:'scope',s:['rifle',1.05]},
 sniper:{n:'Scharfschützengewehr',r:[1,6],d:2,h:2,p:2,dm:2,v:9,t:2,f:'scope',s:['sil',.75],i:'Leise. Halten zum Zielen, loslassen zum Schießen'},
 amr:{n:'Panzerbüchse',r:[1,6],d:1,h:2,p:3,dm:4,x:3,l:1,v:9,t:3,f:'scope',e:'pierce',s:['rifle',.7],i:'Geht durch alle hindurch'},
 // --- Schweres Gerät ---
 bow:{n:'Armbrust',r:[1,3],d:1,h:3,p:2,v:5,t:1,f:'scope',s:['bow',1],i:'Lautlos'},
 lmg:{n:'Maschinengewehr',r:[0,3],d:6,h:5,p:2,l:1,v:10,t:3,f:'auto',s:['rifle',1.2]},
 mini:{n:'Minigun',r:[0,2],d:10,h:5,p:2,l:1,am:6,v:11,t:3,f:'auto',s:['smg',1.25],i:'Sechsmal Dauerfeuer, dann leer'},
 disc:{n:'Sägeblattwerfer',r:[0,2],d:2,h:4,p:2,x:2,v:9,t:2,f:'tap',e:'pierce',c:1,s:['launch',1.6],i:'Das Blatt fliegt durch alle hindurch'},
 flamer:{n:'Flammenwerfer',r:[0,1],d:4,h:3,p:2,x:1,am:6,v:10,t:3,f:'beam',e:'fire',s:['flame',1],i:'Gedrückt halten und schwenken'},
 tesla:{n:'Blitzwerfer',r:[0,2],d:3,h:3,p:2,x:2,v:10,t:3,f:'beam',e:'zap',s:['zap',.9],i:'Blitze springen von Zombie zu Zombie'},
 gl:{n:'Granatwerfer',r:[1,3],d:2,h:3,p:3,x:3,dm:2,l:1,am:5,v:10,t:3,f:'boom',e:'boom',s:['launch',1]},
 rpg:{n:'Raketenwerfer',r:[1,4],d:1,h:2,p:3,x:7,dm:4,l:1,am:2,v:10,t:3,f:'boom',e:'boom',s:['launch',.7],i:'Zwei Raketen. Danach ist Ruhe.'},
 // --- Werfen ---
 molotov:{n:'Molotow',r:[0,1],d:0,h:0,p:9,l:1,v:8,t:1,one:1,e:'fire'},
 frag:{n:'Splittergranate',r:[1,2],d:0,h:0,p:9,l:1,v:8,t:1,one:1,e:'boom'},
 pipe:{n:'Rohrbombe',r:[1,2],d:0,h:0,p:9,l:1,v:8,t:1,one:1,e:'boom',i:'Selbst gebaut, trifft alle auf einem Feld'},
 inc:{n:'Brandgranate',r:[1,2],d:0,h:0,p:9,v:8,t:2,one:1,e:'fire',i:'Kein Lärm'},
 flash:{n:'Blendgranate',r:[0,2],d:0,h:0,p:0,v:5,t:1,one:1,st:1,i:'Zombies auf dem Feld setzen eine Runde aus'},
 med:{n:'Verbandskasten',item:1,v:7},
 energy:{n:'Energydrink',item:1,v:4},
 lamp:{n:'Taschenlampe',item:1,v:3}
};
export const TIER=['Einfach','Gut','Selten','Legendär'];
export const SK={
 free:{n:'Flink',t:'Der erste Schritt jeder Runde ist gratis.'},
 melee:{n:'Nahkämpfer',t:'+1 Würfel im Nahkampf.'},
 ranged:{n:'Schütze',t:'+1 Würfel im Fernkampf.'},
 search:{n:'Spürnase',t:'Findet beim Durchsuchen zwei Dinge.'},
 door:{n:'Türknacker',t:'Öffnet Türen ohne Werkzeug, leise und mit 1 Aktion.'},
 medic:{n:'Sanitäter',t:'Heilt immer voll und kann Gefallene ohne Aktion aufheben.'},
 slip:{n:'Aalglatt',t:'Zombies halten dich beim Weggehen nicht auf.'},
 act:{n:'Tatendrang',t:'+1 Aktion pro Runde.'},
 sharp:{n:'Treffsicher',t:'+1 auf jeden Würfelwurf.'},
 power:{n:'Wuchtig',t:'+1 Wucht bei jedem Angriff.'},
 quiet:{n:'Leisetreter',t:'Deine Angriffe und Türen machen keinen Lärm.'}
};
export const CH={
 mara:{n:'Mara',j:'Notfallsanitäterin',s:'medic',w:['bat','med'],hp:3,o:['free','search'],r:['act','slip']},
 jonte:{n:'Jonte',j:'Hafenarbeiter',s:'door',w:['crow'],hp:4,o:['melee','power'],r:['act','sharp']},
 aylin:{n:'Aylin',j:'Fahrradkurierin',s:'free',w:['bat'],hp:3,o:['slip','melee'],r:['act','sharp']},
 bruno:{n:'Bruno',j:'Koch',s:'melee',w:['pan'],hp:4,o:['power','search'],r:['sharp','act']},
 svea:{n:'Svea',j:'Polizistin',s:'ranged',w:['pistol'],hp:3,o:['quiet','free'],r:['sharp','act']},
 hinnerk:{n:'Opa Hinnerk',j:'Rentner mit Jagdschein',s:'search',w:['bat'],hp:3,o:['ranged','quiet'],r:['sharp','power']}
};
export const Z={
 w:{n:'Schlurfer',hp:1,arm:1,sp:1,xp:1,dm:1},
 r:{n:'Renner',hp:1,arm:1,sp:2,xp:1,dm:1},
 b:{n:'Brocken',hp:1,arm:2,sp:1,xp:2,dm:1},
 k:{n:'Koloss',hp:4,arm:2,sp:1,xp:6,dm:2}
};
export const DIFF=[{n:'Leicht',mul:.7,none:.25},{n:'Normal',mul:1,none:.1},{n:'Schwer',mul:1.25,none:0}];
export const OB={
 fuel:{n:'Benzinkanister'},meds:{n:'Medikamente'},radio:{n:'Funkgerät'},food:{n:'Vorräte'},key:{n:'Bootsschlüssel'},
 nest:{n:'Brutnest'},gen:{n:'Generator'}
};
// '.' Straße, Buchstaben = Gebäude. doors: [x,y,'e'|'s'] = Kante rechts / unten von (x,y)
export const MAPS=[
 {id:'nacht',n:'Die erste Nacht',len:'ca. 20 Min.',goal:'collect',
  t:'Der Strom ist weg, die Stadt ist abgeriegelt. Holt Benzin, Medikamente und Vorräte aus den Häusern und flieht zum Fluchtwagen.',
  g:['.......','.aa.bb.','.aa.bb.','.......','ccc.ddd'],
  names:{a:'Wohnhaus',b:'Apotheke',c:'Supermarkt',d:'Bar'},
  doors:[[1,2,'s'],[2,1,'e'],[4,0,'s'],[4,2,'s'],[1,3,'s'],[5,3,'s']],walls:[[4,1,'e']],
  obj:[[1,1,'fuel'],[5,2,'meds'],[0,4,'food']],start:[3,4],exit:[6,0],spawn:[[0,0],[6,3]],cars:[[3,1,'police']]},
 {id:'nest',n:'Brutzeit',len:'ca. 35 Min.',goal:'nest',
  t:'Sie kommen aus den Nestern am Stadtrand. Zerstört alle vier Brutnester, dann versiegt der Nachschub.',
  g:['.........','.aaa.bb..','.aaa.bb.c','........c','.dd.eee.c','.dd.eee..','.........'],
  names:{a:'Krankenhaus',b:'Waffengeschäft',c:'Tankstelle',d:'Wohnhaus',e:'Einkaufszentrum'},
  doors:[[2,2,'s'],[3,1,'e'],[5,2,'s'],[6,1,'e'],[7,3,'e'],[1,3,'s'],[2,5,'s'],[5,3,'s'],[4,5,'s'],[1,0,'s']],walls:[[1,1,'e'],[5,4,'e']],
  obj:[[0,0,'nest'],[8,0,'nest'],[0,6,'nest'],[8,6,'nest']],start:[4,3],exit:null,spawn:[[0,0],[8,0],[0,6],[8,6]],cars:[[4,1,'police'],[3,6,'car']]},
 {id:'funk',n:'Licht über der Stadt',len:'ca. 30 Min.',goal:'gen',
  t:'Vier Generatoren müssen laufen, dann sieht euch der Hubschrauber. Jeder Generator macht Lärm. Danach rennt zum Landeplatz! Die schwerste Mission.',
  g:['aaa.bb..','aaa.bb.c','.......c','.dd.ee.c','.dd.ee..','........','ff.ggg..'],
  names:{a:'Polizeiwache',b:'Wohnhaus',c:'Werkstatt',d:'Schule',e:'Kaufhaus',f:'Imbiss',g:'Lagerhaus'},
  doors:[[1,1,'s'],[2,0,'e'],[5,1,'s'],[6,2,'e'],[2,4,'s'],[1,2,'s'],[4,4,'s'],[1,5,'s'],[4,5,'s'],[5,0,'e']],walls:[[0,0,'e'],[4,3,'e']],
  obj:[[0,0,'gen'],[7,1,'gen'],[1,3,'gen'],[5,6,'gen']],start:[2,6],exit:[7,0],spawn:[[0,2],[7,5],[3,0]],cars:[[3,3,'police'],[6,4,'car']]}
];
export const mapOf=s=>MAPS.find(m=>m.id===s.map);
export const cell=(m,x,y)=>m.g[y]?.[x]??null;
export const inside=(m,x,y)=>{const c=cell(m,x,y);return c!==null&&c!=='.'};
const rnd=s=>{s.rng=(s.rng+0x6D2B79F5)|0;let t=Math.imul(s.rng^s.rng>>>15,1|s.rng);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=(s,a)=>a[Math.floor(rnd(s)*a.length)];
export function ekey(x,y,dx,dy){return dx===1?`${x},${y},e`:dx===-1?`${x-1},${y},e`:dy===1?`${x},${y},s`:`${x},${y-1},s`}
const cache={};
function info(m){if(cache[m.id])return cache[m.id];return cache[m.id]={d:new Set(m.doors.map(d=>d.join())),w:new Set(m.walls.map(d=>d.join()))}}
// 0 Wand, 1 offen, 2 geschlossene Tür
export function edge(s,x,y,dx,dy){
 const m=mapOf(s),a=cell(m,x,y),b=cell(m,x+dx,y+dy);if(a===null||b===null)return 0;
 const k=ekey(x,y,dx,dy),I=info(m);
 if(I.d.has(k))return s.doors[k]?1:2;
 if(a!==b||I.w.has(k))return 0;
 return 1}
export function los(s,ax,ay,bx,by){
 if(ax===bx&&ay===by)return true;if(ax!==bx&&ay!==by)return false;
 const m=mapOf(s),dx=Math.sign(bx-ax),dy=Math.sign(by-ay);let x=ax,y=ay,ind=0;
 while(x!==bx||y!==by){if(edge(s,x,y,dx,dy)!==1)return false;x+=dx;y+=dy;if(inside(m,x,y)&&++ind>1)return false}
 return true}
export const dist=(ax,ay,bx,by)=>Math.abs(ax-bx)+Math.abs(ay-by);
export const zAt=(s,x,y)=>s.z.filter(z=>z.x===x&&z.y===y);
export const sAt=(s,x,y,st='ok')=>s.surv.filter(q=>q.x===x&&q.y===y&&q.st===st);
export const lvl=xp=>xp>=XP[3]?3:xp>=XP[2]?2:xp>=XP[1]?1:0;
export const has=(q,k)=>q.sk.includes(k);
const key=(x,y)=>x+','+y;
export function newGame({map,team,diff=1,seed=Date.now()|0}){
 const m=MAPS.find(a=>a.id===map);
 const s={map,diff,rng:seed|0,round:1,phase:'team',over:null,nid:1,kills:0,doors:{},seen:{},noise:{},z:[],
  obj:m.obj.map((o,i)=>({i,x:o[0],y:o[1],k:o[2],got:0})),cars:m.cars.map((c,i)=>({i,x:c[0],y:c[1],k:c[2],used:0})),off:{},surv:[]};
 team.forEach((c,i)=>s.surv.push({i,c,x:m.start[0],y:m.start[1],hp:CH[c].hp,max:CH[c].hp,xp:0,inv:[...CH[c].w],sk:[CH[c].s],st:'ok',act:3,kills:0,fm:0,se:0,dn:0,pend:null,pick:null}));
 return s}
const acts=q=>3+(lvl(q.xp)>0?1:0)+(has(q,'act')?1:0);
export function moves(s,q){ // erreichbare Felder: key -> {c:Kosten,p:Pfad}
 const R=new Map([[key(q.x,q.y),{c:0,n:0,p:[]}]]),Q=[[q.x,q.y]],free=has(q,'free')&&!q.fm;
 while(Q.length){const[x,y]=Q.shift(),a=R.get(key(x,y)),zs=zAt(s,x,y).length;
  if(zs&&a.p.length)continue;
  for(const[dx,dy]of D4){if(edge(s,x,y,dx,dy)!==1)continue;const k=key(x+dx,y+dy);
   let c=1+(has(q,'slip')?0:zs);if(free&&a.n===0)c--;c+=a.c;
   if(c>q.act)continue;if(R.has(k)&&R.get(k).c<=c)continue;R.set(k,{c,n:a.n+1,p:[...a.p,[x+dx,y+dy]]});Q.push([x+dx,y+dy])}}
 R.delete(key(q.x,q.y));return R}
export function doorCost(q){return has(q,'door')||q.inv.some(i=>W[i].o)?1:2}
export function doorsAt(s,q){return D4.filter(([dx,dy])=>edge(s,q.x,q.y,dx,dy)===2)}
export function targets(s,q,i){const w=W[q.inv[i]];if(!w||w.item||q.act<1)return[];const seen=new Set(),o=[];
 for(const z of s.z){const k=key(z.x,z.y);if(seen.has(k))continue;seen.add(k);const d=dist(q.x,q.y,z.x,z.y);
  if(d<w.r[0]||d>w.r[1]||!los(s,q.x,q.y,z.x,z.y))continue;if(w.one&&!w.st&&s.surv.some(a=>a.x===z.x&&a.y===z.y&&a.st!=='dead'))continue;o.push([z.x,z.y])}
 return o}
export const shots=(q,w)=>w.d+(has(q,w.r[1]===0||w.f==='mel'?'melee':'ranged')?1:0);
// Höchstzahl der Treffer im Reaktionskampf
export const cap=(q,w)=>shots(q,w)*(1+(w.x||0));
export function canSearch(s,q){if(q.act<1||q.se||zAt(s,q.x,q.y).length)return null;
 if(inside(mapOf(s),q.x,q.y))return'room';const c=s.cars.find(c=>c.x===q.x&&c.y===q.y&&!c.used);return c?'car':null}
export const objAt=(s,q)=>s.obj.find(o=>!o.got&&o.x===q.x&&o.y===q.y);
export const canTake=(s,q)=>{const o=objAt(s,q);return o&&q.act>0&&!zAt(s,q.x,q.y).length?o:null};
const SZ=[.6,.85,1.2,1.5,1.8,2.1]; // Nachschub je Teamgröße
// Beute: Seltenes wird mit steigender Gefahr und in Waffenlagern häufiger
const TW=[[10,6,1.6,.35],[7,8,3,.8],[4,8,5,1.8],[2,7,7,3.5]],GT=[[4,8,4,1.2],[2,8,6,2],[1,7,8,3.5],[0,5,9,6]];
const ITEMS=[['med',26],['energy',22],['lamp',13],['zomb',19]],ARMS=Object.keys(W).filter(k=>!W[k].item),NT=[0,1,2,3].map(t=>ARMS.filter(k=>W[k].t===t).length);
export function loot(s,q,guns){const L=lvl(q.xp),A=ARMS.filter(k=>!guns||W[k].r[1]>0).map(k=>[k,(guns?GT:TW)[L][W[k].t]*(q.inv.includes(k)&&!W[k].am&&!W[k].one?.25:1)]),n=A.reduce((a,b)=>a+b[1],0);return draw(s,[...A.map(([k,v])=>[k,v/n*(guns?100:62)]),...(guns?[]:ITEMS.map(([k,v])=>[k,v*.48]))])}
const draw=(s,t)=>{let n=t.reduce((a,b)=>a+b[1],0)*rnd(s);for(const[k,v]of t)if((n-=v)<0)return k;return t[0][0]};
const CARD=[
 [['',20],['w1',38],['w2',24],['r1',10],['b1',8]],
 [['',8],['w2',36],['w3',14],['r1',18],['r2',6],['b1',14],['xw',4]],
 [['w2',18],['w3',24],['r2',22],['b1',12],['b2',12],['k1',6],['xr',6]],
 [['w4',26],['r2',18],['r3',18],['b2',18],['k1',14],['xw',3],['xr',3]]];
function addZ(s,ev,k,n,x,y){const o=[];for(let i=0;i<n;i++){if(s.z.length>=40)break;const z={id:s.nid++,k,x,y,hp:Z[k].hp};s.z.push(z);o.push({...z})}if(o.length)ev.push({t:'spawn',z:o})}
function card(s,ev,x,y,room){const L=Math.max(...s.surv.map(q=>q.st==='dead'?0:lvl(q.xp))),D=DIFF[s.diff];
 if(rnd(s)<D.none+(room?.25:0))return;
 // kleinere Teams bekommen weniger Nachschub
 const live=s.surv.filter(q=>q.st!=='dead').length;if(!room&&live<3&&rnd(s)<(live===1?.45:.15))return;
 const c=draw(s,CARD[L]);if(!c)return;
 if(c[0]==='x'){if(!room&&s.z.some(z=>z.k===c[1])){ev.push({t:'extra',k:c[1]});activate(s,ev,c[1])}return}
 addZ(s,ev,c[0],Math.max(1,Math.floor(+c[1]*SZ[live-1]*D.mul+rnd(s))),x,y)}
const noisy=(s,ev,x,y,n=1)=>{s.noise[key(x,y)]=(s.noise[key(x,y)]||0)+n;ev.push({t:'noise',x,y,n})};
function gain(s,ev,q,n){const a=lvl(q.xp);q.xp+=n;const b=lvl(q.xp);for(let l=a+1;l<=b;l++){ev.push({t:'lvl',s:q.i,l});if(l===1)q.act++;else{const C=CH[q.c];q.pq=q.pq||[];q.pq.push(l===2?C.o:C.r)}}
 if(!q.pick&&q.pq?.length)q.pick=q.pq.shift()}
function kill(s,q,z,ev){s.z=s.z.filter(a=>a!==z);s.kills++;q.kills++;q._g=(q._g||0)+Z[z.k].xp}
function give(s,ev,q,it){if(it==='zomb'){addZ(s,ev,'w',1,q.x,q.y);ev.push({t:'find',s:q.i,k:'zomb'});return}
 ev.push({t:'find',s:q.i,k:it});const am=W[it].am;if(am){q.am=q.am||{};q.am[it]=(q.am[it]||0)+am;if(q.inv.includes(it))return}if(q.inv.length<5)q.inv.push(it);else(q.pend=q.pend||[]).push(it)}
function hurt(s,ev,q,n){q.hp=Math.max(0,q.hp-n);if(q.hp===0){q.st='down';q.dn=3;q.act=0;ev.push({t:'down',s:q.i})}}
function next(s,x,y,tx,ty){ // erster Schritt zum Ziel
 const Q=[[tx,ty]],d={[key(tx,ty)]:0};
 while(Q.length){const[a,b]=Q.shift();for(const[dx,dy]of D4){const k=key(a+dx,b+dy);if(k in d||!edge(s,a,b,dx,dy))continue;d[k]=d[key(a,b)]+(edge(s,a,b,dx,dy)===2?1.5:1);Q.push([a+dx,b+dy])}}
 const o=D4.filter(([dx,dy])=>edge(s,x,y,dx,dy)===1&&key(x+dx,y+dy)in d).map(([dx,dy])=>[x+dx,y+dy,d[key(x+dx,y+dy)]]);
 if(!o.length)return null;const mn=Math.min(...o.map(a=>a[2]));if(mn>=(d[key(x,y)]??99))return null;return pick(s,o.filter(a=>a[2]===mn))}
function activate(s,ev,only){
 for(let pass=0;pass<2;pass++){
  const atk={},mv=[];
  for(const z of[...s.z]){if(only?z.k!==only:0)continue;if(z.stun)continue;if(pass>=Z[z.k].sp)continue;
   const here=sAt(s,z.x,z.y);if(here.length){(atk[key(z.x,z.y)]=atk[key(z.x,z.y)]||[]).push(z);continue}
   const ok=s.surv.filter(q=>q.st==='ok');if(!ok.length)return;
   const N={};ok.forEach(q=>N[key(q.x,q.y)]=(N[key(q.x,q.y)]||0)+1);for(const k in s.noise)N[k]=(N[k]||0)+s.noise[k];
   const vis=ok.filter(q=>los(s,z.x,z.y,q.x,q.y)).map(q=>key(q.x,q.y));
   const c=(vis.length?vis:Object.keys(N)).map(k=>{const[a,b]=k.split(',').map(Number);return[a,b,N[k]*10-dist(z.x,z.y,a,b)]}).sort((a,b)=>b[2]-a[2])[0];
   const n=next(s,z.x,z.y,c[0],c[1]);if(n){mv.push([z.id,n[0],n[1]]);z.nx=n}}
  for(const k in atk){const[x,y]=k.split(',').map(Number);const by={};
   for(const z of atk[k]){const t=sAt(s,x,y).sort((a,b)=>b.hp-a.hp)[0];if(!t)break;by[t.i]=by[t.i]||{t:'zatk',s:t.i,z:[],d:0};if(by[t.i].n!==t)by[t.i].z.push(z.id);by[t.i].d+=Z[z.k].dm;const e2=[];hurt(s,e2,t,Z[z.k].dm);if(e2.length)by[t.i].dn=1}
   for(const i in by){ev.push(by[i]);if(by[i].dn)ev.push({t:'down',s:+i})}}
  if(mv.length){for(const z of s.z)if(z.nx){z.x=z.nx[0];z.y=z.nx[1];delete z.nx}ev.push({t:'zmv',m:mv})}
  if(!s.surv.some(q=>q.st==='ok'))return}}
function check(s,ev){if(s.over)return true;const ok=s.surv.filter(q=>q.st==='ok'),m=mapOf(s);
 if(!ok.length){s.over='lost';s.phase='over';ev.push({t:'over',w:0});return true}
 if(s.obj.every(o=>o.got)&&(!m.exit||ok.every(q=>q.x===m.exit[0]&&q.y===m.exit[1]))){s.over='won';s.phase='over';ev.push({t:'over',w:1});return true}}
export const teamDone=s=>s.surv.every(q=>q.st!=='ok'||(q.act<=0&&!q.pend&&!q.pick));
export function endRound(s){const ev=[];if(s.over)return ev;const m=mapOf(s);
 ev.push({t:'phase',p:'z',r:s.round});activate(s,ev);for(const z of s.z)delete z.stun;if(check(s,ev))return ev;
 ev.push({t:'phase',p:'s',r:s.round});m.spawn.forEach((p,i)=>{if(!s.off[i])card(s,ev,p[0],p[1])});
 for(const q of s.surv){if(q.st==='down'&&--q.dn<=0){q.st='dead';ev.push({t:'dead',s:q.i})}if(q.st==='ok'){q.act=acts(q);q.fm=0;q.se=0}}
 if(check(s,ev))return ev;s.noise={};s.round++;ev.push({t:'phase',p:'t',r:s.round});return ev}
export function act(s,a){ // führt eine Aktion aus; gibt Ereignisse oder {err}
 const ev=[],q=s.surv[a.s],E=t=>({err:t});if(!q||s.over||s.phase!=='team')return E('Gerade nicht möglich');
 if(a.a==='pick'){if(!q.pick||!q.pick.includes(a.k))return E('Keine Auswahl offen');q.sk.push(a.k);if(a.k==='act')q.act++;q.pick=q.pq?.length?q.pq.shift():null;ev.push({t:'skill',s:q.i,k:a.k});return ev}
 if(q.st!=='ok')return E('Nicht handlungsfähig');
 if(a.a==='drop'){if(!q.pend?.length)return E('Nichts abzulegen');if(a.i<5){if(a.i<0||!q.inv[a.i])return E('?');const old=q.inv[a.i];q.inv[a.i]=q.pend[0];if(q.am&&!q.pend.slice(1).includes(old))delete q.am[old]}else if(q.am)delete q.am[q.pend[0]];q.pend.shift();if(!q.pend.length)q.pend=null;return[{t:'inv',s:q.i}]}
 if(q.pend||q.pick)return E('Erst die offene Auswahl treffen');
 const C=n=>{q.act-=n};
 switch(a.a){
 case'mv':{const r=moves(s,q).get(key(a.x,a.y));if(!r)return E('Zu weit weg');C(r.c);q.fm=1;q.x=a.x;q.y=a.y;ev.push({t:'mv',s:q.i,p:r.p});break}
 case'door':{if(edge(s,q.x,q.y,a.dx,a.dy)!==2)return E('Keine Tür');const c=doorCost(q);if(q.act<c)return E('Ohne Werkzeug kostet eine Tür 2 Aktionen');C(c);const k=ekey(q.x,q.y,a.dx,a.dy);s.doors[k]=1;
  const quiet=has(q,'door')||has(q,'quiet')||q.inv.some(i=>W[i].o===1);ev.push({t:'door',s:q.i,k,dx:a.dx,dy:a.dy,l:quiet?0:1});if(!quiet)noisy(s,ev,q.x,q.y);
  const m=mapOf(s);for(const[x,y]of[[q.x+a.dx,q.y+a.dy],[q.x,q.y]]){const b=cell(m,x,y);if(b!=='.'&&!s.seen[b]){s.seen[b]=1;ev.push({t:'reveal',b});m.g.forEach((r,yy)=>[...r].forEach((c,xx)=>{if(c===b)card(s,ev,xx,yy,1)}))}}break}
 case'atk':{const w=W[q.inv[a.i]];if(!w||!targets(s,q,a.i).some(t=>t[0]===a.x&&t[1]===a.y))return E('Kein Ziel in Reichweite');C(1);const mel=w.r[1]===0||w.f==='mel',e={t:'atk',s:q.i,w:q.inv[a.i],x:a.x,y:a.y,d:[],k:[],h:[]};ev.push(e);
  let zs=zAt(s,a.x,a.y);
  const hurtZ=(z,n)=>{z.hp-=n;if(z.hp<=0){if(!e.k.includes(z.id)){e.k.push(z.id);kill(s,q,z,ev)}}else if(!e.h.includes(z.id))e.h.push(z.id)};
  if(w.st){q.inv.splice(a.i,1);for(const z of zs){z.stun=1;e.h.push(z.id)}e.st=1}
  else if(w.one){q.inv.splice(a.i,1);for(const z of zs)hurtZ(z,99)}
  else{const n=shots(q,w),need=Math.max(2,w.h-(has(q,'sharp')?1:0)),p=w.p+(has(q,'power')?1:0),dm=w.dm||1,x=w.x||0;e.n=need;
   if(w.am&&q.am){if(--q.am[e.w]<=0){delete q.am[e.w];q.inv.splice(a.i,1);e.leer=1}}
   if(Array.isArray(a.fp)&&Array.isArray(a.w?.d)){ // selbst geworfene Würfel: ab „need“ ein Treffer, jede 6 ein Volltreffer
    const D=a.w.d.slice(0,n).map(v=>Math.max(1,Math.min(6,v|0)));e.d=D;e.fp=1;let m=D.filter(v=>v>=need).length*(1+x),six=D.filter(v=>v===6).length;
    for(const h of a.fp.slice(0,80)){const z=zs.find(z=>z.id===h?.[0]);let c=h?.[1]===2&&six>0?2:1;if(!z||z.hp<=0||m<=0)continue;if(p+c-1<Z[z.k].arm)continue;if(c===2)six--;m--;hurtZ(z,dm*c)}
    if(a.w.b)e.b=1}
   else if(Array.isArray(a.fp)){ // Ergebnis des Reaktionskampfs: [[id, 1 Treffer | 2 Volltreffer], …]
    e.fp=1;let m=cap(q,w);for(const h of a.fp.slice(0,60)){const z=zs.find(z=>z.id===h?.[0]),c=h?.[1]===2?2:1;if(!z||z.hp<=0||m<=0)continue;if(p+c-1<Z[z.k].arm)continue;m--;hurtZ(z,dm*c)}}
   else{let hit=0;for(let i=0;i<n;i++){const r=1+Math.floor(rnd(s)*6);e.d.push(r);if(r>=need)hit++}
    const or=mel?'krbw':'rkbw';hit*=1+x;zs=zs.filter(z=>p>=Z[z.k].arm).sort((a,b)=>or.indexOf(a.k)-or.indexOf(b.k));if(!zs.length&&hit)e.weak=1;
    for(const z of zs){while(hit>0&&z.hp>0){hurtZ(z,dm);hit--}if(!hit)break}}}
  if(w.l&&!(has(q,'quiet')))noisy(s,ev,q.x,q.y);if(q._g){gain(s,ev,q,q._g);delete q._g}
  if(e.b){const h=[];hurt(s,h,q,1);ev.push({t:'zatk',s:q.i,z:[],d:1,dn:h.length?1:0},...h)}break}
 case'search':{const t=canSearch(s,q);if(!t)return E('Hier gibt es gerade nichts zu durchsuchen');C(1);q.se=1;ev.push({t:'search',s:q.i,k:t});
  if(t==='car'){const c=s.cars.find(c=>c.x===q.x&&c.y===q.y&&!c.used);c.used=1;give(s,ev,q,loot(s,q,c.k==='police'));if(c.k==='police')give(s,ev,q,loot(s,q,1))}
  else{const n=(has(q,'search')?2:1)+(q.inv.includes('lamp')?1:0);const arm=/Waffen|Polizei/.test(mapOf(s).names[cell(mapOf(s),q.x,q.y)]);for(let i=0;i<n;i++)give(s,ev,q,loot(s,q,arm))}break}
 case'take':{const o=canTake(s,q);if(!o)return E(objAt(s,q)?'Erst die Zombies auf dem Feld erledigen':'Hier ist kein Ziel');C(1);o.got=1;ev.push({t:'take',s:q.i,o:o.i,k:o.k});
  if(o.k==='nest')mapOf(s).spawn.forEach((p,i)=>{if(p[0]===o.x&&p[1]===o.y)s.off[i]=1});if(o.k==='gen')noisy(s,ev,o.x,o.y,3);gain(s,ev,q,5);break}
 case'use':{const it=q.inv[a.i];if(it==='energy'){q.inv.splice(a.i,1);q.act+=2;ev.push({t:'use',s:q.i,k:it})}
  else if(it==='med'){if(q.act<1)return E('Keine Aktion übrig');const t=s.surv[a.to??q.i];if(!t||t.x!==q.x||t.y!==q.y||t.st==='dead')return E('Muss auf demselben Feld stehen');if(t.st==='ok'&&t.hp>=t.max)return E(CH[t.c].n+' ist unverletzt');C(1);q.inv.splice(a.i,1);t.hp=Math.min(t.max,t.hp+(has(q,'medic')?9:2));if(t.st==='down'){t.st='ok';t.act=0}ev.push({t:'heal',s:q.i,to:t.i})}
  else return E('Wirkt von selbst');break}
 case'revive':{const t=s.surv[a.to];if(!t||t.st!=='down'||t.x!==q.x||t.y!==q.y)return E('Niemand zum Aufheben');const c=has(q,'medic')?0:1;if(q.act<c)return E('Keine Aktion übrig');C(c);t.st='ok';t.hp=1;t.act=0;ev.push({t:'heal',s:q.i,to:t.i,r:1});break}
 case'give':{const t=s.surv[a.to];if(!t||t===q||t.st!=='ok'||t.x!==q.x||t.y!==q.y||!q.inv[a.i])return E('Geht nur auf demselben Feld');if(t.inv.length>=5)return E(CH[t.c].n+' hat keinen Platz');{const k=q.inv.splice(a.i,1)[0];if(W[k].am){t.am=t.am||{};t.am[k]=(t.am[k]||0)+(q.am?.[k]||1);if(q.am)delete q.am[k]}if(!(W[k].am&&t.inv.includes(k)))t.inv.push(k)}ev.push({t:'give',s:q.i,to:t.i});break}
 case'noise':{if(q.act<1)return E('Keine Aktion übrig');C(1);noisy(s,ev,q.x,q.y,2);break}
 case'end':q.act=0;break;
 default:return E('Unbekannt')}
 check(s,ev);return ev}
// ---------- KI-Mitspieler ----------
export const exp=(q,i,zs)=>{const w=W[q.inv[i]];if(w.st)return 0;if(w.one)return zs.length>=3||zs.some(z=>z.k==='k')?zs.length+3:0;const p=w.p+(has(q,'power')?1:0),c=zs.filter(z=>Z[z.k].arm<=p).length;if(!c)return 0;
 return Math.min(c+.3,shots(q,w)*(1+(w.x||0)*.7)*(7-Math.max(2,w.h-(has(q,'sharp')?1:0)))/6)-(w.l?.15:0)};
export function ai(s,i){const q=s.surv[i],S={s:i};
 if(q.pick)return{...S,a:'pick',k:q.pick[0]};
 if(q.pend){const v=q.inv.map((k,j)=>[W[k].v+(q.inv.indexOf(k)<j?-3:0),j]).sort((a,b)=>a[0]-b[0])[0];return{...S,a:'drop',i:v[0]<W[q.pend[0]].v?v[1]:5}}
 if(s.over||q.st!=='ok'||q.act<=0)return null;
 const here=zAt(s,q.x,q.y),m=mapOf(s),mate=s.surv.filter(a=>a!==q&&a.x===q.x&&a.y===q.y);
 const dn=mate.find(a=>a.st==='down');if(dn&&here.length<3)return{...S,a:'revive',to:dn.i};
 const med=q.inv.indexOf('med');if(med>=0){const t=[q,...mate.filter(a=>a.st==='ok')].find(a=>a.hp===1&&a.max>1);if(t)return{...S,a:'use',i:med,to:t.i}}
 let best=null;q.inv.forEach((k,j)=>{if(W[k].item)return;for(const[x,y]of targets(s,q,j)){const zs=zAt(s,x,y);let e=exp(q,j,zs);if(x===q.x&&y===q.y)e*=2;if(!best||e>best.e)best={e,j,x,y}}});
 if(here.length){if(best&&best.e>.3)return{...S,a:'atk',i:best.j,x:best.x,y:best.y};const en=q.inv.indexOf('energy');if(en>=0)return{...S,a:'use',i:en}}
 else if(canTake(s,q))return{...S,a:'take'};
 const done=s.obj.every(o=>o.got);
 if(best&&best.e>.55&&!(done&&W[q.inv[best.j]].l&&dist(q.x,q.y,best.x,best.y)>1))return{...S,a:'atk',i:best.j,x:best.x,y:best.y};
 const pow=Math.max(...q.inv.map(k=>W[k].item?0:W[k].v));
 if(!done&&canSearch(s,q)&&(pow<6||q.inv.length<4))return{...S,a:'search'};
 // Ziel suchen: Dijkstra, geschlossene Türen und Zombies kosten extra
 const D={[key(q.x,q.y)]:{c:0}},Q=[[q.x,q.y]];
 while(Q.length){Q.sort((a,b)=>D[key(...a)].c-D[key(...b)].c);const[x,y]=Q.shift(),me=D[key(x,y)];for(const[dx,dy]of D4){const e=edge(s,x,y,dx,dy);if(!e)continue;const k=key(x+dx,y+dy),c=me.c+1+(e===2?doorCost(q):0)+zAt(s,x+dx,y+dy).length*1.3;if(!(k in D)||D[k].c>c){D[k]={c,f:me.f||[dx,dy,e]};Q.push([x+dx,y+dy])}}}
 let goals=[];const down=s.surv.find(a=>a.st==='down'&&D[key(a.x,a.y)]?.c<5);
 if(down)goals=[[down.x,down.y]];
 else if(done){if(q.x===m.exit?.[0]&&q.y===m.exit?.[1])return{...S,a:'end'};goals=[m.exit]}
 else{const oth=s.surv.filter(a=>a!==q&&a.st==='ok');goals=s.obj.filter(o=>!o.got).map(o=>[o.x,o.y,oth.filter(a=>dist(a.x,a.y,o.x,o.y)<2).length>1?3:0]);
  if(pow<5)for(let y=0;y<m.g.length;y++)for(let x=0;x<m.g[0].length;x++)if(inside(m,x,y)&&D[key(x,y)])goals.push([x,y,1.5]);
  s.cars.filter(c=>!c.used).forEach(c=>goals.push([c.x,c.y,pow<6?-1:2]));
  const ld=oth.length?Math.min(...oth.map(a=>dist(a.x,a.y,q.x,q.y))):0;if(ld>4)oth.forEach(a=>goals.push([a.x,a.y,-3]))}
 goals=goals.filter(g=>D[key(g[0],g[1])]?.f).sort((a,b)=>D[key(a[0],a[1])].c+(a[2]||0)-D[key(b[0],b[1])].c-(b[2]||0));
 if(!goals.length)return{...S,a:'end'};
 const g=goals[0],f=D[key(g[0],g[1])].f,nx=q.x+f[0],ny=q.y+f[1];
 if(f[2]===2)return q.act>=doorCost(q)&&q.act>=2?{...S,a:'door',dx:f[0],dy:f[1]}:{...S,a:'end'};
 const zn=zAt(s,nx,ny).length;if(zn>1&&q.act<3&&!done)return{...S,a:'end'};if(q.hp===1&&zn&&!done&&med<0)return{...S,a:'end'};
 return moves(s,q).has(key(nx,ny))?{...S,a:'mv',x:nx,y:ny}:here.length&&best?{...S,a:'atk',i:best.j,x:best.x,y:best.y}:{...S,a:'end'}}
