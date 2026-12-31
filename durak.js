// Durak ağı: oyuncu serbest yürümez, duraktan durağa gider. Yalnız mantık
import {PAY,KATLAR} from './plan.js';
const hyp=Math.hypot;
export function durakKur(PL,KT){const N=[],ek=(x,z,b)=>{const d={i:N.length,x,z,b,k:[]};N.push(d);return d},bagla=(a,b,kapi)=>{if(a===b||a.k.some(q=>q.d===b))return;a.k.push({d:b,kapi});b.k.push({d:a,kapi})};
  // Koridor: her kolun orta çizgisi. Kavşaklar, uçlar, kapı önleri ve kol önleri durak olur
  const w=Math.max(...PL.T.k.map(q=>q[0]+q[2])),ay=(PL.gece-1)%2,C=PL.T.k.map(([x,z,a,b])=>{x=(ay?w-x-a:x)+PAY;z+=PAY;const y=a>=b,g=y?b:a;return{y,x0:x,z0:z,x1:x+a,z1:z+b,m:y?z+b/2:x+a/2,a:(y?x:z)+g/2,b:(y?x+a:z+b)-g/2,L:[]}}),ort=(x,z,r=.05)=>N.find(n=>n.b===1&&hyp(n.x-x,n.z-z)<r);
  const koy=(c,s,r)=>{s=Math.max(c.a,Math.min(c.b,s));let n=c.L.filter(q=>Math.abs((c.y?q.x:q.z)-s)<r).sort((p,q)=>Math.abs((c.y?p.x:p.z)-s)-Math.abs((c.y?q.x:q.z)-s))[0];if(n)return n;const x=c.y?s:c.m,z=c.y?c.m:s;n=ort(x,z)||ek(x,z,1);c.L.push(n);return n};
  for(const h of C)if(h.y)for(const v of C)if(!v.y&&h.x0<v.x1&&v.x0<h.x1&&h.z0<v.z1&&v.z0<h.z1){const n=ort(v.m,h.m)||ek(v.m,h.m,1);for(const c of[h,v])if(!c.L.includes(n))c.L.push(n)}
  for(const c of C){koy(c,c.a,1.1);koy(c,c.b,1.1)}
  const on=(x,z,nx)=>{const L=C.filter(c=>x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1),c=L.find(c=>c.y===!nx)||L[0];return koy(c,c.y?x:z,.75)};
  // Odaların içi
  const IC={oda:[[2.5,1.05],[2.3,3.05]],banyo:[[1.15,1.2]],depo:[[1.5,1.45]],asansor:[[1,1.05]],cikis:[[1.5,.95]]},ilk={};for(const b of PL.B)if(b&&IC[b.tur]){const L=IC[b.tur].map(([u,v])=>ek(...b.P(u,v),b.id));ilk[b.id]=L[0];if(L[1])bagla(L[0],L[1])}
  for(const k of PL.K){const a=k.A===1?on(k.ax+.5,k.az+.5,k.nx):ilk[k.A];bagla(a,ilk[k.B],k)}
  KT.kolYer.forEach(q=>on(q.tx??q.x+q.nx*.5,q.tz??q.z+q.nz*.5,q.nx));
  for(const c of C){const s=n=>c.y?n.x:n.z;c.L.sort((p,q)=>s(p)-s(q));for(let i=0;i<c.L.length-1;i++){const p=c.L[i],q=c.L[i+1],u=s(q)-s(p),m=Math.floor(u/4.2);let o=p;for(let j=1;j<=m;j++){const t=s(p)+u*j/(m+1),n=ek(c.y?t:c.m,c.y?c.m:t,1);bagla(o,n);o=n}bagla(o,q)}}
  return N}
