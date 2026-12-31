// Renk ayarı, toz, duman, su baskını yansıması, hareket bulanıklığı
import * as THREE from 'three';
// Renk ayarı ton eşlemenin içinde yapılır: ayrı geçiş yok, telefona yük bindirmez
THREE.ShaderChunk.tonemapping_fragment=THREE.ShaderChunk.tonemapping_fragment.replace('gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );',`gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
{vec3 c=gl_FragColor.rgb;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.86);c*=mix(vec3(.86,1.,1.06),vec3(1.06,1.,.9),smoothstep(0.,.3,l));gl_FragColor.rgb=max(c,0.);}`);
const GN=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}`;
export const u={t:{value:0},sim:{value:0}};
const V3=THREE.Vector3;let dum,toz,di=0,suM;const yan={value:null},yG={value:0},coz={value:new THREE.Vector2(1,1)};let yR,yK,yS=0;
export function kur(s,R){const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);
  // Su baskını: bileğe gelen su, tavan ve lambalar düzlem yansımayla görünür
  suM=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:u.t,yan,yG,coz,isk:{value:new THREE.Color(.05,.04,.03)}},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`uniform float t,yG;uniform sampler2D yan;uniform vec2 coz;uniform vec3 isk;varying vec3 w;${GN}void main(){vec2 p=w.xz;float a=n2(p*3.+t*.5),b=n2(p*3.+vec2(5.2,1.3)-t*.4);vec2 k=vec2(a,b)-.5;vec3 v=normalize(cameraPosition-w);float f=.12+.88*pow(1.-clamp(v.y,0.,1.),4.);vec2 q=vec2(gl_FragCoord.x/coz.x,1.-gl_FragCoord.y/coz.y)+k*.045;vec3 c=mix(vec3(.012,.014,.012),texture2D(yan,clamp(q,0.,1.)).rgb,f*yG);c+=isk*pow(max(0.,1.-abs(k.x-k.y)*3.),18.)*.25;gl_FragColor=vec4(c,.55+.4*f);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));suM.scale.set(70,1,70);suM.position.set(32,.08,32);suM.visible=false;suM.renderOrder=3;s.add(suM);yR=new THREE.WebGLRenderTarget(320,320,{type:THREE.HalfFloatType});yK=new THREE.PerspectiveCamera();yan.value=yR.texture;
  // Duman ve toz
  const tx=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.4,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
  const N=140,dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3).fill(-99),3));dg.setAttribute('b',new THREE.BufferAttribute(new Float32Array(N*2),2));dg.setAttribute('r',new THREE.BufferAttribute(new Float32Array(N*3),3));
  dum=new THREE.Points(dg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{m:{value:tx},h:{value:600}},vertexShader:'attribute vec2 b;attribute vec3 r;varying vec4 c;uniform float h;void main(){c=vec4(r,b.y);vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(b.x*h/-p.z,260.);}',fragmentShader:'uniform sampler2D m;varying vec4 c;void main(){float a=texture2D(m,gl_PointCoord).a*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb,a);}'}));dum.frustumCulled=false;dum.L=Array.from({length:N},()=>({o:0}));s.add(dum);
  const M=130,tg=new THREE.BufferGeometry(),tp=new Float32Array(M*3);for(let i=0;i<M;i++)tp.set([Math.random()*5,Math.random()*2.6+.1,Math.random()*5],i*3);tg.setAttribute('position',new THREE.BufferAttribute(tp,3));toz=new THREE.Points(tg,new THREE.PointsMaterial({map:tx,color:0xffe2b8,size:.018,transparent:true,opacity:.35,depthWrite:false,blending:2}));toz.frustumCulled=false;toz.ham=Float32Array.from(tp);toz.visible=false;s.add(toz)}
// n parça duman; ren doğrusal renk
export function duman(x,y,z,n=20,ren=[.02,.02,.022],yay=.4){for(let i=0;i<n;i++){const d=dum.L[di=(di+1)%dum.L.length];const a=Math.random()*6.3,r=Math.random()*yay;Object.assign(d,{x:x+Math.cos(a)*r,y:y+(Math.random()-.5)*1.4*yay*2,z:z+Math.sin(a)*r,vx:Math.cos(a)*.5*Math.random(),vy:.25+Math.random()*.6,vz:Math.sin(a)*.5*Math.random(),o:1,s:.25+Math.random()*.4,h:.5+Math.random()*.5,ren})}}
export function guncelle(dt,px,pz,fen,yuk){u.t.value+=dt;dum.material.uniforms.h.value=yuk;
  const g=dum.geometry,p=g.attributes.position,b=g.attributes.b,r=g.attributes.r;let v=false;dum.L.forEach((d,i)=>{if(d.o<=0){b.array[i*2+1]=0;return}v=true;d.o-=dt*d.h;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;d.vx*=1-dt;d.vz*=1-dt;p.array.set([d.x,d.y,d.z],i*3);b.array[i*2]=d.s*(2.2-d.o*1.2);b.array[i*2+1]=Math.max(0,d.o)*.75;r.array.set(d.ren,i*3)});if(v||dum.v){p.needsUpdate=b.needsUpdate=r.needsUpdate=true}dum.v=v;dum.visible=v;
  toz.visible=fen;if(toz.visible){const h=toz.ham,q=toz.geometry.attributes.position,T=u.t.value,m=(a,c)=>c-2.5+(((a-c+2.5)%5)+5)%5;for(let i=0;i<q.count;i++){q.array[i*3]=m(h[i*3]+.25*Math.sin(T*.2+i),px);q.array[i*3+1]=h[i*3+1]+.1*Math.sin(T*.3+i*2);q.array[i*3+2]=m(h[i*3+2]+T*.03,pz)}q.needsUpdate=true}}

// Düzlem yansıma: su birikintisi görünürken sahne aynadaki yerden küçük boyda çizilir (iki karede bir)
export const su=v=>{suM.visible=v};const YW=.08,pl=new THREE.Plane(),qv=new THREE.Vector4(),cp=new THREE.Vector4(),mm=new THREE.Matrix4();
export function yansit(R,s,kam,ac){coz.value.set(R.domElement.width,R.domElement.height);let g=false;if(ac){kam.updateMatrixWorld();mm.multiplyMatrices(kam.projectionMatrix,kam.matrixWorldInverse);g=suM.visible}yG.value=g?1:0;if(!g||(yS^=1))return g;
  yK.fov=kam.fov;yK.aspect=kam.aspect;yK.near=kam.near;yK.far=22;yK.position.set(kam.position.x,2*YW-kam.position.y,kam.position.z);yK.rotation.set(-kam.rotation.x,kam.rotation.y,-kam.rotation.z,'YXZ');yK.updateProjectionMatrix();yK.updateMatrixWorld();
  // Suyun altında kalanı kes: yakın düzlem su yüzeyine yatırılır
  pl.set(new V3(0,1,0),-YW-.01).applyMatrix4(yK.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const e=yK.projectionMatrix.elements;qv.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(qv));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;yK.projectionMatrixInverse.copy(yK.projectionMatrix).invert();
  suM.visible=false;const og=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setRenderTarget(yR);R.clear();R.render(s,yK);R.setRenderTarget(null);R.shadowMap.autoUpdate=og;suM.visible=true;return true}
// Hareket bulanıklığı: hızlı dönüşte ve saldırıda önceki kare üstte iz bırakır
let bT=null,bS,bK,bM,bV=0;const b0=new THREE.Vector2();
export function bulanik(R,guc){if(guc<.03){bV=0;return}R.getDrawingBufferSize(b0);if(!bS){bS=new THREE.Scene();bK=new THREE.OrthographicCamera(-1,1,1,-1,0,1);bM=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{m:{value:null},a:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D m;uniform float a;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(m,v).rgb,a);}'});const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),bM);q.frustumCulled=false;bS.add(q)}
  if(!bT||bT.image.width!==b0.x||bT.image.height!==b0.y){bT?.dispose();bT=new THREE.FramebufferTexture(b0.x,b0.y);bM.uniforms.m.value=bT;bV=0}
  if(bV){bM.uniforms.a.value=Math.min(.62,guc);const o=R.autoClear;R.autoClear=false;R.render(bS,bK);R.autoClear=o}R.copyFramebufferToTexture(bT);bV=1}
