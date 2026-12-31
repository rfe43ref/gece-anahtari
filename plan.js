// Kat planları: koridorlar elle çizildi, odalar koridor boyunca dizilir ve yürüyüş sırasıyla numaralanır. Yalnız mantık, çizim yok
export const KATLAR=[
 {ad:'Sakin kat',k:[[0,0,28,2],[0,14,28,2],[0,0,2,16],[26,0,2,16],[13,0,2,16]],oda:16,kar:.12,lam:.95,mis:3},
 {ad:'Fırtına',k:[[0,0,30,2],[0,0,2,14],[0,12,18,2],[16,12,2,14],[16,24,14,2],[28,0,2,26]],oda:18,kar:.2,ruz:1},
 {ad:'Pusu',k:[[0,0,16,2],[0,14,16,2],[0,0,2,16],[14,0,2,16],[14,7,20,2],[32,0,2,16]],oda:18,kar:.2,huy:['pusu']},
 {ad:'Su baskını',k:[[14,0,2,32],[0,15,30,2],[14,30,16,2],[28,15,2,17]],oda:18,kar:.25,su:1},
 {ad:'Sönen ışıklar',k:[[0,0,2,30],[24,0,2,30],[0,8,26,2],[0,21,26,2]],oda:19,kar:.3,huy:['isik']},
 {ad:'Duman',k:[[0,0,14,2],[0,12,14,2],[0,0,2,14],[12,0,2,14],[12,6,14,2],[24,0,2,14],[24,0,14,2],[24,12,14,2],[36,0,2,14]],oda:19,kar:.3,sis:1,huy:['pusu']},
 {ad:'Keskin kulak',k:[[0,0,34,2],[0,0,2,16],[11,0,2,16],[22,0,2,16],[32,0,2,16],[0,14,13,2]],oda:20,kar:.3,huy:['kulak']},
 {ad:'Karanlık kat',k:[[0,0,30,2],[28,0,2,26],[4,24,26,2],[4,12,2,14],[4,12,14,2],[16,12,2,12],[0,0,2,14],[0,12,6,2]],oda:20,kar:.75,lam:.12},
 {ad:'Sessiz adım',k:[[0,8,34,2],[16,8,2,20],[4,26,26,2],[4,8,2,20],[28,8,2,20]],oda:20,kar:.35,huy:['sessiz','pusu']},
 {ad:'Su ve fırtına',k:[[0,0,2,38],[13,0,2,38],[0,0,15,2],[0,12,15,2],[0,24,15,2],[0,36,15,2]],oda:20,kar:.4,su:1,ruz:1,huy:['isik']},
 {ad:'İki kapıcı',k:[[0,0,36,2],[0,0,2,12],[0,12,36,2],[18,0,2,26],[18,24,18,2],[34,0,2,26]],oda:21,kar:.35,cift:1},
 {ad:'Son kat',k:[[0,0,12,2],[0,0,2,12],[0,10,24,2],[10,0,2,24],[10,22,14,2],[22,10,2,14]],oda:16,kar:.5,lam:.4,cift:1,huy:['pusu','isik','kulak']},
 {ad:'Zemin kat',k:[[0,0,26,3],[0,0,2,18],[0,16,26,2],[24,0,2,18],[12,0,2,18]],oda:13,kar:.3,cift:1,cikis:1,mis:0,huy:['pusu']}];
export const W=64,H=64,PAY=9;
export const rasgele=t=>{let s=(t*2654435761>>>0)||1;return()=>{s=(s+0x6D2B79F5)|0;let q=Math.imul(s^s>>>15,1|s);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}};
const YON=[[0,-1],[1,0],[0,1],[-1,0]];
// Dönen plan: R bölge numaraları, B bölgeler, K kapılar, EV/EH karo kenarları (0 açık, -1 duvar, n+1 kapı)
// Her gecenin kuralı katın kuralına eklenir
export const GECE=[null,{ad:'İlk gece'},{ad:'Pusu gecesi',not:'Kapıcı artık köşelerde bekliyor.',huy:['pusu']},{ad:'Karanlık gece',not:'Lambaların çoğu yanmıyor.',lam:.35,kar:.25,huy:['isik']},{ad:'Son gece',not:'İki kapıcı var, ikisi de iyi duyuyor.',cift:1,huy:['pusu','kulak']}];
const kural=(kat,g)=>{const T=KATLAR[kat-1],n=GECE[Math.min(4,g)];return{...T,kar:Math.min(.85,(T.kar||.2)+(n.kar||0)),lam:(T.lam??.82)*(n.lam||1),cift:T.cift||n.cift,huy:[...new Set([...(T.huy||[]),...(n.huy||[])])]}};
export function kurPlan(kat,gece=1){const T=kural(kat,gece),ay=(gece-1)%2,w=Math.max(...T.k.map(q=>q[0]+q[2])),R=new Int16Array(W*H),B=[null,{id:1,tur:'kor',kar:[]}],K=[],rs=rasgele(kat*97+gece*13);
  for(let[x,z,a,b]of T.k){if(ay)x=w-x-a;for(let j=0;j<b;j++)for(let i=0;i<a;i++)R[(z+j+PAY)*W+x+i+PAY]=1}
  const al=(x,z)=>x<0||z<0||x>=W||z>=H?-2:R[z*W+x];
  const kor=[];for(let z=0;z<H;z++)for(let x=0;x<W;x++)if(al(x,z)===1)kor.push([x,z]);
  const yer=(cx,cz,n,t,gen,der,kp)=>{const L=[];for(let v=0;v<der;v++)for(let u=0;u<gen;u++){const x=cx+n[0]*(v+1)+t[0]*(u-kp),z=cz+n[1]*(v+1)+t[1]*(u-kp);if(x<1||z<1||x>=W-1||z>=H-1||al(x,z)!==0)return null;L.push([x,z,u,v])}return L};
  const bolge=(tur,cx,cz,n,t,L,gen,der,kp,ek={})=>{const b={id:B.length,tur,n,t,gen,der,kar:L.map(q=>[q[0],q[1]]),o:[cx+.5+n[0]*.5-t[0]*(kp+.5),cz+.5+n[1]*.5-t[1]*(kp+.5)],...ek};B.push(b);for(const[x,z]of L)R[z*W+x]=b.id;b.kapi=kapi(cx,cz,cx+n[0],cz+n[1],1,b.id,tur);return b};
  const kapi=(ax,az,bx,bz,A,C,tur)=>{const k={id:K.length,ax,az,bx,bz,A,B:C,x:(ax+bx+1)/2,z:(az+bz+1)/2,nx:bx-ax,nz:bz-az,tur,acik:0,hedef:0,kilit:null,takoz:null};K.push(k);return k};
  // Asansör: ilk koridorun ortasına en yakın uygun duvar
  {const[x0,z0,a]=T.k[0],mx=(ay?w-x0-a:x0)+a/2+PAY,mz=z0+1+PAY;let en=null,ed=1e9;for(const[x,z]of kor)for(const n of YON){if(al(x+n[0],z+n[1])!==0)continue;const t=[-n[1],n[0]],L=yer(x,z,n,t,2,2,0);if(!L)continue;const d=Math.hypot(x-mx,z-mz);if(d<ed){ed=d;en=[x,z,n,t,L]}}const[x,z,n,t,L]=en;bolge('asansor',x,z,n,t,L,2,2,0)}
  const as=B[2],bas=[as.kapi.ax,as.kapi.az];
  // Koridor boyunca uzaklık
  const U=new Int16Array(W*H).fill(-1),sira=[bas];U[bas[1]*W+bas[0]]=0;for(let i=0;i<sira.length;i++){const[x,z]=sira[i];for(const n of YON){const a=x+n[0],b=z+n[1];if(al(a,b)===1&&U[b*W+a]<0){U[b*W+a]=U[z*W+x]+1;sira.push([a,b])}}}
  let no=0,say=0;const say2=()=>++say;
  if(T.cikis){let en=null,ed=-1;for(const[x,z]of sira)for(const n of YON){const t=[-n[1],n[0]],L=al(x+n[0],z+n[1])===0&&yer(x,z,n,t,3,2,1);if(L&&U[z*W+x]>ed){ed=U[z*W+x];en=[x,z,n,t,L]}}bolge('cikis',...en.slice(0,4),en[4],3,2,1)}
  for(const[x,z]of sira){for(const n of YON){if(al(x+n[0],z+n[1])!==0||no>=T.oda)continue;const depo=say%6===3,g=depo?3:4,d=depo?3:5,t1=[-n[1],n[0]],t2=[n[1],-n[0]];let c=null;for(const t of rs()<.5?[t1,t2]:[t2,t1]){const L=yer(x,z,n,t,g,d,depo?1:2);if(L){c=[t,L];break}}if(!c)continue;say2();
    if(depo)bolge('depo',x,z,n,c[0],c[1],3,3,1);else{const b=bolge('oda',x,z,n,c[0],c[1],4,5,2,{no:kat>12?no+1:kat*100+ ++no});if(kat>12)no++;b.karanlik=rs()<(T.kar||.2);b.tarz=rs()*3|0;const q=c[1].filter(k=>k[2]<2&&k[3]<2);const y={id:B.length,tur:'banyo',ust:b.id,n,t:c[0],gen:2,der:2,kar:q.map(k=>[k[0],k[1]]),o:b.o,karanlik:b.karanlik};B.push(y);b.kar=b.kar.filter(k=>!y.kar.some(m=>m[0]===k[0]&&m[1]===k[1]));for(const[a,e]of y.kar)R[e*W+a]=y.id;b.banyo=y.id;const A=c[1].find(k=>k[2]===2&&k[3]===1),E=c[1].find(k=>k[2]===1&&k[3]===1);y.kapi=kapi(A[0],A[1],E[0],E[1],b.id,y.id,'banyo')}}}
  const EV=new Int16Array(W*H),EH=new Int16Array(W*H);for(let z=1;z<H;z++)for(let x=1;x<W;x++){const r=R[z*W+x];if(R[z*W+x-1]!==r)EV[z*W+x]=-1;if(R[(z-1)*W+x]!==r)EH[z*W+x]=-1}
  for(const k of K){if(k.nx)EV[k.az*W+Math.max(k.ax,k.bx)]=k.id+1;else EH[Math.max(k.az,k.bz)*W+k.ax]=k.id+1}
  for(const b of B)if(b&&b.o)b.P=(u,v)=>[b.o[0]+b.t[0]*u+b.n[0]*v,b.o[1]+b.t[1]*u+b.n[1]*v];
  // Oda penceresi: arka duvarın dışı boşsa
  for(const b of B)if(b?.tur==='oda'){const[x,z]=b.P(2.5,5.5);b.pencere=al(Math.floor(x),Math.floor(z))===0}
  return{T,kat,gece,R,B,K,EV,EH,U,asansor:as,bolge:(x,z)=>al(Math.floor(x),Math.floor(z)),sira}}
// ---------- Görüş, çarpışma, yol ----------
let PL=null,KU=null;const C=.25,N1=W*4,N=N1*H*4;let G=null;const hyp=Math.hypot;
export const kapali=k=>k.acik<.75;
// ku: eşya kutuları [x0,z0,x1,z1]
export function baglan(p,ku){PL=p;KU=new Map();const ek=(a)=>{for(let z=Math.floor(a[1]);z<=Math.floor(a[3]);z++)for(let x=Math.floor(a[0]);x<=Math.floor(a[2]);x++){const k=z*W+x;KU.has(k)?KU.get(k).push(a):KU.set(k,[a])}};ku.forEach(ek);const t=.07;
  for(let z=1;z<H;z++)for(let x=1;x<W;x++){const v=p.EV[z*W+x],h=p.EH[z*W+x];if(v<0)ek([x-t,z-t,x+t,z+1+t]);else if(v>0){ek([x-t,z-t,x+t,z+.05]);ek([x-t,z+.95,x+t,z+1+t])}if(h<0)ek([x-t,z-t,x+1+t,z+t]);else if(h>0){ek([x-t,z-t,x+.05,z+t]);ek([x+.95,z-t,x+1+t,z+t])}}
  G=new Uint8Array(N);const P2=.32;for(let j=0;j<H*4;j++)for(let i=0;i<N1;i++){const x=i*C,z=j*C,k=j*N1+i;if(p.bolge(x,z)<=0){G[k]=1;continue}L:for(let b=Math.floor(z-P2);b<=Math.floor(z+P2);b++)for(let a=Math.floor(x-P2);a<=Math.floor(x+P2);a++)for(const q of KU.get(b*W+a)||[])if(x>q[0]-P2&&x<q[2]+P2&&z>q[1]-P2&&z<q[3]+P2){G[k]=1;break L}}
  for(const k of p.K)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const x=Math.round(k.x/C)+i,z=Math.round(k.z/C)+j,u=z*N1+x,al=Math.abs(k.nx?x*C-k.x:z*C-k.z),yn=Math.abs(k.nx?z*C-k.z:x*C-k.x);if(al<.3&&yn<.13)G[u]=k.id+2;else if(al<.13)G[u]=1}
  // Asansörden ulaşılamayan cepler kapatılır; yol hiçbir zaman oradan başlamaz
  const[ax,az]=p.asansor.P(1,1.1),b0=Math.round(az/C)*N1+Math.round(ax/C),gor=new Uint8Array(N),yg=[b0];gor[b0]=1;while(yg.length){const i=yg.pop();for(const d of[1,-1,N1,-N1]){const j=i+d;if(!gor[j]&&G[j]!==1){gor[j]=1;yg.push(j)}}}for(let i=0;i<N;i++)if(!gor[i])G[i]=1}
const yakinlar=function*(x,z,r){for(let b=Math.floor(z-r);b<=Math.floor(z+r);b++)for(let a=Math.floor(x-r);a<=Math.floor(x+r);a++){const L=KU.get(b*W+a);if(L)yield*L}};
export function kay(p,dx,dz,r){for(const[a,b]of[[dx,0],[0,dz]]){if(!a&&!b)continue;const x=p.x+a,z=p.z+b;let ok=true;for(const k of yakinlar(x,z,r))if(x+r>k[0]&&x-r<k[2]&&z+r>k[1]&&z-r<k[3]){if(p.x+r>k[0]&&p.x-r<k[2]&&p.z+r>k[1]&&p.z-r<k[3]&&!(x>k[0]&&x<k[2]&&z>k[1]&&z<k[3])&&(a?a*(p.x-(k[0]+k[2])/2):b*(p.z-(k[1]+k[3])/2))>0)continue;ok=false;break}
  if(ok)for(const k of PL.K)if(kapali(k)){const al=k.nx?x-k.x:z-k.z,ao=k.nx?p.x-k.x:p.z-k.z,yn=k.nx?z-k.z:x-k.x;if(Math.abs(al)<r+.05&&Math.abs(yn)<.5+r&&Math.abs(al)<=Math.abs(ao)&&Math.abs(ao)<1.2){ok=false;break}}
  if(ok){p.x=x;p.z=z}}}
// Karo karo ışın: duvar ya da kapalı kapı keser. uzak verilirse çarpma uzaklığını döndürür
export function isin(ax,az,bx,bz,uzak){const dx=bx-ax,dz=bz-az,L=hyp(dx,dz)||1e-6;let x=Math.floor(ax),z=Math.floor(az);const X=Math.floor(bx),Z=Math.floor(bz),sx=dx>0?1:-1,sz=dz>0?1:-1,tx=Math.abs(1/(dx||1e-9)),tz=Math.abs(1/(dz||1e-9));let mx=(dx>0?x+1-ax:ax-x)*tx,mz=(dz>0?z+1-az:az-z)*tz;for(let i=0;i<140;i++){if(x===X&&z===Z)return uzak?L:false;let e,t;if(mx<mz){t=mx;e=PL.EV[z*W+(sx>0?x+1:x)];x+=sx;mx+=tx}else{t=mz;e=PL.EH[(sz>0?z+1:z)*W+x];z+=sz;mz+=tz}if(t>1)return uzak?L:false;if(e<0||e>0&&kapali(PL.K[e-1]))return uzak?{u:t*L,k:e>0?PL.K[e-1]:null}:true}return uzak?L:true}
export const gorunur=(ax,az,bx,bz)=>!isin(ax,az,bx,bz);
const g=new Float32Array(N),dam=new Uint32Array(N),kap=new Uint32Array(N),ana=new Int32Array(N);let no=0;const yf=new Float32Array(N),yi=new Int32Array(N);let yn=0;
const it=(f,i)=>{let n=yn++;while(n){const a=(n-1)>>1;if(yf[a]<=f)break;yf[n]=yf[a];yi[n]=yi[a];n=a}yf[n]=f;yi[n]=i};
const al2=()=>{const u=yi[0],f=yf[--yn],s=yi[yn];let n=0;for(;;){let c=n*2+1;if(c>=yn)break;if(c+1<yn&&yf[c+1]<yf[c])c++;if(yf[c]>=f)break;yf[n]=yf[c];yi[n]=yi[c];n=c}yf[n]=f;yi[n]=s;return u};
// gec(k): kapıdan geçebilir mi
const bos=(i,gec)=>{const v=G[i];return v===0||v>1&&gec(PL.K[v-2])};
const enYakin=(x,z,gec)=>{const a=Math.round(x/C),b=Math.round(z/C);let en=-1,ed=1e9;for(let r=0;r<7;r++){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const k=(b+j)*N1+a+i;if(k<0||k>=N||!bos(k,gec))continue;const X=(a+i)*C,Z=(b+j)*C,d=hyp(X-x,Z-z);if(d<ed&&(r<1||!isin(x,z,X,Z))){ed=d;en=k}}if(en>=0)return en}return-1};
const duz=(a,b,gec)=>{const ax=a%N1,az=a/N1|0,bx=b%N1,bz=b/N1|0,n=Math.ceil(hyp(bx-ax,bz-az)*3);for(let i=1;i<n;i++){const u=i/n;if(!bos(Math.round(az+(bz-az)*u)*N1+Math.round(ax+(bx-ax)*u),gec))return false}return true};
export function bul(x,z,X,Z,gec){const s=enYakin(x,z,gec),e=enYakin(X,Z,gec);if(s<0)return{L:[],ulas:false,u:0};no++;yn=0;g[s]=0;dam[s]=no;ana[s]=-1;const ex=e<0?Math.round(X/C):e%N1,ez=e<0?Math.round(Z/C):e/N1|0,h=i=>{const a=Math.abs(i%N1-ex),b=Math.abs((i/N1|0)-ez);return a>b?a+.414*b:b+.414*a};it(h(s),s);let en=s,eh=h(s),bit=false;
  while(yn){const i=al2();if(kap[i]===no)continue;kap[i]=no;if(i===e){en=i;bit=true;break}const q=h(i);if(q<eh){eh=q;en=i}for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const j=i+dj*N1+di;if(!bos(j,gec)||di&&dj&&(!bos(i+di,gec)||!bos(i+dj*N1,gec)))continue;const c=g[i]+(di&&dj?1.414:1);if(dam[j]!==no||c<g[j]){dam[j]=no;g[j]=c;ana[j]=i;it(c+h(j),j)}}}
  const Y=[];for(let i=en;i>=0;i=ana[i])Y.push(i);Y.reverse();const L=[];if(!serbest(x,z))L.push([s%N1*C,(s/N1|0)*C]);let k=0;while(k<Y.length-1){let m=Math.min(Y.length-1,k+50);while(m>k+1&&!duz(Y[k],Y[m],gec))m--;L.push([Y[m]%N1*C,(Y[m]/N1|0)*C]);k=m}return{L,ulas:bit,u:g[en]*C}}
// Bir gövdeyi hedefe yürütür. a: {x,z,yol,...}; ac(k): önündeki kapıyı açtırır
export function yuru(a,X,Z,v,dt,gec,ac,r=.27){const s=yuru2(a,X,Z,v,dt,gec,ac,r);
  // Bir yere takılırsa en yakın boş noktaya kayar
  if(!s.var&&s.m<v*dt*.12&&!s.kp){a.tk=(a.tk||0)+dt;if(a.tk>1.2){a.tk=.6;a.yT=0;const i=enYakin(a.x,a.z,gec);if(i>=0){const x=i%N1*C,z=(i/N1|0)*C;if(!isin(a.x,a.z,x,z)){a.x=x;a.z=z}}}}else a.tk=0;return s}
function yuru2(a,X,Z,v,dt,gec,ac,r){let kp=0;a.yT=(a.yT||0)-dt;if(!a.yol||a.yT<=0||hyp(a.yh[0]-X,a.yh[1]-Z)>.6&&a.yT<.3){a.yol=bul(a.x,a.z,X,Z,gec);a.yh=[X,Z];a.yT=a.yol.ulas?.5:1.2}
  const L=a.yol.L;while(L.length&&hyp(L[0][0]-a.x,L[0][1]-a.z)<.1)L.shift();if(!L.length)return{ulas:a.yol.ulas,var:true,m:0};
  const[hx,hz]=L[0],dx=hx-a.x,dz=hz-a.z,d=hyp(dx,dz);a.yy=Math.atan2(dx,dz);for(const k of PL.K)if(kapali(k)&&hyp(k.x-a.x,k.z-a.z)<1.05){const p=k.nx?a.x-k.x:a.z-k.z;for(const q of L.slice(0,3)){if((k.nx?q[0]-k.x:q[1]-k.z)*p<=.02){ac?.(k);kp=1;break}}}
  const s=Math.min(d,v*dt),ox=a.x,oz=a.z;kay(a,dx/d*s,dz/d*s,r);return{ulas:a.yol.ulas,var:false,kp,m:hyp(a.x-ox,a.z-oz)}}
export const serbest=(x,z)=>G[Math.round(z/C)*N1+Math.round(x/C)]===0;
