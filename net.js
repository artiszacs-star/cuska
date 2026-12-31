/* Istabas: saimnieka ierīce rēķina pasauli, pārējie saņem čūskas un punktus tieši no tās */
const Net=(()=>{
const PRE='snkeat2-',AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789',MAX=8,CDN='https://cdn.jsdelivr.net/npm/',LIB=[['peerjs@1.5.5/dist/peerjs.min.js','sha384-x0YgkOr/3UOZP2CRDxGW9e0Q+2Qjyr3uJrm4xU32Y7ZCNAo7Cc7bjhrZMi/dwczu'],['qrcode-generator@1.4.4/qrcode.js','sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k']];
let P=null,H={},host=false,cs=[],up=null,W=null,G={},meN='',acc=0,buf=[],evq=[],ids=new Map,fd=new Map,T=0,lt=0,lr=0,mine=0,inT=0,inS='',dead=true,tm=0,wk=null,lib;
const pf=()=>performance.now()/1000,J=(c,o)=>{try{c.open&&c.send(JSON.stringify(o))}catch{}},nm=x=>String(x||'').replace(/\s+/g,' ').trim().slice(0,14),col=c=>Array.isArray(c)&&c.length===4?c.map(x=>(+x||0)&0xffffff):[0xffffff,0xffffff,0xffffff,0xffffff];
const wr=(o,a)=>{if(!Array.isArray(a))a=[1,[]];o.h=[0,1,2].includes(a[0])?a[0]:1;const p=new Set;o.g=(Array.isArray(a[1])?a[1]:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<24&&!p.has(Skin.spot(i))&&p.add(Skin.spot(i))).slice(0,4)};
const load=()=>lib||(lib=Promise.all(LIB.map(([u,i])=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=CDN+u;s.integrity=i;s.crossOrigin='anonymous';s.onload=ok;s.onerror=()=>{s.remove();no(Error('lib'))};document.head.append(s)}))).catch(e=>{lib=null;throw e}));
const fail=w=>{if(dead)return;const f=H.fail;close();f&&f(w)};
function close(){dead=true;clearTimeout(tm);if(P)try{P.destroy()}catch{}P=up=W=null;cs=[];buf=[];evq=[];ids=new Map;fd=new Map;mine=0;if(wk){wk.terminate();wk=null}}
const list=()=>{const a=[meN,...cs.map(c=>c.nm)];H.players&&H.players(a);cs.forEach(c=>J(c,{p:a}))};
const errs=e=>{const k=e.type;if(k==='peer-unavailable')fail('none');else if(k==='browser-incompatible')fail('net');else if(!host&&!up?.open||host&&!P?.open&&!H.up)fail('net')};
/* ---- saimnieks ---- */
async function create(name,h){close();dead=false;host=true;H=h;meN=nm(name);const my={};H.k=my;try{await load()}catch{return fail('net')}if(dead||H.k!==my)return;let n=0;const go=()=>{const code=[...Array(5)].map(()=>AB[Math.random()*AB.length|0]).join(''),p=P=new Peer(PRE+code,window.__pj||{});
 p.on('open',()=>{if(P!==p)return;clearTimeout(tm);if(!H.up){H.up=1;H.open(code);list()}});p.on('error',e=>{if(P!==p)return;if(e.type==='unavailable-id'&&!H.up&&n++<5){p.destroy();go()}else if(e.type!=='peer-unavailable')errs(e)});p.on('disconnected',()=>setTimeout(()=>{if(P===p&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch{}},3000));p.on('connection',guest)};
 tm=setTimeout(()=>fail('net'),20000);go()}
function guest(c){c.last=pf();c.on('data',m=>{if(typeof m!=='string'||m.length>400)return;c.last=pf();let o;try{o=JSON.parse(m)}catch{return}
  if(o.j!==undefined&&!c.nm){if(cs.length>=MAX-1){J(c,{e:'full'});setTimeout(()=>c.close(),800);return}c.nm=nm(o.j)||'Player';c.c=col(o.c);wr(c,o.g);cs.push(c);list();if(W)admit(c)}
  else if(o.r&&c.live&&c.s.dead){c.c=col(o.r);spawn(c)}
  else if(o.i&&c.s&&!c.s.dead){if(Number.isFinite(o.i[0]))c.s.want=o.i[0];c.s.boost=!!o.i[1]}
  else if(o.g&&c.nm){wr(c,o.g);if(c.s){c.s.h=c.h;c.s.g=c.g;W&&W.log.o.push([c.s.id,c.h,c.g])}}});
 c.on('close',()=>drop(c));c.on('error',()=>drop(c))}
function drop(c){const i=cs.indexOf(c);if(i<0)return;cs.splice(i,1);if(c.s&&!c.s.dead&&W){c.s.boost=false;W.ev=W.ev||[];W.kill(c.s)}try{c.close()}catch{}list();H.left&&H.left(c.nm)}
const pk=s=>{const p=[[s.x,s.y]];for(let i=0;i<s.path.length;i+=4)p.push(s.path[i]);return[s.id,s.name,s.npc?1:0,s.k,Math.floor(s.score),s.c||0,p.map(q=>[+q[0].toFixed(2),+q[1].toFixed(2)]),+s.a.toFixed(3),+s.age.toFixed(2),s.h,s.g]},pq=q=>[q.i,Math.round(q.x*100),Math.round(q.y*100),q.v,q.k];
function admit(c){tick();J(c,{w:[W.time,W.lvl,W.n]});for(const s of W.all)J(c,{n:[pk(s)]});const f=W.food.flat().map(pq);for(let i=0;i<f.length;i+=300)J(c,{f:f.slice(i,i+300)});c.live=true;spawn(c)}
function spawn(c){c.s=W.addHuman(c.nm,c.c,c.h,c.g);J(c,{y:pk(c.s)})}
function start(w){W=w;W.log={a:[],x:[],n:[],k:[],o:[]};acc=0;cs.forEach(admit);try{wk=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)'])));wk.onmessage=()=>document.hidden&&H.bg&&H.bg()}catch{}}
function tick(){const L=W.log;W.log={a:[],x:[],n:[],k:[],o:[]};if(L.a.length||L.x.length||L.n.length||L.k.length||L.o.length){for(const k of L.k)if(k[2])W.more();const o={d:{t:+W.time.toFixed(3),a:L.a.map(pq),x:L.x,o:L.o,n:L.n.filter(s=>!s.dead).map(pk),k:L.k}};cs.forEach(c=>c.live&&J(c,o))}
 const n=W.all.length,b=new ArrayBuffer(8+n*12),d=new DataView(b);d.setFloat64(0,W.time);W.all.forEach((s,i)=>{const o=8+i*12;d.setUint16(o,(s.id&32767)|(s.fast?32768:0));d.setUint16(o+2,mod(s.x)*600);d.setUint16(o+4,mod(s.y)*600);d.setInt16(o+6,wrap(s.a)*10000);d.setInt16(o+8,wrap(s.want)*10000);d.setUint16(o+10,Math.min(65535,s.score))});
 for(const c of cs)if(c.live&&c.open&&!(c.dataChannel&&c.dataChannel.bufferedAmount>60000))try{c.send(b)}catch{}}
/* ---- viesis ---- */
async function join(code,name,c,g,h){close();dead=false;host=false;H=h;meN=nm(name);const my={};H.k=my;try{await load()}catch{return fail('net')}if(dead||H.k!==my)return;const p=P=new Peer(undefined,window.__pj||{});tm=setTimeout(()=>fail('net'),20000);
 p.on('error',e=>P===p&&errs(e));p.on('open',()=>{if(P!==p||up)return;const u=up=p.connect(PRE+code,{reliable:true,serialization:'raw'});u.on('open',()=>{clearTimeout(tm);lr=pf();J(u,{j:meN,c,g})});u.on('data',m=>up===u&&got(m));u.on('close',()=>up===u&&fail('gone'));u.on('error',()=>up===u&&fail('net'))})}
const fresh=a=>{const s=Object.create(Snek.prototype);Object.assign(s,{w:W,id:a[0],name:a[1],npc:!!a[2],k:a[3],score:a[4],c:a[5]||null,x:a[6][0][0],y:a[6][0][1],a:a[7],want:a[7],age:a[8],h:a[9],g:a[10]||[],kills:0,rest:0,dead:false,fast:false,boost:false,path:[]});s.size();const q=a[6].slice(1);if(!q.length)q.push([s.x,s.y]);s.rest=Math.min(DS,Math.hypot(q[0][0]-s.x,q[0][1]-s.y));for(let i=0;i<q.length-1;i++)for(let j=0;j<4;j++){const k=j/4;s.path.push([q[i][0]+(q[i+1][0]-q[i][0])*k,q[i][1]+(q[i+1][1]-q[i][1])*k])}s.path.push(q[q.length-1]);ids.set(s.id&32767,s);W.all.push(s);return s};
const seed=(a,t)=>{const q={i:a[0],x:a[1]/100%N,y:a[2]/100%N,v:a[3],k:a[4],t};W.food[(q.y/FS_|0)*FC+(q.x/FS_|0)].push(q);fd.set(q.i,q)};
function got(m){lr=pf();if(typeof m!=='string'){const b=m instanceof ArrayBuffer?m:m.buffer,d=new DataView(b,m.byteOffset||0,m.byteLength),t=d.getFloat64(0),r=new Map;for(let o=8;o<d.byteLength;o+=12){const i=d.getUint16(o);r.set(i&32767,[d.getUint16(o+2)/600,d.getUint16(o+4)/600,d.getInt16(o+6)/10000,d.getInt16(o+8)/10000,d.getUint16(o+10),i>32767])}buf.push({t,r});lt=t;if(buf.length>60)buf.splice(0,30);return}
 const o=JSON.parse(m);if(o.p)H.players&&H.players(o.p);if(o.e)fail(o.e);
 if(o.w){W=Object.create(World.prototype);Object.assign(W,{time:o.w[0],lvl:o.w[1],n:o.w[2],all:[],me:null,food:[...Array(FC*FC)].map(()=>[]),more(){},step});T=lt=o.w[0]}
 if(!W)return;if(o.n)o.n.forEach(fresh);if(o.f)o.f.forEach(a=>seed(a,-9));if(o.y){const s=ids.get(o.y[0]&32767)||fresh(o.y);mine=s.id;W.me=s;H.spawn(W,s)}if(o.d)evq.push(o.d)}
function pull(s,x,y){const dx=x-s.x,dy=y-s.y,L=Math.hypot(dx,dy);if(L>6){for(const p of s.path){p[0]+=dx;p[1]+=dy}s.x=x;s.y=y;return}let l=L;while(l>1e-6){const q=Math.min(l,DS-s.rest);l-=q;s.x+=dx/L*q;s.y+=dy/L*q;s.rest+=q;if(s.rest>=DS-1e-6){s.path.unshift([s.x,s.y]);s.rest=0}}const mx=Math.ceil((s.len+2)/DS);if(s.path.length>mx)s.path.length=mx}
/* rāda pasauli ~0,1 s vēlāk, lai kustība ir gluda arī tad, ja tīkls raustās */
function step(dt){const ev=[],want=lt+(pf()-lr)-.11,er=want-T;let n=Math.abs(er)>.6?want:T+dt+er*Math.min(1,dt*2);T=Math.max(T,Math.min(n,lt));this.time=T;
 while(evq.length&&evq[0].t<=T){const d=evq.shift();for(const a of d.n)if(!ids.has(a[0]&32767))fresh(a);for(const a of d.a)seed(a,T);for(const[i,h,g]of d.o){const s=ids.get(i&32767);if(s&&s!==this.me){s.h=h;s.g=g}}for(const[i,e]of d.x){const q=fd.get(i);if(!q)continue;fd.delete(i);const L=this.food[(q.y/FS_|0)*FC+(q.x/FS_|0)],k=L.indexOf(q);if(k>=0){L[k]=L[L.length-1];L.pop()}if(e===mine)ev.push({ate:q})}for(const[i,b]of d.k){const s=ids.get(i&32767);if(!s)continue;const by=b?ids.get(b&32767):null;s.dead=true;if(by)by.kills++;ids.delete(i&32767);this.all.splice(this.all.indexOf(s),1);ev.push({dead:s,by})}}
 while(buf.length>1&&buf[1].t<=T)buf.shift();const A=buf[0],B=buf[1]||A;if(A)for(const s of this.all){s.age+=dt;const id=s.id&32767,a=A.r.get(id),b=B.r.get(id)||a,c=a||b;if(!c)continue;let x,y,g;if(a&&b!==a&&T>=A.t){const h=B.t-A.t,u=Math.min(1,(T-A.t)/h),dx=rel(b[0]-a[0]),dy=rel(b[1]-a[1]),l=Math.hypot(dx,dy),e=u-1,h1=u*e*e,h2=u*u*e,p=u*u*(3-2*u);x=a[0]+dx*p+l*(Math.cos(a[2])*h1+Math.cos(b[2])*h2);y=a[1]+dy*p+l*(Math.sin(a[2])*h1+Math.sin(b[2])*h2);g=a[2]+wrap(b[2]-a[2])*u}else if(a&&T>=A.t){x=a[0];y=a[1];g=a[2]}else continue;
  s.a=wrap(g);s.score=b[4];s.fast=b[5];s.size();if(s!==this.me)s.want=b[3];pull(s,s.x+rel(x-s.x),s.y+rel(y-s.y))}return ev}
/* ---- katru kadru ---- */
function after(dt,S){if(dead)return;if(host){if(!W)return;acc+=dt;if(acc>=.05){acc=acc>.1?0:acc-.05;tick()}const t=pf();for(const c of[...cs])if(t-c.last>20)drop(c);return}
 const t=pf(),q=t-lr;H.lag&&H.lag(q>1.5);if(q>15)return fail('gone');const v=S.dead?'0':S.want.toFixed(3)+(S.boost?1:0);if(up&&(v!==inS&&t-inT>.045||t-inT>.5)){inS=v;inT=t;J(up,{i:S.dead?0:[+S.want.toFixed(3),S.boost?1:0]})}}
addEventListener('pagehide',()=>P&&close());
return{wear(S){if(dead)return;if(host)W&&W.log.o.push([S.id,S.h,S.g]);else J(up,{g:[S.h,S.g]})},create,join,start,after,close,again:c=>J(up,{r:c}),get on(){return!dead},qr(u,cv){const q=qrcode(0,'M');q.addData(u);q.make();const n=q.getModuleCount(),k=8,m=3;cv.width=cv.height=(n+2*m)*k;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.width);x.fillStyle='#0a1840';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect((j+m)*k,(i+m)*k,k,k)}};
})();
