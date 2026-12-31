/* Bezgalīga pasaule: karte noslēdzas pati sevī, tāpēc malas nav */
const DS=.12,N=108,TAU=Math.PI*2,PACE=[4.5,5.9,7.6],FC=36,FS_=N/FC,BC=72,BS=N/BC;
const wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a},rel=d=>d-N*Math.round(d/N),mod=v=>((v%N)+N)%N;
const NAMES='Zygzak,Kobra,Pyton,Ņiprais,Slinky,Mamba,Kluska,Žozefs,Noodle,Gadzik,Boa,Zibens,Wiggles,Pan Wąż,Tauriņš,Speedy,Bazyl,Čiekurs,Hissy,Rudy,Pelmenis,Shadow,Makaron,Lielais Džo,Twister,Szpagat,Vējiņš,Rambo,Pączek,Kaķis,Viper,Kapitan,Zalktis,Bubble,Ogórek,Kartupelis,Turbo,Smok,Brokolis,Ziggy,Pierogi,Kamols,Lucky,Burak,Resnais,Dragon,Żelek,Mākonis,Rocket,Grom,Desiņa,Pixel,Batman 07,Kefīrs,Ninja,Bigos,Punktiņš,Spaghetti,Leniwiec,Varžacis'.split(',');
const SPOT=[0,6,10,14,20,24];
class Snek{
 constructor(w,name,k,score,npc,near){Object.assign(this,{w,id:++w.sid,name,k,score,npc,kills:0,age:0,rest:0,dead:false,boost:false,fast:false,lost:0,t:0,ft:0,gt:null});this.size();
  let b=null;for(let i=0;i<40;i++){const g=w.rnd()*TAU,q=8+w.rnd()*8+i*.3,x=near?near.x+Math.cos(g)*q:w.rnd()*N,y=near?near.y+Math.sin(g)*q:w.rnd()*N;const far=npc?w.near(x,y)[1]:99;if((far>19||i>30)&&!w.crowd(x,y,npc?4:7)){b=[x,y];break}}b=b||[w.rnd()*N,w.rnd()*N];this.x=b[0];this.y=b[1];this.a=this.want=w.rnd()*TAU-Math.PI;this.path=[];const m=Math.ceil((this.len+3)/DS);for(let i=0;i<m;i++){const d=npc?Math.min(i*DS,.02*i*DS):i*DS;this.path.push([this.x-Math.cos(this.a)*d,this.y-Math.sin(this.a)*d])}
  if(npc){this.wit=.09+w.rnd()*.16;this.mean=w.rnd()<[.2,.35,.5][w.lvl];this.shy=!this.mean&&w.rnd()<.75;this.tired=0;this.nh=3+w.rnd()*22;this.hu=0;this.h=w.rnd()*3|0;this.g=[];const q=w.rnd(),m=q<.45?0:q<.75?1:q<.93?2:4,P=[0,1,2,3,4].sort(()=>w.rnd()-.5);for(let i=0;i<m;i++)this.g.push(SPOT[P[i]]+(w.rnd()*(SPOT[P[i]+1]-SPOT[P[i]])|0))}else{this.h=1;this.g=[]}}
 size(){const q=Math.sqrt(this.score);this.len=4+q*1.5;this.th=1+Math.min(1.5,q*.021)}
 get vis(){return Math.min(this.len,(this.path.length-1)*DS+this.rest)}
 at(d){if(d<=this.rest){const p=this.path[0],k=this.rest?d/this.rest:0;return[this.x+(p[0]-this.x)*k,this.y+(p[1]-this.y)*k]}const f=(d-this.rest)/DS,i=Math.min(f|0,this.path.length-1),a=this.path[i],b=this.path[Math.min(i+1,this.path.length-1)],k=f-i;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
 go(l){const R=.5+.3*this.th;while(l>1e-9){const s=Math.min(l,DS-this.rest);l-=s;const m=s/R,df=wrap(this.want-this.a);this.a=wrap(this.a+Math.max(-m,Math.min(m,df)));this.x+=Math.cos(this.a)*s;this.y+=Math.sin(this.a)*s;this.rest+=s;if(this.rest>=DS-1e-7){this.path.unshift([this.x,this.y]);this.rest=0;const mx=Math.ceil((this.len+2)/DS);if(this.path.length>mx)this.path.length=mx}}}
 think(dt){this.t-=dt;this.ft-=dt;if(this.t>0)return;this.t=this.wit;const w=this.w;
  if(this.ft<=0||!this.gt){this.ft=.35+w.rnd()*.4;this.gt=w.bestFood(this)||[this.x+Math.cos(this.a+w.rnd()-.5)*8,this.y+Math.sin(this.a+w.rnd()-.5)*8]}
  let gx=this.gt[0],gy=this.gt[1],hunt=false,rush=false;const[me,md]=w.near(this.x,this.y);if(this.mean){let bd=8,b=null;for(const o of w.all){if(o===this||o.dead||o.age<2)continue;const d=Math.hypot(rel(o.x-this.x),rel(o.y-this.y))-(o.npc?0:1.5);if(d<bd){bd=d;b=o}}if(b){const l=1.2+Math.min(3,bd*.45);gx=b.x+Math.cos(b.a)*l;gy=b.y+Math.sin(b.a)*l;hunt=true;rush=bd<5.5&&bd>1.4}}
  /* bailīgās bēg no spēlētāja */
  if(this.shy&&md<6.5){gx=this.x-rel(me.x-this.x)*2;gy=this.y-rel(me.y-this.y)*2;hunt=true;rush=md<4.2}
  /* laiku pa laikam slēpjas: bēg prom no visiem, kas ir tuvumā */
  if(this.age>this.nh){this.nh=this.age+14+w.rnd()*24;this.hu=this.age+4+w.rnd()*4}
  if(this.age<this.hu){let fx=0,fy=0,od=99;for(const e of w.all)if(e!==this&&!e.dead){const dx=rel(e.x-this.x),dy=rel(e.y-this.y),d=Math.hypot(dx,dy);if(d<20&&d>0){const k=(e.npc?1:2)/(d*d);fx-=dx*k;fy-=dy*k;if(d<od)od=d}}if(od<20){const l=Math.hypot(fx,fy)||1;gx=this.x+fx/l*8;gy=this.y+fy/l*8;hunt=true;rush=od<6}}
  const g=Math.atan2(rel(gy-this.y),rel(gx-this.x)),r=.4*this.th;let ba=this.a,bc=1e9;for(const o of[0,.3,-.3,.7,-.7,1.2,-1.2,1.8,-1.8,2.5,-2.5]){const a=this.a+o;let c=Math.abs(wrap(g-a))*(hunt?1.1:.8)+Math.abs(o)*.06;for(const d of[.9,1.8,3]){c+=w.danger(this.x+Math.cos(a)*(d+r),this.y+Math.sin(a)*(d+r),r+.75,this)*(4.6-d)*2.2}if(c<bc){bc=c;ba=a}}this.want=ba;if(this.age>this.tired){this.boost=rush&&this.score>45&&w.rnd()<.5;if(this.boost)this.tired=this.age+.5+w.rnd()*.5}else if(this.age>this.tired-.1)this.boost=false;if(!rush&&this.boost&&w.rnd()<.3)this.boost=false}
}
class World{
 constructor(n,lvl,name,rnd=Math.random){Object.assign(this,{n,lvl,rnd,sid:0,fi:0,log:null,time:0,all:[],me:null,back:[],nm:[]});this.food=[...Array(FC*FC)].map(()=>[]);this.fn=0;this.bh=new Int32Array(BC*BC).fill(-1);this.bn=new Int32Array(9000);this.bx=new Float32Array(9000);this.by=new Float32Array(9000);this.br=new Float32Array(9000);this.bs=new Array(9000);this.bd=new Float32Array(9000);this.c=0;
  this.me=null;for(let i=0;i<1500;i++)this.sprinkle();this.me=new Snek(this,name,-1,0,false);this.all.push(this.me);for(let i=0;i<n;i++){this.addNpc(i<2?900+rnd()*900:Math.pow(rnd(),2.4)*600);this.index()}}
 addNpc(score=this.rnd()*40){if(!this.nm.length)this.nm=NAMES.slice().sort(()=>this.rnd()-.5);let name=this.nm.pop();const s=new Snek(this,name,Math.floor(this.rnd()*8),Math.round(score),true);this.all.push(s);if(this.log)this.log.n.push(s)}
 /* cilvēks istabā: parādās netālu no drauga */
 addHuman(name,c,h=1,g=[]){const s=new Snek(this,name,-1,0,false,this.all.find(o=>!o.npc));s.c=c;s.h=h;s.g=g;this.all.push(s);if(this.log)this.log.n.push(s);return s}
 near(x,y){let b=null,m=99;for(const o of this.all)if(!o.npc&&!o.dead){const d=Math.hypot(rel(o.x-x),rel(o.y-y));if(d<m){m=d;b=o}}return[b,m]}
 sprinkle(){const q=this.rnd();this.put(this.rnd()*N,this.rnd()*N,q<.62?1:q<.83?2:q<.94?3:q<.985?5:8,Math.floor(this.rnd()*8),1)}
 put(x,y,v,k,b=0){x=mod(x);y=mod(y);const q={i:++this.fi,x,y,v,k,b,t:this.time};this.food[(y/FS_|0)*FC+(x/FS_|0)].push(q);if(this.log)this.log.a.push(q);if(b)this.fn++}
 cells(x,y,R,f){const a=Math.floor((x-R)/FS_),b=Math.floor((x+R)/FS_),c=Math.floor((y-R)/FS_),d=Math.floor((y+R)/FS_);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)f(this.food[((j%FC+FC)%FC)*FC+(i%FC+FC)%FC])}
 bestFood(s){let b=null,bv=0;this.cells(s.x,s.y,6,L=>{for(const q of L){const dx=rel(q.x-s.x),dy=rel(q.y-s.y),d=Math.hypot(dx,dy),v=Math.min(3,.7+q.v*.3)/(d+1.2)*(1.25+Math.cos(Math.atan2(dy,dx)-s.a));if(v>bv&&d>.8){bv=v;b=[s.x+dx,s.y+dy]}}});return b}
 /* ķermeņu punkti ātrai meklēšanai */
 index(){this.bh.fill(-1);let c=0;for(const s of this.all){if(s.dead||s.age<.9)continue;const st=.42*s.th,r=.4*s.th,L=s.vis;for(let d=0;d<L-.3&&c<9000;d+=st){const p=s.at(d),x=mod(p[0]),y=mod(p[1]),k=(y/BS|0)%BC*BC+(x/BS|0)%BC;this.bx[c]=x;this.by[c]=y;this.br[c]=r;this.bs[c]=s;this.bd[c]=d;this.bn[c]=this.bh[k];this.bh[k]=c++}}this.c=c}
 scan(x,y,R,f){const a=Math.floor((x-R)/BS),b=Math.floor((x+R)/BS),c=Math.floor((y-R)/BS),d=Math.floor((y+R)/BS);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)for(let k=this.bh[((j%BC+BC)%BC)*BC+(i%BC+BC)%BC];k>=0;k=this.bn[k])if(f(k,Math.hypot(rel(this.bx[k]-x),rel(this.by[k]-y))))return true;return false}
 crowd(x,y,R){return this.scan(x,y,R,(k,d)=>d<R)}
 danger(x,y,r,s){let m=0;this.scan(x,y,r+1,(k,d)=>{if(this.bs[k]!==s){const v=(r+this.br[k]-d)/(r+this.br[k]);if(v>m)m=v}});return m}
 kill(s,by){if(s.dead)return;s.dead=true;if(by&&by!==s)by.kills++;if(this.log)this.log.k.push([s.id,by?by.id:0,by&&!by.npc?1:0]);const L=s.vis,st=Math.max(.5,L/46),n=Math.max(3,Math.floor((L-.2)/st)),v=Math.max(3,Math.round((s.score*.7+24)/Math.max(1,n)));for(let i=0;i<n;i++){const p=s.at(i*st),j=()=>(this.rnd()-.5)*.8*s.th;this.put(p[0]+j(),p[1]+j(),v,s.k<0?8:s.k)}
  this.all.splice(this.all.indexOf(s),1);if(s.npc)this.back.push(this.time+1+this.rnd()*2);this.ev.push({dead:s,by})}
 step(dt){this.ev=[];this.time+=dt;const v=PACE[this.lvl];this.index();
  for(const s of this.all){s.age+=dt;if(s.npc)s.think(dt);s.fast=s.boost&&s.score>=10;if(s.fast){const q=Math.min(s.score,(16+s.score*.08)*dt);s.score-=q;s.lost+=q;s.size();if(s.lost>=4){s.lost-=4;const p=s.at(s.vis-.1);this.put(p[0]+(this.rnd()-.5)*.6,p[1]+(this.rnd()-.5)*.6,2,s.k<0?8:s.k)}}s.go(v*(s.npc?.9:1)*(s.fast?1.85:1)*dt)}
  for(const s of[...this.all]){if(s.dead||s.age<1.2)continue;const r=.4*s.th;let hit=null,head=false;this.scan(s.x,s.y,r+1.1,(k,d)=>{const o=this.bs[k];if(o===s||o.dead)return false;if(d<r*.6+this.br[k]*.85){hit=o;return true}return false});
   if(hit){const hd=Math.hypot(rel(hit.x-s.x),rel(hit.y-s.y));head=hd<(r+.4*hit.th)*.85;/* galva pret galvu: puse uz pusi, kurš iet bojā */if(head&&this.rnd()<.5)this.kill(hit,s);else this.kill(s,hit)}}
  for(const s of this.all){if(s.dead)continue;const R=.42+.42*s.th;let got=0;this.cells(s.x,s.y,R,L=>{for(let i=L.length-1;i>=0;i--){const q=L[i];if(Math.hypot(rel(q.x-s.x),rel(q.y-s.y))<R&&this.time-q.t>.35){L[i]=L[L.length-1];L.pop();got+=q.v;if(q.b)this.fn--;if(this.log)this.log.x.push([q.i,s.id]);if(s===this.me)this.ev.push({ate:q})}}});if(got){s.score+=got;s.size()}}
  while(this.fn<1500)this.sprinkle();
  for(let i=this.back.length-1;i>=0;i--)if(this.time>this.back[i]){this.back.splice(i,1);this.addNpc()}
  return this.ev}
 /* jo vairāk nogalini, jo vairāk čūsku */
 more(){if(this.all.length<this.n+20)this.back.push(this.time+1.5)}
 top(){return[...this.all].sort((a,b)=>b.score-a.score)}
}
if(typeof module!=='undefined')module.exports={World,rel,wrap,N};
