// Marking: the drawn figure.
// Joints in, a drawing out. See README.md in this folder. No clock, no DOM, no network: the caller says what time it is.
'use strict';
const JOINT_NAMES=['pelvis','spine','chest','neck','head','nose','lShoulder','lElbow','lWrist','lHand','rShoulder','rElbow','rWrist','rHand','lHip','lKnee','lAnkle','lHeel','lToe','rHip','rKnee','rAnkle','rHeel','rToe','lThumb','lIndex','lPinky','rThumb','rIndex','rPinky','lEar','rEar'];
export {JOINT_NAMES as JOINTS};
const J=Object.fromEntries(JOINT_NAMES.map((n,i)=>[n,i]));
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
const gauss=(a,sig)=>{const r=Math.ceil(sig*3),o=new Float32Array(a.length);for(let i=0;i<a.length;i++){let s=0,w=0;
  for(let k=-r;k<=r;k++){const j=Math.min(a.length-1,Math.max(0,i+k)),g=Math.exp(-k*k/(2*sig*sig));s+=a[j]*g;w+=g;}o[i]=s/w;}return o;};
const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],sub=(a,b)=>add(a,b,-1),mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1e-9;return mul(a,1/l);},
 mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],off=(a,d)=>nrm(add(a,d,-dot(a,d)));

const jh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);},
 jn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(jh(i,j),jh(i+1,j),a),lerp(jh(i,j+1),jh(i+1,j+1),a),b);};
const SH={
common: String.raw`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define NP __NP__
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
layout(std140) uniform Body{vec4 A[NP],B[NP],C[NP],D[NP],S[NP],SR[NP],L[NP],LR[NP];}; // see addPrim()
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.3)*.28+vn(p*4.3+3.1)*.17;}`,

quad: String.raw`out vec2 uv; void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`,

body: String.raw`in vec2 uv; layout(location=0) out vec4 o; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2;
const int NG=__NG__; const ivec2 GR[NG]=ivec2[](__GR__); // groups of primitives
uniform vec4 uGV[NG],uGL[NG];
uniform float uH; uniform vec4 JN[NG];                                              // where each limb joins, and how softly
uniform vec4 uCam;   // eye.xyz, tan(half height)
uniform vec4 uView;  // aspect, vertical shift, pool centre x, time
uniform vec3 uKey,uKX,uKY,hP,hL,hU,hF,cP,cL,cU,cF,pP,pL,pF;
const int MA=__MA__;
int act[MA]; int nA=0;
float seg2(vec2 p,vec4 s){vec2 b=s.zw-s.xy,a=p-s.xy;return length(a-b*clamp(dot(a,b)/max(dot(b,b),1e-9),0.,1.));}
float prim(int i,vec3 p){
 vec4 a=A[i],b=B[i],c=C[i],d=D[i]; vec3 q=p-a.xyz;
 float h=clamp(dot(q,b.xyz)*b.w,0.,1.); q-=b.xyz*h; q+=c.xyz*(dot(c.xyz,q)*c.w);
 float t=max(0.,1.-abs(h-d.z)*1.9); t=t*t*(3.-2.*t);
 return (length(q)-mix(a.w,d.w,h)-d.y*t)/(1.+.45*c.w);
}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float join(float d,float g,int cg,vec3 p){
 if(cg<=0)return min(d,g); vec4 j=JN[cg];
 return smin(d,g,mix(j.w,.002,smoothstep(.04,.17,distance(p,j.xyz))));
}
float map(vec3 p){
 float d=1e3,g=1e3; int cg=-1;
 for(int n=0;n<nA;n++){int i=act[n]; int gr=int(SR[i].w);
  if(gr!=cg){d=join(d,g,cg,p);g=1e3;cg=gr;}
  g=smin(g,prim(i,p),D[i].x);}
 return join(d,g,cg,p);
}
float nE=.0022;
vec3 normal(vec3 p){vec2 e=vec2(1,-1)*nE;
 return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}`,

guide: String.raw`uniform float uZ; uniform vec4 uWear; // sleeve, trouser leg (0..1 of the limb), hairline, beard
 uniform vec4 uFringe; // a fringe: how high it lies on the brow in the middle, how much higher towards her left ; the height below which an ear shows ; how much higher the hair stops in front of the ear than behind it
 uniform float uTemple; // how far round the side of the head the bare brow goes: 1 leaves hair from the corner of the eye to the ear, and from the side that hides the face
 uniform vec2 uOpen; // the coat open at the throat: half its width at the collar, how far down it goes
 uniform vec4 uNape; uniform float uFold; // her neck folded forward over her chest, as when she sits and folds over her feet. uNape: where cloth stops on the neck, a direction and a shift; upright it is the chest's own up, folded it goes round the neck. uFold: 0 upright, 1 folded; folded, what was the open throat of a coat is the back of her neck, and closed
 uniform vec4 uCoat,uDress; // coat: neckline, sleeve from, sleeve to, on ; dress: a shirt of its own, where it ends (above or below the hips), shoes, how deep the V of its neck is
void main(){
 vec2 s=(uv*2.-1.)*vec2(uView.x,1.)*uCam.w; s.y+=uView.y; vec3 ro=uCam.xyz, rd=vec3(s,-1.); float rl=length(rd),t0=1e3,t1=0.;
 o=vec4(0,1,1,0); o1=vec4(0); o2=vec4(0); gl_FragDepth=1.; vec3 wG=vec3(0); // shirt, coat or apron, shoes
 for(int g=0;g<NG;g++){vec2 q=abs(s-uGV[g].xy);if(q.x>uGV[g].z||q.y>uGV[g].w)continue;
  for(int i=GR[g].x;i<GR[g].y;i++) if(nA<MA && seg2(s,S[i])<SR[i].x){act[nA++]=i;t0=min(t0,SR[i].y);t1=max(t1,SR[i].z);}}
 float t=t0,d=1.,best=1e3; bool hit=false; float px=2.*uCam.w/uH*t0;
 if(nA>0)for(int k=0;k<__RS__;k++){d=map(ro+rd*t);best=min(best,d);if(d<.0009){hit=true;break;}t+=d*.9/rl;if(t>t1)break;}
 if(!hit&&best>px*.35){ // the floor: is the lamp blocked here?
  if(s.y<-.03){vec3 p=ro+rd*(-uCam.y/s.y); vec2 l=vec2(dot(p,uKX),dot(p,uKY)); float sh=0.;
   for(int g=0;g<NG;g++){vec2 q=abs(l-uGL[g].xy)-uGL[g].zw;if(max(q.x,q.y)>.05)continue;
    for(int i=GR[g].x;i<GR[g].y;i++){if(LR[i].w>7.5)continue;vec2 b=L[i].zw-L[i].xy,a=l-L[i].xy;float h=clamp(dot(a,b)/max(dot(b,b),1e-9),0.,1.);
     sh=max(sh,1.-smoothstep(-.02,.03,length(a-b*h)-mix(LR[i].x,LR[i].y,h)));}}
   o1.a=sh;}
  return;}
 vec3 p=ro+rd*t; float wS=0.,wC=0.,wH=0.,bd=1e3; int bs=0;
 for(int k=0;k<nA;k++){int i=act[k];float e=prim(i,p);int m=int(LR[i].w);if(e<bd){bd=e;bs=i;}m=m&7;bool hd=LR[i].z>5.5&&LR[i].z<7.5;float w=exp(-e*(m==2||hd?700.:200.));
  if(m==2)wH+=w;else if(m==0&&hd){vec3 q=p-hP;float x=dot(q,hL),y=dot(q,hU),z=dot(q,hF);vec2 ov=vec2(x/(.060*uTemple),(y+.016-.12*abs(x-.012))/.074)/uWear.z;
    float fc=step(length(ov),1.02)*step(.012,z)*step(y,uFringe.x+uFringe.y*x);fc=max(fc,step(y-.35*min(z,0.)-uFringe.w*smoothstep(-.025,.03,z),-.037));fc=max(fc,step(6.5,LR[i].z)*step(y,uFringe.z));fc*=1.-uWear.w*step(y+.10*abs(x),-.034)*step(-.030,z)*step(LR[i].z,6.5)*(1.-step(length(vec2(x/.022,(y+.053)/.0065)),1.));wH+=w*(1.-fc);wS+=w*fc;}
  else if(m==1){vec3 q=p-cP;float qx=dot(q,cL),qy=dot(q,cU),qz=dot(q,cF);
    float line=qz<-.01?-.175+.10*smoothstep(.02,.10,abs(qx))+.35*max(abs(qx)-.09,0.):-.055+.55*max(abs(qx)-.055,0.);
    if(uWear.x>.02)line=uDress.w<0.?.12+.1*uFold+uDress.w*smoothstep(-.01,.04,qz)*max(0.,1.-pow(qx/.092,2.))*(1.-uFold*smoothstep(.03,.06,qy)):.12+.1*uFold-uDress.w*smoothstep(.0,.04,qz)*max(0.,1.-abs(qx)/.075)*(1.-uFold*smoothstep(.03,.06,qy));
    if(uWear.x<=.02)line=min(line,-.03-3.*max(abs(qx)-.10,0.));
    float op=qz>.0?uOpen.y*max(0.,1.-abs(qx)/uOpen.x)*(1.-uFold*smoothstep(.03,.06,qy)):0.; float c=step(qy,line);if(uWear.x<=.02)c=max(c,step(abs(abs(qx)-.082+(qz<0.?.18*(qy+.02):0.)),.0095)*step(qy,.2));c=max(c,step(13.5,LR[i].z)*(uCoat.w>.5&&op>=.19?0.:1.)); if(uCoat.w>.5&&(LR[i].z>13.5?op<.19:qy<uCoat.x+.1*uFold-op)){c=1.;wG.y+=w;} else wG.x+=w*c*uDress.x*step(uDress.y,dot(p-pP,cross(pF,pL))); wC+=w*c;wS+=w*(1.-c);}
  else{int g=int(SR[i].w),k=i-GR[g].x; float c=0.; if(g==0&&uWear.x>.8&&uDress.w>=0.){c=step(dot(p-cP,uNape.xyz)+uNape.w,.082);wG.x+=w*c*uDress.x;} // a plain round neck
   if(g==0&&(uDress.w>0.&&uWear.x<=.8||uDress.w<0.)){c=step(dot(p-cP,uNape.xyz)+uNape.w,.078)*step(dot(p-cP,cF),.004);wG.x+=w*c*uDress.x;} // a V or scoop in front: the cloth still goes round the back of the neck
   if(LR[i].z<9.5||LR[i].z>11.5){ // cloth to the length it is worn
    if(g==2||g==4){int u=GR[g].x+(k<5?1:5);c=step((dot(p-A[u].xyz,B[u].xyz)*B[u].w+(k<5?0.:1.))*.5,uWear.x-.001)*step(.01,uWear.x);wG.x+=w*c*uDress.x; float t=(dot(p-A[u].xyz,B[u].xyz)*B[u].w+(k<5?0.:1.))*.5; if(uCoat.w>.5&&t>=uCoat.y-(uCoat.y<.01?1.:0.)&&t<uCoat.z){wG.x-=w*c*uDress.x;c=1.;wG.y+=w;}}
    else if(g>5&&k<10){int u=GR[g].x+(k<3?0:3);c=step((dot(p-A[u].xyz,B[u].xyz)*B[u].w+(k<3?0.:1.))*.5,uWear.y);if(uDress.y<0.&&k<3&&uCoat.w<.5)wG.x+=w*c*uDress.x*step(dot(p-A[u].xyz,B[u].xyz)*B[u].w,-uDress.y*2.2);}} // a tunic's hem lies on the thigh and goes with it: seated, it is still a hand's breadth from the hip
   if(g>5&&uDress.z>.5&&k>2){int u=GR[g].x+3;if(LR[i].z>9.5&&LR[i].z<11.5||k>11||dot(p-A[u].xyz,B[u].xyz)*B[u].w>.93){c=1.;wG.z+=w;}}
   wC+=w*c;wS+=w*(1.-c);}}
 float ws=wS+wC+wH+1e-6;wS/=ws;wC/=ws;wH/=ws;
 int gr=int(SR[bs].w); nE=gr==1?.010:gr==3||gr==5?.005:.016; vec3 n=normal(p);  // seen as planes, not as skin
 float ndl=dot(n,uKey),sh=1.;
 if(ndl>-.05){nA=0;vec2 l=vec2(dot(p,uKX),dot(p,uKY));float lz=dot(p,uKey);
  for(int g=0;g<NG;g++){vec2 q=abs(l-uGL[g].xy);if(q.x<uGL[g].z&&q.y<uGL[g].w)for(int i=GR[g].x;i<GR[g].y;i++)if(nA<MA&&dot(A[i].xyz+B[i].xyz*.5,uKey)+length(B[i].xyz)*.5+.1>lz&&seg2(l,L[i])<max(LR[i].x,LR[i].y)+.03)act[nA++]=i;}
  float st=.03;for(int k=0;k<16;k++){float e=map(p+n*.008+uKey*st);sh=min(sh,.5+.5*e/.014);if(sh<.02||st>1.1)break;st+=clamp(e,.014,.12);}}
 float tone=clamp(max(0.,ndl*.92+.08)*clamp(sh,0.,1.)*.92+.05+.05*max(n.z,0.),0.,1.);
 int mt=wC>.5?1:wH>.5?2:0; if(gr>5&&LR[bs].z>9.5&&LR[bs].z<11.5)gr+=2; // feet are a part of their own
 o=vec4(tone,float(gr+16*mt)/255.,clamp((t-uZ)/2.2+.5,0.,.98),1.); o1=vec4(wS,wC,wH,0.); o2=vec4(wG/ws,clamp(p.y*.5,0.,1.)); if(mt==1&&max(wG.x,max(wG.y,wG.z))/ws>wC*.5){mt=wG.y>wG.x&&wG.y>wG.z?4:wG.z>wG.x?5:3;o.g=float(gr+16*mt)/255.;} gl_FragDepth=clamp((t-uZ)/2.2+.5,0.,.999);
}`,

clothV: String.raw`layout(location=0) in vec3 a0; layout(location=1) in vec3 a1; uniform vec4 uCam,uView; uniform float uZ; out vec3 nn,wp; out float dz;
void main(){vec3 d=a0-uCam.xyz;float z=-d.z;nn=a1;wp=a0;dz=(z-uZ)/2.2+.5;gl_Position=vec4(d.x/(uCam.w*uView.x),(d.y-uView.y*z)/uCam.w,0.,z);}`,

clothF: String.raw`in vec3 nn,wp; in float dz; layout(location=0) out vec4 o; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2; uniform vec4 uCam; uniform vec3 uKey;
void main(){vec3 n=normalize(nn);bool in_=dot(n,uCam.xyz-wp)<0.;float l=max(0.,dot(n,uKey));float tone=in_?.06:clamp(l*.80+.14,0.,1.);o=vec4(tone,64./255.,clamp(dz,0.,.98),1.);o1=vec4(0,1,0,0);o2=vec4(0,1,0,clamp(wp.y*.5,0.,1.));gl_FragDepth=clamp(dz-.007,0.,.998);}`,

paper: String.raw`uniform float uUnit; // pixels per 1/900 of the page height
float paper(vec2 px){vec2 p=px/uUnit;return clamp(vn(p*.42)*.34+vn(p*.95+9.)*.36+vn(p*vec2(.05,.6)+3.)*.15+vn(p*vec2(.6,.05)+5.)*.15,0.,1.);}
vec4 bsp(sampler2D t,vec2 u){vec2 z=vec2(textureSize(t,0)),p=u*z-.5,f=fract(p),i=p-f,f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,a=(i-.5+w1/g0)/z,b=(i+1.5+w3/g1)/z;
 return (texture(t,a)*g0.x+texture(t,vec2(b.x,a.y))*g1.x)*g0.y+(texture(t,vec2(a.x,b.y))*g0.x+texture(t,b)*g1.x)*g1.y;}
vec4 over(vec4 a,vec3 c,float k){return a*(1.-k)+vec4(c*k,k);}`,

block: String.raw`in vec2 uv; out vec4 o; uniform sampler2D uG,uM,uK,uSoft; uniform vec3 uGarm[12]; uniform vec4 uView; uniform float uLook,uSeed; uniform vec2 uAnchor; uniform vec2 uPart[10]; uniform vec3 uFlesh[3],uHair; uniform float uTone,uSmall,uGS,uGone[10]; uniform vec3 uPaper; uniform vec4 uWash; // uPart: absent, overworked ; uGS: how much finer the guide is than the 440 rows this was tuned on
void main(){vec2 a=vec2(uView.x,1.),q=(uv*2.-1.)*a,w=q-uAnchor,px=gl_FragCoord.xy; o=vec4(0);
 vec2 wob=vec2(vn(w*7.+uSeed*1.7),vn(w*7.+31.+uSeed*1.7))-.5, slow=vec2(vn(w*2.3+4.),vn(w*2.3+17.))-.5;
 float lk=uLook; ivec2 gz=textureSize(uG,0),g0=ivec2(uv*vec2(gz)); vec4 ga=texelFetch(uG,g0,0); for(int i=0;i<16&&ga.a<.5;i++){float t=float(i)*.785;ga=texelFetch(uG,clamp(g0+ivec2(vec2(cos(t),sin(t))*(i<8?2.:5.)*uGS),ivec2(0),gz-1),0);} int gc=int(ga.g*255.+.5)&15; // just outside the edge belongs to whoever is nearest
  float uMem=gc<10?uPart[gc].y:0.; vec2 slip=(wob*.010+slow*.022)*(1.+uMem*2.)*(lk>1.5?1.5:1.)+vec2(.0035,-.0025); slip*=uSmall;
 vec2 u=uv+slip/a*.5; vec4 g=bsp(uG,u); if(g.a<.02&&dot(texture(uSoft,u).rgb,vec3(1))<.02)return; vec4 m=bsp(uM,u); float cov=g.a,tone=g.r/max(cov,.25),gr=paper(px);
 float ba=.98+.55*sin(floor(w.y*2.6+w.x*.8+slow.x*1.2)*2.4); vec2 bd=vec2(cos(ba),sin(ba)),bw=vec2(dot(w,vec2(-bd.y,bd.x)),dot(w,bd)); bw.x+=(vn(bw*3.)-.5)*.05; // the brush: a few directions, each held for a passage
 float br=vn(vec2(bw.x*170.,bw.y*7.)+floor(uSeed/2.)*3.7)*.55+vn(vec2(bw.x*64.,bw.y*4.)+3.)*.45;
 float n=(vn(w*9.+uSeed*.6)-.5)*.12+(br-.5)*.34;
 // which part is this, asked a little along the brush: where the painting stops, it stops in strokes
 vec2 au=uv+(bd*(br-.5)*.055+wob*.012)/a*.5; vec4 pg=texelFetch(uG,clamp(ivec2(au*vec2(gz)),ivec2(0),gz-1),0); int pi=pg.a>.5?int(pg.g*255.+.5)&15:gc; vec2 pt=pi<10?uPart[pi]:vec2(0);
 float un=1.-smoothstep(.5,.56,vn(w*2.6+floor(uSeed/3.)*5.1)*.6+br*.4+.75-uMem*.78); un=step(.5,un)*step(.25,uMem);
 float all=(1.-un)*(1.-smoothstep(-.02,.02,pt.x*1.1-.04-(vn(w*vec2(6.,9.)+3.)*.55+br*.45)));
 float edge=smoothstep(.42,.58,cov+(br-.5)*.35+(gr-.5)*.25); float sk=step(max(m.g,m.b),m.r),cl=step(m.r,m.g)*step(m.b,m.g),hr=1.-max(sk,cl); vec4 kk=bsp(uK,u); int ki=0; {float b=m.g-kk.x-kk.y-kk.z;if(kk.x>b){ki=3;b=kk.x;}if(kk.y>b){ki=6;b=kk.y;}if(kk.z>b)ki=9;} vec3 uCloth[3]=vec3[3](uGarm[ki],uGarm[ki+1],uGarm[ki+2]); // which garment
 float gone=pi<10?uGone[pi]:0.; gone=smoothstep(-.02,.02,gone*1.1-.04-(vn(w*vec2(6.,9.)+3.)*.55+br*.45));
 vec3 fl=sk>.5?mix(uFlesh[2],uFlesh[1],.6):cl>.5?uCloth[1]:uHair; // before the paint: the same outline with one tone laid in
 if(uTone>.5&&dot(uWash,vec4(1.))>0.){ // laid in as a wash and not flat: darker away from the light and towards the floor, uneven the way water leaves it, the paper's grain in it
  float wb=vn(w*vec2(1.25,.62)+3.)*.62+vn(w*vec2(2.9,1.3)+9.)*.38,wsd=1.-smoothstep(.14,.58,tone+(wb-.5)*.30),wlo=1.-smoothstep(.02,.30,kk.a/max(cov,.25)*2.+(wb-.5)*.08),
   wrm=1.-smoothstep(.50,.92,dot(texture(uSoft,u).rgb,vec3(1.))+(wb-.5)*.3),lm=dot(fl,vec3(.30,.59,.11)),pale=smoothstep(.50,.85,lm);
  vec3 dkc=sk>.5?mix(uFlesh[1],uFlesh[0],.55):mix(cl>.5?uCloth[0]:uHair*vec3(.60,.61,.66),fl*vec3(.83,.85,.90),pale);
  fl=mix(fl,dkc,min(1.,(uWash.x*wsd*(sk>.5?(gc==1?.42:.6):1.)*(1.-.35*pale)+uWash.z*wlo+uWash.w*wrm)*2.1));
  fl*=1.+uWash.y*(1.+.7*(1.-lm))*mix(.4,1.,wsd)*((wb-.5)*2.+(gr-.5)*.16);}
 o=over(o,fl,edge*uTone*(1.-gone));
 if(lk<.5){ // three flat tones of flesh, two of cloth, one of hair
  float fh=gc==1?1.:0.,li=smoothstep(.0,.03,tone-.52+.13*fh+n),dk=smoothstep(.0,.03,.24-.14*fh-tone+n*(1.-.5*fh)); dk=max(dk,uMem*smoothstep(.42,.60,br*.5+vn(w*8.)*.5)*.8);
  o=over(o,uFlesh[1],edge*all*(1.-cl)*(1.-hr)); o=over(o,mix(uFlesh[0],uFlesh[1],.4*fh),edge*sk*dk*smoothstep(.12,.30,gr+br*.4)*all);
  o=over(o,mix(uFlesh[2],uFlesh[1],.3*fh),edge*sk*li*(1.-dk)*smoothstep(.40,.60,br*.75+gr*.62)*.97*all);
  float ce=edge*cl; o=over(o,mix(uCloth[1],uCloth[0],dk),ce*smoothstep(.20,.38,br*.7+gr*.55)*.97*all); o=over(o,uCloth[2],ce*smoothstep(.0,.05,tone-.60+n)*smoothstep(.38,.6,br)*.85*all);
  o=over(o,uHair,edge*hr*smoothstep(.20,.46,br*.6+gr*.5)*.96*all);
 }else if(lk<1.5){ // a thin ground under the oil
  vec3 c=sk>.5?uFlesh[tone+n<.26?0:tone+n<.54?1:2]:cl>.5?uCloth[0]:uHair*.7; o=over(o,c,edge*smoothstep(.10,.3,br)*.97*all);
 }else{ // one red, much water
  float head=step(.5,1.-abs(mod(floor(texture(uG,u).g*255.+.5),16.)-1.)); float soft=dot(texture(uSoft,uv+slip/a*.4).rgb,vec3(1)),gran=vn(px/uUnit*.9)*.5+vn(px/uUnit*.33)*.5,bloom=vn(w*5.+uSeed*.25)*.6+vn(w*11.+9.)*.4;
  float e=smoothstep(.45,.53,cov+(bloom-.5)*.22+(vn(w*40.)-.5)*.22+(gr-.5)*.10),rim=e*(1.-smoothstep(.50,.80,soft+(bloom-.5)*.2)); // pigment gathers where the wash stops
  float ed2=.37-tone+(bloom-.5)*mix(.34,.10,head)+(vn(w*34.+5.)-.5)*.05,second=smoothstep(.0,.012,ed2),pool=exp(-pow((ed2-.012)/.016,2.)),dark=max(cl,hr),keepw=1.-.8*smoothstep(.16,.42,min(m.r,m.g)/max(cov,.2)); // a sliver of dry paper keeps two wet reds apart
  float den=.26+.24*bloom+.10*(1.-tone); den=max(den*(1.-.75*smoothstep(.0,.014,tone-.62+(bloom-.5)*mix(.42,.12,head))*(1.-dark)),.05); den+=second*.22+pool*.16*(1.-dark); den=mix(den,.62+.40*bloom+.10*second,cl); den=mix(den,.93,hr*.9); den+=rim*.24; den*=.90+.20*gran;
  vec3 c=mix(vec3(.80,.13,.13),vec3(.60,.03,.08),clamp(den*1.1-.2,0.,1.)); c=mix(c,vec3(.27,.02,.07),hr*.8);
  o=over(o,c,clamp(den,0.,.97)*e*keepw*all*mix(1.,.55+.6*smoothstep(.25,.5,gr+br*.35),.45));
 }}`,

cast: String.raw`in vec2 uv; out vec4 o; uniform sampler2D uM; uniform vec4 uView; uniform float uLook,uSeed,uIn; uniform vec3 uShade; uniform vec2 uAnchor;
void main(){vec2 a=vec2(uView.x,1.),q=(uv*2.-1.)*a,w=q-uAnchor; float gr=paper(gl_FragCoord.xy);
 vec2 wob=vec2(vn(w*5.+uSeed*.7),vn(w*9.+31.+uSeed*.7))-.5; vec2 u=uv+(wob*vec2(.03,.012)+vec2(.006,-.004))/a*.5; float s=bsp(uM,u).a;
 float br=vn(vec2(w.x*5.+w.y*12.,w.y*120.-w.x*14.)+floor(uSeed/2.))*.7+vn(vec2(w.x*9.,w.y*230.))*.3, e=smoothstep(.44,.56,s+(br-.5)*.36); if(e<.01){o=vec4(0);return;}
 e*=uIn; o=vec4(0);
 o=over(o,uShade,e*(uLook>1.5?.42:.88));}`,

markV: String.raw`layout(location=0) in vec4 a0; layout(location=1) in vec4 a1; layout(location=2) in vec4 a2; uniform vec4 uView; const int NF=__NF__; uniform vec4 FA[NF],FV[NF]; uniform vec2 FR[NF]; uniform float uCarry;
out vec2 st; out vec4 col; flat out vec2 ks; out vec2 pl;
void main(){st=a0.zw;col=a1;ks=a2.xy;pl=a2.zw;vec2 p=a0.xy; if(uCarry>.5){vec2 v=vec2(0);float w=1e-6;for(int i=0;i<NF;i++){vec2 b=FA[i].zw-FA[i].xy,a=p-FA[i].xy;float h=clamp(dot(a,b)/max(dot(b,b),1e-7),0.,1.),d=max(length(a-b*h)-FR[i].x,0.),k=1./(d*d*900.+.02);k*=k;w+=k;v+=k*mix(FV[i].xy,FV[i].zw,h);}p+=v/w;}
 gl_Position=vec4(p/vec2(uView.x,1.),0,1);}`,

markF: String.raw`uniform float uFade,uDim; in vec2 st; in vec4 col; flat in vec2 ks; in vec2 pl; out vec4 o; // st: length along, side -1..1 ; ks: kind, seed ; pl: pressure, 0..1 along
void main(){float gr=paper(gl_FragCoord.xy),a,t=st.y; vec3 c=col.rgb;
 if(ks.x<.5){ // charcoal: catches the tooth of the paper, breaks up when light
  float r=(vn(vec2(st.x*120.,ks.y))-.5)*.5; float e=1.-smoothstep(.45,1.,abs(t+r*.5)); a=smoothstep(.0,.30,pl.x*1.15*e+(gr-.5)*1.15-.18);}
 else if(ks.x<1.5){ // brush: bristles, loaded at the start and dry at the end
  float b=vn(vec2(t*6.+ks.y*7.,st.x*7.+ks.y))*.5+vn(vec2(t*15.+ks.y*3.,st.x*11.))*.5,dry=mix(-.05,.52,pl.y*pl.y)+(1.-pl.x)*.35;
  a=smoothstep(dry,dry+.12,b+.08*(gr-.5))*(1.-smoothstep(.80,1.,abs(t)+(b-.5)*.35))*smoothstep(0.,.05,pl.y+(b-.5)*.10)*(1.-smoothstep(.9,1.,pl.y+(b-.5)*.24)); c*=1.+(b-.5)*.24;}
 else if(ks.x<2.5){ // wet line: runs and pools
  float w=vn(vec2(st.x*26.,ks.y));a=(1.-smoothstep(.62+.3*w,.80+.3*w,abs(t)))*(.70+.30*smoothstep(.2,.9,abs(t)))*mix(.55,1.,pl.x);}
 else if(ks.x>3.5){float b=vn(vec2(st.x*40.,ks.y))*.5+gr*.5;a=1.-smoothstep(.86,.98,abs(t)+(b-.5)*.16);} // a flat tone
 else{ // the rag, or the eraser
  float b=vn(vec2(t*5.+ks.y*7.,st.x*5.))*.6+gr*.4;a=smoothstep(.22,.55,b+(pl.x-.5)*.6)*(1.-smoothstep(.55,1.,abs(t)+(b-.5)*.4));}
 a*=col.a;if(a<.004)discard;o=vec4(c*uDim*a,a)*uFade;}`,

wipe: String.raw`in vec2 uv; out vec4 o; uniform sampler2D uT0; uniform vec4 uView,uWipe,uWipeB; // centre, direction ; half-length, half-width, level, seed
void main(){vec2 a=vec2(uView.x,1.),q=(uv*2.-1.)*a,d=q-uWipe.xy,n=vec2(-uWipe.w,uWipe.z); float x=dot(d,uWipe.zw),y=dot(d,n)/uWipeB.y; y+=.55*x*x/(uWipeB.x*uWipeB.x)-.12+(vn(q*7.+uWipeB.w)-.5)*.35; // an arm swings, it does not rule
 vec4 s=texture(uT0,uv);
 float c=vn(vec2(y*7.+uWipeB.w,x*3.))*.5+vn(vec2(y*26.+uWipeB.w*3.,x*7.))*.5; // the threads of one cloth
 float in_=step(abs(y)+(c-.5)*.25,.92)*step(-uWipeB.x*.30,x+(c-.5)*uWipeB.x*.5)*step(x,uWipeB.x*(.55+c)); if(in_<.5){o=s;return;}
 float far=max(x+uWipeB.x*.3,0.),pull=min(far*(.55+.40*c),uWipeB.x*1.2)*uWipeB.z; vec4 t=texture(uT0,uv-uWipe.zw*pull/a*.5);
 t*=step(far/uWipeB.x,c*c*1.5*uWipeB.z)*step(.42,c); o=step(1.-uWipeB.z,c*.8+.1)>.5?t:s;}`,

carry: String.raw`in vec2 uv; out vec4 o; const int NF=__NF__; uniform vec4 FA[NF],FV[NF],uView; uniform vec2 FR[NF];
void main(){vec2 p=(uv*2.-1.)*vec2(uView.x,1.),v=vec2(0);float w=1e-6,dm=1e3;
 for(int i=0;i<NF;i++){vec2 b=FA[i].zw-FA[i].xy,a=p-FA[i].xy;float h=clamp(dot(a,b)/max(dot(b,b),1e-7),0.,1.),d=max(length(a-b*h)-FR[i].x,0.);dm=min(dm,i>12&&i!=15?d*2.6:d);
  float k=1./(d*d*900.+.02);k*=k;w+=k;v+=k*mix(FV[i].xy,FV[i].zw,h);}
 o=vec4(v/w,dm,1);}`,

page: String.raw`in vec2 uv; out vec4 o; uniform sampler2D uGnd; uniform vec4 uView; uniform vec3 uField,uField2,uBoard; uniform float uSplit,uDim,uClear;
void main(){vec2 a=vec2(uView.x,1.),q=(uv*2.-1.)*a,px=gl_FragCoord.xy; float gr=paper(px); vec4 g=texture(uGnd,uv);
 if(uClear>.5){o=vec4(g.rgb*uDim,g.a);return;}
 vec3 f=q.x>uSplit+(vn(vec2(q.y*9.,2.))-.5)*.02?uField2:uField; // some sections own two colours, meeting at an edge
 float b=vn(vec2(q.x*2.+q.y*.6,q.y*24.))*.65+vn(vec2(q.x*5.,q.y*71.)+4.)*.35;                         // put on side to side with a wide brush
 float in1=min(a.x-abs(q.x),1.-abs(q.y))-.040+(vn(q*1.5+2.)-.5)*.016+(b-.5)*(a.x-abs(q.x)<1.-abs(q.y)?.050:.012);
 vec3 c=mix(uBoard*(.93+.12*gr),f*(1.+(b-.5)*.07),smoothstep(-.001,.003,in1)*smoothstep(.02,.10,b+gr*.35));
 c=c*(1.-g.a)+g.rgb; o=vec4(c*uDim,1);}`,

fig: String.raw`const int NF=__NF__; uniform vec4 FA[NF],FV[NF]; uniform float uLow,uNear;
float sg(vec2 p,vec2 a,vec2 b,out float h){vec2 d=b-a,q=p-a;h=clamp(dot(q,d)/max(dot(d,d),1e-7),0.,1.);return length(q-d*h);}
// shin and foot of one leg: how far p is from it now, and where that bit of paint was
float leg(vec2 p,int i,float k,out vec2 v){vec4 a=FA[i],b=FA[i+1],va=FV[i],vb=FV[i+1];float h,j;vec2 m=mix(a.xy,a.zw,.5),vm=mix(va.xy,va.zw,.5);float d=sg(p,m,a.zw,h),e=sg(p,b.xy,b.zw,j);float w=1./(d*d+1e-5*k),x=1./(e*e+1e-5*k);w*=w;x*=x;v=(w*mix(vm,va.zw,h)+x*mix(vb.xy,vb.zw,j))/(w+x);return min(d,e);}
float was(vec2 p,int i){vec4 a=FA[i]-FV[i],b=FA[i+1]-FV[i+1];float h;return min(sg(p,mix(a.xy,a.zw,.5),a.zw,h),sg(p,b.xy,b.zw,h));}
in vec2 uv; out vec4 o; uniform sampler2D uFig,uGnd,uDisp; uniform vec4 uView; uniform vec2 uShift; uniform float uGhost,uAlpha,uDim;
void main(){vec2 a=vec2(uView.x,1.); vec4 d=texture(uDisp,uv),g=texture(uGnd,uv-uShift),f=texture(uFig,uv-d.xy/a*.5); if(uGhost>0.)f*=step(d.z+(vn(uv*vec2(60.,40.)*a)-.5)*.012,uGhost); // stray paint far from any bone, cut and not faded
 if(uLow>0.){vec2 p=(uv*2.-1.)*a,vl,vr;float top=min((FA[13].y+FA[13].w)*.5,(FA[16].y+FA[16].w)*.5),l=leg(p,13,uLow,vl),r=leg(p,16,uLow,vr),R=.11*uLow,W=.078*uLow; // feet that cross: each leg brings its own paint
  if(p.y<top){vec2 sl=p-vl,sr=p-vr;float ll=was(sl,13),lr=was(sl,16),rr=was(sr,16),rl=was(sr,13);
   vec4 L=l<W&&(ll<=lr||ll<.052*uLow)?texture(uFig,uv-vl/a*.5):vec4(0),Q=r<W&&(rr<=rl||rr<.052*uLow)?texture(uFig,uv-vr/a*.5):vec4(0);vec4 n=uNear>0.?L:Q,k=uNear>0.?Q:L;vec4 legs=n+k*(1.-n.a);
   vec2 so=p-d.xy;float ow=min(was(so,13),was(so,16));f=ow<R||legs.a>.5?legs:f;}}
 o=g*(1.-f.a)+f; o=vec4(o.rgb*uDim,o.a)*uAlpha;}`,

blur: String.raw`in vec2 uv; out vec4 o; uniform sampler2D uT0; uniform vec2 uD;
void main(){vec4 s=vec4(0);float w=0.;for(int i=-4;i<=4;i++){float k=exp(-float(i*i)*.14);s+=k*texture(uT0,uv+uD*float(i));w+=k;}o=s/w;}`
};

// ---------- which way things face ----------
// Two points say where a bone goes but not how it is rolled about itself. Each limb takes its roll from the best
// evidence in the data (bend plane, foot, palm, ears), weighted by how well defined that evidence is, then solved
// as one smooth path over the whole segment: no lag, no flips, and weak frames borrow from their neighbours.
let V2=false; // whether the pose being read has knuckles and ears
const chestF=g=>{const ch=g('chest'),U=nrm(sub(ch,g('spine'))),L=off(sub(g('lShoulder'),g('rShoulder')),U);return{U,L,F:cross(L,U)};};
const handAxis=(g,S)=>{const w=g(S+'Wrist'),f=nrm(sub(w,g(S+'Elbow'))),d=sub(g(S+'Hand'),w);return len(d)>.02?nrm(add(nrm(d),f,.25)):f;};
const lowHand=(g,S)=>sstep(.10,.045,g(S+'Hand')[1])*sstep(.20,.12,g(S+'Wrist')[1]);
const down=[0,-1,0],flat3=(v,ax)=>add(v,ax,-dot(v,ax));
const evidence=[
 ...[['l',1],['r',-1]].map(([S,sg])=>g=>{ // palm: which way the inside of the hand faces
  const a=g(S+'Shoulder'),e=g(S+'Elbow'),w=g(S+'Wrist'),f=nrm(sub(w,e)),ax=handAxis(g,S),C=chestF(g),bl=len(cross(nrm(sub(e,a)),f)),low=lowHand(g,S);
  let n=add(mul(off(sub(add(a,w),mul(e,2)),f),clamp(bl*1.4-.15,0,1)),off(add(mul(C.L,-sg),C.F,.35),f),.05+.5*(1-clamp(bl*1.3,0,1)));
  if(V2){const i=sub(g(S+'Index'),w),p=sub(g(S+'Pinky'),w),c=mul(cross(nrm(p),nrm(i)),sg*2.2),q=clamp(len(c),0,1)*(g.trust?g.trust[sg>0?0:1]:1);n=add(mul(nrm(c),q),n,.12*(1-q)+.02);}
  return{ax,n:flat3(add(n,down,low*(V2?.35:1.3)),ax)};}),
 ...[['l',1],['r',-1]].map(([S])=>g=>{ // elbow: which way its point sticks out
  const a=g(S+'Shoulder'),e=g(S+'Elbow'),w=g(S+'Wrist'),ax=nrm(sub(e,a)),C=chestF(g),bl=len(cross(ax,nrm(sub(w,e))));
  return{ax,n:flat3(add(mul(nrm(sub(mul(e,2),add(a,w))),sstep(.10,.5,bl)),add(mul(C.F,-1),C.U,-.6),.16),ax)};}),
 ...['l','r'].flatMap(S=>[0,1].map(low=>g=>{ // thigh and shin: which way the kneecap and the ridge of the shin face
  const a=g(S+'Hip'),k=g(S+'Knee'),n=g(S+'Ankle'),u=nrm(sub(k,a)),c=nrm(sub(n,k)),fd=nrm(sub(g(S+'Toe'),g(S+'Heel'))),pel=g('pelvis'),pU=nrm(sub(g('spine'),pel)),pF=cross(off(sub(g('lHip'),g('rHip')),pU),pU);
  const bl=sstep(.12,.6,len(cross(u,c))),bend=nrm(sub(mul(k,2),add(a,n))),ax=low?c:u;
  return{ax,n:add(add(mul(flat3(bend,ax),bl*(low?.55:1)),flat3(fd,ax),low?.9:.25*(1-bl)),flat3(pF,ax),.38)};})),
 g=>{const h=g('head'),ax=nrm(sub(g('nose'),h)),v=add(nrm(sub(h,g('neck'))),nrm(sub(g('chest'),g('spine'))),.4); // crown of the head
  let n=flat3(v,ax);if(V2){const e=sub(g('lEar'),g('rEar'));n=add(mul(cross(ax,nrm(e)),1.2),n,.15);}return{ax,n:flat3(n,ax)};},
 ...[0,1].map(top=>g=>{const p=g('pelvis'),s=g('spine'),h=g('chest'),a=nrm(sub(s,p)),b=nrm(sub(h,s)),H=cross(nrm(sub(g('lHip'),g('rHip'))),a),C=cross(nrm(sub(g('lShoulder'),g('rShoulder'))),b),ax=top?b:a;return{ax,n:flat3(top?add(C,H,.3):add(H,C,.3),ax)};}),
 ...[0,1].map(i=>g=>{const S=i?'r':'l',ax=nrm(sub(g(S+'Wrist'),g(S+'Elbow')));return{ax,n:flat3(evidence[i](g).n,ax)};}), // forearm follows the palm, except where the wrist is folded square
 ...['l','r'].map(S=>g=>{const h=g(S+'Heel'),t=g(S+'Toe'),k=g(S+'Knee'),n=g(S+'Ankle'),ax=nrm(sub(t,h)),c=nrm(sub(k,n)),b=sub(mul(k,2),add(g(S+'Hip'),n)); // instep
  return{ax,n:flat3(add(add(mul(flat3(sub(n,mix3(h,t,.25)),ax),14),c,.25),b,.6),ax)};})]; // front of the pelvis, front of the chest
const NT=evidence.length,PALM=0,ELBOW=2,LEG=4,CROWN=8,FRONT=9,FORE=11,STEP=13;

// ---------- a filmed clip ----------
// Reads motion.json (24 or 32 joints), takes the camera jitter out, works out which way every limb faces over each
// whole take, and gives back poses. It knows nothing about pictures or about clocks.
const COS=Float32Array.from({length:72},(_,q)=>Math.cos(q*Math.PI/36)),SIN=Float32Array.from({length:72},(_,q)=>Math.sin(q*Math.PI/36));
const FN=9,REST=[.20,.29,.35,.33],OMEGA=[17,15,13.2,11.6,13,14,14,12,14]; // curl x4, sideways drift, weight on the floor, thumb, spread, pointing
export function prepareClip(M){const FPS=M.fps,N=M.frameCount,NJ=M.joints.length;V2=NJ>=32;const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
const P=new Float32Array(N*NJ*3),conf=new Float32Array(N),trust=new Float32Array(N*2).fill(1);
{const dv=new DataView(bytes(M.data).buffer);for(let i=0;i<P.length;i++)P[i]=dv.getInt16(i*2,true)/1000;const c=bytes(M.confidence);for(let i=0;i<N;i++)conf[i]=c[i]/255;}
const segs=M.segments,cuts=segs.slice(1).map(s=>s.start/FPS),DUR=(N-1)/FPS,segOf=f=>{let k=0;while(k<segs.length-1&&f>=segs[k].end)k++;return segs[k];};
if(M.handConfidence){const h=bytes(M.handConfidence);for(const s of segs)for(let k=0;k<2;k++){const e=gauss(Float32Array.from({length:s.end-s.start},(_,i)=>.12+.88*sstep(40,100,h[(s.start+i)*2+k])),2.5);for(let i=0;i<e.length;i++)trust[(s.start+i)*2+k]=e[i];}}
// the whole body jerking at once is the tracker finding its feet, not the dancer
for(const s of segs){const n=s.end-s.start;for(let c=0;c<3;c++){const v=Float32Array.from({length:n},(_,i)=>P[(s.start+i)*NJ*3+c]),e=gauss(v,c===1?1.2:2);for(let i=0;i<n;i++)for(let j=0;j<NJ;j++)P[((s.start+i)*NJ+j)*3+c]+=e[i]-v[i];}
 for(let j=0;j<NJ*3;j++){const e=gauss(Float32Array.from({length:n},(_,i)=>P[(s.start+i)*NJ*3+j]),.8);for(let i=0;i<n;i++)P[(s.start+i)*NJ*3+j]=e[i];}}
// tracking jitter is small and fast, dancing is large: blend toward the smoothed path only where the two nearly agree
for(const s of segs)for(let j=0;j<NJ;j++){const n=s.end-s.start,v=[0,1,2].map(c=>Float32Array.from({length:n},(_,i)=>P[((s.start+i)*NJ+j)*3+c])),e=v.map(a=>gauss(a,2.2));
 const w=gauss(Float32Array.from({length:n},(_,i)=>{const d=Math.hypot(e[0][i]-v[0][i],e[1][i]-v[1][i],e[2][i]-v[2][i])/.014;return 1/(1+d*d*d*d);}),1.5);
 for(let i=0;i<n;i++)for(let c=0;c<3;c++)P[((s.start+i)*NJ+j)*3+c]=lerp(v[c][i],e[c][i],w[i]*.9);}
// short bones carry the most angular noise: steady hands, gaze and feet about their parents
for(const[a,b,sig]of[['lWrist','lHand',2.5],['rWrist','rHand',2.5],['head','nose',2],['lAnkle','lHeel',1.2],['rAnkle','rHeel',1.2],['lAnkle','lToe',1.2],['rAnkle','rToe',1.2]])for(const s of segs){
  const n=s.end-s.start,d=[0,1,2].map(c=>{const v=new Float32Array(n);for(let i=0;i<n;i++){const o=(s.start+i)*NJ;v[i]=P[(o+J[b])*3+c]-P[(o+J[a])*3+c];}return v;}),e=d.map(v=>gauss(v,sig));
  for(let i=0;i<n;i++){const o=(s.start+i)*NJ,k=Math.hypot(d[0][i],d[1][i],d[2][i])/(Math.hypot(e[0][i],e[1][i],e[2][i])||1);for(let c=0;c<3;c++)P[(o+J[b])*3+c]=P[(o+J[a])*3+c]+e[c][i]*k;}}
// every bone keeps one length, whatever filtering and interpolation do to its ends
const CHAIN=[['chest','lShoulder'],['chest','rShoulder'],['pelvis','lHip'],['pelvis','rHip'],['neck','head'],['head','nose'],...['l','r'].flatMap(S=>[['Shoulder','Elbow'],['Elbow','Wrist'],['Wrist','Hand'],['Hip','Knee'],['Knee','Ankle']].map(b=>b.map(n=>S+n)))].map(([a,b])=>{
 const L=[];for(let f=0;f<N;f+=5){const i=(f*NJ+J[a])*3,k=(f*NJ+J[b])*3;L.push(Math.hypot(P[i]-P[k],P[i+1]-P[k+1],P[i+2]-P[k+2]));}return[J[a]*3,J[b]*3,L.sort((x,y)=>x-y)[L.length>>1]];});
// Catmull-Rom inside a segment, never across a cut
function pose(t,out,seg){const f=clamp(t*FPS,0,N-1); seg=seg||segOf(Math.floor(f+1e-6)); const lo=seg.start,hi=seg.end-1,ff=clamp(f,lo,hi),i=Math.min(Math.floor(ff),hi),u=ff-i;
  const I=[i-1,i,i+1,i+2].map(k=>clamp(k,lo,hi)*NJ*3),u2=u*u,u3=u2*u,w=[-.5*u3+u2-.5*u,1.5*u3-2.5*u2+1,-1.5*u3+2*u2+.5*u,.5*u3-.5*u2];
  for(let k=0;k<NJ*3;k++)out[k]=w[0]*P[I[0]+k]+w[1]*P[I[1]+k]+w[2]*P[I[2]+k]+w[3]*P[I[3]+k];
  for(const[p,c,L]of CHAIN){const x=out[c]-out[p],y=out[c+1]-out[p+1],z=out[c+2]-out[p+2],k=L/(Math.hypot(x,y,z)||1),dx=x*(k-1),dy=y*(k-1),dz=z*(k-1);out[c]+=dx;out[c+1]+=dy;out[c+2]+=dz;}return seg;}

const TW=new Float32Array(N*NT*3);
const frameAt=f=>n=>{const i=(f*NJ+J[n])*3;return[P[i],P[i+1],P[i+2]];};
for(const sg of segs){const n=sg.end-sg.start,fr=Array.from({length:n},(_,i)=>{const g=frameAt(sg.start+i);g.trust=[trust[(sg.start+i)*2],trust[(sg.start+i)*2+1]];return evidence.map(e=>e(g));});
 for(let k=0;k<NT;k++){const re=new Float32Array(n),im=new Float32Array(n),E1=[],E2=[];let e1=null;
  for(let i=0;i<n;i++){const{ax,n:v}=fr[i][k];e1=e1?off(e1,ax):off(Math.abs(ax[0])<.8?[1,0,0]:[0,0,1],ax);const e2=cross(ax,e1);E1.push(e1);E2.push(e2);re[i]=dot(v,e1);im[i]=dot(v,e2);}
  // the steadiest roll that agrees with the evidence: best path over 72 angles, at most 20 degrees a frame. The trunk gets 40 and a light hand: she spins at up to 900 degrees a second, and a chest that falls a turn behind puts her arms on the wrong side of her
  const[SE,W,PEN,SA]=k===FRONT||k===FRONT+1?[1,8,.002,1]:[1.5,4,.03,2.6],a=gauss(re,SE),b=gauss(im,SE),Q=72,from=new Int8Array(n*Q); let cost=new Float32Array(Q),nx=new Float32Array(Q);
  for(let i=0;i<n;i++){for(let q=0;q<Q;q++){let best=1e9,arg=0;if(i)for(let d=-W;d<=W;d++){const v=cost[(q+d+Q)%Q]+PEN*d*d;if(v<best){best=v;arg=d;}}else best=0;from[i*Q+q]=arg;nx[q]=best-a[i]*COS[q]-b[i]*SIN[q];}[cost,nx]=[nx,cost];}
  let q=cost.indexOf(Math.min(...cost));const path=new Float32Array(n);for(let i=n-1,u=q;i>=0;i--){path[i]=u;const d=from[i*Q+q];q=(q+d+Q)%Q;u+=d;}
  const sm=gauss(path,SA);for(let i=0;i<n;i++){const t=sm[i]*2*Math.PI/Q,v=add(mul(E1[i],Math.cos(t)),E2[i],Math.sin(t));for(let c=0;c<3;c++)TW[((sg.start+i)*NT+k)*3+c]=v[c];}}}
// A relaxed hand, driven by the arm: longer on a reach, softer when the elbow gives, trailing behind the palm on
// springs that slow toward the little finger, flat when it carries weight.
const FT=new Float32Array(N*2*FN);
const fdata=M.fingers?bytes(M.fingers):null,pdata=M.point?bytes(M.point):null;
// tracked fingers come and go: hold the nearest known value and fade its weight in and out
const known=(d,w,k,sg)=>{const n=sg.end-sg.start,v=new Float32Array(n),ok=new Float32Array(n),near=new Float32Array(n).fill(1e6);if(!d)return[v,ok];for(const dir of[1,-1]){let q=0,a=1e6;for(let j=0;j<n;j++){const i=dir>0?j:n-1-j,x=d[(sg.start+i)*w+k];if(x<255){q=x/254;a=0;ok[i]=1;}else a++;if(a<near[i]){near[i]=a;v[i]=q;}}}return[gauss(v,1.6),gauss(ok,3.5)];};
for(const sg of segs)['l','r'].forEach((S,si)=>{const n=sg.end-sg.start,goal=[],[cv,cw]=known(fdata,4,si*2,sg),[sv,sw]=known(fdata,4,si*2+1,sg),[pv,pw]=known(pdata,2,si,sg);
 for(let i=0;i<n;i++){const f=sg.start+i,g=frameAt(f),g0=frameAt(Math.max(sg.start,f-1)),g1=frameAt(Math.min(sg.end-1,f+1)),tr=trust[f*2+si],sgn=si?-1:1,ax=handAxis(g,S),pn=[0,1,2].map(c=>TW[(f*NT+PALM+si)*3+c]),sd=mul(cross(ax,pn),-sgn);
  const tip=q=>add(q(S+'Wrist'),handAxis(q,S),.12),v=mul(sub(tip(g1),tip(g0)),FPS/2),rel=mul(sub(sub(tip(g1),g1('chest')),sub(tip(g0),g0('chest'))),FPS/2);
  const ext=sstep(.80,.985,len(sub(g(S+'Wrist'),g(S+'Shoulder')))/.51),out=sstep(.2,1.6,dot(rel,ax)),reach=clamp(ext*.65+out*.5,0,1),low=lowHand(g,S)*sstep(.1,.6,-pn[1]);
  const drag=clamp(dot(v,pn),-3,3)*.075,t=REST.map((r,k)=>(r*(1-reach*.72)+(1-ext)*.05-drag*(1+k*.12))*(1-low)+low*.02);
  let lat=clamp(dot(v,sd),-3,3)*-.035,thumb=.35-reach*.2-drag*.5;
  for(let k=0;k<4;k++)t[k]=lerp(t[k],cv[i]*.95+(t[k]-REST[k])*.3,cw[i]*tr*.92);thumb+=(cv[i]*.75-.30)*cw[i]*tr*(1-low);const spread=lerp(.38+low*.5,sv[i],sw[i]*tr*.7);
  goal.push([...t,lat,low,thumb,spread,pv[i]*pw[i]]);}
 const x=goal[0].slice(),v=x.map(()=>0),H=1/FPS/4;
 for(let i=0;i<n;i++){if(i)for(let q=1;q<=4;q++)for(let k=0;k<FN;k++){const t=lerp(goal[i-1][k],goal[i][k],q/4),w=OMEGA[k];v[k]+=((t-x[k])*w*w-2*.82*w*v[k])*H;x[k]+=v[k]*H;}
  for(let k=0;k<FN;k++)FT[((sg.start+i)*2+si)*FN+k]=x[k];}});

const slot=t=>{const f=clamp(t*FPS,0,N-1),s=segOf(Math.floor(f+1e-6)),a=Math.min(Math.floor(f+1e-6),s.end-1);return[a,Math.min(a+1,s.end-1),clamp(f-a,0,1)];};
return{duration:DUR,cuts,segments:segs.map(s=>[s.start/FPS,(s.end-1)/FPS]),version:M.version,
 // the pose at time t, exactly as the renderer wants it
 sample(t){const q=new Float32Array(NJ*3);pose(t,q);const[a,b,u]=slot(t),roll=new Float32Array(NT*3);for(let i=0;i<NT*3;i++)roll[i]=lerp(TW[a*NT*3+i],TW[b*NT*3+i],u);
  return{q,roll,fingers:[0,1].map(si=>Array.from({length:FN},(_,k)=>lerp(FT[(a*2+si)*FN+k],FT[(b*2+si)*FN+k],u)))};},
 // start a passage from somewhere: at(t0,{x,z,facing}) gives a sampler whose first pose stands there, turned that way (0 = to the audience, 90 = audience right)
 at(t0,{x,z,facing}={}){const p=this.sample(t0),q=p.q,f=[18,23].map(j=>[q[j*3],q[j*3+2]]),about=[(f[0][0]+f[1][0])/2,(f[0][1]+f[1][1])/2],r=p.roll,now=Math.atan2(r[FRONT*3],r[FRONT*3+2])*180/Math.PI,o={about,x:x==null?0:x-about[0],z:z==null?0:z-about[1],turn:facing==null?0:facing-now};return t=>stand(this.sample(t),o);},
 confidence:t=>{const f=clamp(t*FPS,0,N-1);return conf[Math.floor(f)];},
 // what a still camera has to hold between two times
 extent(from,to){let x0=9,x1=-9,top=0,near=-9;const a=Math.floor(clamp(from*FPS,0,N-1)),b=Math.ceil(clamp(to*FPS,0,N-1));for(let f=a;f<=b;f++)for(let j=0;j<24;j++){const i=(f*NJ+j)*3,k=6.4/(6.4-P[i+2]);x0=Math.min(x0,P[i]*k);x1=Math.max(x1,P[i]*k);top=Math.max(top,P[i+1]*k+(j===4?.12:.06));near=Math.max(near,P[i+2]);}return{x:(x0+x1)/2,half:(x1-x0)/2+.22,top,near};}};}
// a pose that did not come from a clip: roll and fingers are worked out as it goes, from this and the moment before
function live(p,S,t){const q=p.q||p.joints,v2=q.length>=96;V2=v2;const g=n=>{const i=J[n]*3;return[q[i],q[i+1],q[i+2]];},roll=new Float32Array(NT*3),was=S.roll;for(let i=0;i<NT;i++){const{ax,n}=evidence[i](g),l=len(n);let v=was?add(mul(off([was[i*3],was[i*3+1],was[i*3+2]],ax),1),n,.35):l>1e-4?n:off([0,0,1],ax);v=off(v,ax);roll.set(v,i*3);}S.roll=roll;
 const f=p.fingers||[0,1].map(()=>[...REST,0,0,.3,.35,0]);return{q,roll,fingers:f};}
export function restPose(x=0,z=0){const q=new Float32Array(72),s=(n,a,b,c)=>q.set([x+a,b,z+c],J[n]*3);s('pelvis',0,.93,0);s('spine',0,1.08,0);s('chest',0,1.30,0);s('neck',0,1.43,-.01);s('head',0,1.57,.01);s('nose',0,1.56,.12);
 for(const[S,k]of[['l',1],['r',-1]]){s(S+'Shoulder',k*.165,1.36,0);s(S+'Elbow',k*.22,1.10,-.01);s(S+'Wrist',k*.24,.86,.04);s(S+'Hand',k*.24,.77,.06);s(S+'Hip',k*.09,.90,0);s(S+'Knee',k*.10,.49,.015);s(S+'Ankle',k*.10,.09,-.02);s(S+'Heel',k*.10,.025,-.07);s(S+'Toe',k*.12,.02,.13);}return live({q},{},0);}
// turn, move and scale a pose about the floor
export function stand(p,{x=0,z=0,turn=0,scale=1,about}={}){const c=Math.cos(turn*Math.PI/180),s=Math.sin(turn*Math.PI/180),o=about??[0,0],q=new Float32Array(p.q.length),roll=p.roll&&new Float32Array(p.roll.length);for(let i=0;i<q.length;i+=3){const a=(p.q[i]-o[0])*scale,b=(p.q[i+2]-o[1])*scale;q[i]=a*c+b*s+o[0]+x;q[i+1]=p.q[i+1]*scale;q[i+2]=-a*s+b*c+o[1]+z;}if(roll)for(let i=0;i<roll.length;i+=3){roll[i]=p.roll[i]*c+p.roll[i+2]*s;roll[i+1]=p.roll[i+1];roll[i+2]=-p.roll[i]*s+p.roll[i+2]*c;}return{q,roll,fingers:p.fingers};}

// ---------- people, places ----------
// girth: torso, limbs ; wear: sleeve, trouser leg (share of the limb covered), hairline ; line: weight of the drawn line
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),pal=a=>a.map(hex);
// CAST is the one place that says who has what on. Colours are [dark, flat, light]; `flat` is the tone the walked figure and
// any other drawing of the same person should use. The words are in README.md.
export const CAST={
 berit:{hair:'#40312a',cut:'crop',beard:false,flesh:['#8a5740','#cf9f7c','#ecd0b2'],under:['#23262e','#3b4250','#5b6474'],shirt:['#59626d','#8a949d','#aeb5bb'],over:['#523239','#8a6166','#a98188'],garment:'coat',shoes:['#1d1816','#352c27','#54483f'],hem:.10,
  rehearsal:{under:['#ecebe4','#f3f1eb','#faf8f3'],shirt:['#efefea','#f6f5f1','#fdfcf9'],wear:[.86,.97]}}, // for dark boards: old long sleeves and long trousers, washed nearly white
 ambrose:{hair:'#e8e1d2',cut:'thick',beard:true,flesh:['#8a5540','#c48466','#e6bb9b'],under:['#25241f','#434036','#66614f'],shirt:['#9a8d74','#c9bb9c','#e0d5ba'],over:['#565848','#837e67','#a39e87'],garment:'apron',shoes:['#1d1816','#352c27','#54483f'],hem:.06},
 casimir:{hair:'#a6aaa9',cut:'sweep',beard:false,flesh:['#7b553f','#c19676','#e8ccb3'],under:['#35383e','#555a60','#7c8188'],shirt:['#828584','#b0b3b0','#d3d5d1'],over:['#171a21','#2b303a','#49505e'],garment:'coat',shoes:['#1c1917','#332d29','#524943'],hem:.08}};
export const OUTFITS={berit:{street:{coat:1,shoes:1},steps:{coat:0,shoes:1},dance:{coat:0,shoes:0},rehearsal:{coat:0,shoes:0,dress:'rehearsal'}},ambrose:{shop:{apron:1,shoes:1},dance:{apron:0,shoes:0}},casimir:{dance:{coat:0,shoes:0},street:{coat:1,shoes:1}}};
const dressed=k=>{const c=CAST[k];return{cloth:pal(c.under),flesh:pal(c.flesh),hair:hex(c.hair),shirt:pal(c.shirt??c.under),over:pal(c.over),shoe:pal(c.shoes),beard:c.beard,hem:c.hem};};
// the same person in another set of clothes: outfit.dress names an entry in CAST
const changed={},clothed=f=>{const w=typeof f.person==='object'?f.person:PEOPLE[f.person]??PEOPLE.berit,d=wearing(f).dress,c=d&&CAST[f.person]?.[d];return c?changed[f.person+d]??={...w,cloth:pal(c.under),shirt:pal(c.shirt??c.under),wear:[...c.wear,w.wear[2]],tunic:null,open:null}:w;};
const wearing=f=>{const w=typeof f.person==='object'?f.person:PEOPLE[f.person]??PEOPLE.berit,o=typeof f.outfit==='string'?OUTFITS[f.person]?.[f.outfit]:f.outfit;return{coat:0,apron:0,shoes:0,...(o??w.outfit)};};
// a face: the brow (three points on one side: across, up, forward, in metres from the middle of the skull) and its weight ; the iris and where it looks ;
// the mouth from her right to her left ; the line under the eye and the one between the brows (0: none) ; a moustache ; pale: brows the colour of the hair, not of the ink. fringe: see uFringe in the guide
const FACE={brow:[[.014,.027,.086],[.032,.034,.079],[.052,.024,.058]],browW:.6,pale:0,arch:1,lid:.62,iris:.0050,gaze:[0,0],mouth:[[-.020,-.050,.076],[-.003,-.0485,.082],[.020,-.050,.076]],under:0,frown:0,tache:0};
const FRINGE=[[[.052,.094,.034],[.020,.082,.072],[-.018,.062,.086],[-.042,.048,.076]],[[.054,.086,.028],[.026,.068,.076],[-.004,.058,.088],[-.028,.050,.084]],[[.058,.082,.018],[.074,.058,.024],[.078,.034,.010]]];
const SWEEP={
 dk:[
  [[.054,.044,.014],[.064,.038,-.024],[.056,.020,-.068],[.030,-.006,-.088]],
  [[-.054,.044,.014],[-.064,.038,-.024],[-.056,.020,-.068],[-.030,-.006,-.088]],
  [[.058,.024,.010],[.064,.014,-.026],[.052,-.006,-.064],[.020,-.022,-.076]],
  [[-.058,.024,.010],[-.064,.014,-.026],[-.052,-.006,-.064],[-.020,-.022,-.076]],
  [[.063,.026,.007],[.064,.005,.004],[.061,-.015,.000]],
  [[-.063,.026,.007],[-.064,.005,.004],[-.061,-.015,.000]],
  [[-.044,.014,-.082],[-.024,-.008,-.084],[-.006,-.024,-.074]],
  [[.044,.014,-.082],[.024,-.008,-.084],[.006,-.024,-.074]],
  [[-.034,.076,.048],[.002,.082,.044],[.034,.074,.026]],
  [[.024,.086,.030],[.032,.078,-.016],[.020,.058,-.068]]
 ],
 hi:[
  [[-.034,.090,.046],[-.004,.107,.020],[.014,.103,-.026],[.010,.084,-.070]],
  [[-.010,.096,.048],[.012,.105,.012],[.020,.091,-.038],[.012,.068,-.080]],
  [[-.044,.078,.038],[-.024,.098,.006],[-.014,.090,-.048],[-.012,.066,-.084]],
  [[.034,.078,.024],[.042,.076,-.018],[.034,.058,-.068]],
  [[-.046,.060,.024],[-.052,.064,-.016],[-.044,.044,-.066]]
 ],
 ln:[
  [[-.038,.082,.050],[-.012,.106,.026],[.012,.105,-.018],[.010,.084,-.068]],
  [[-.018,.080,.054],[.006,.104,.020],[.020,.095,-.030],[.014,.070,-.078]],
  [[-.032,.074,.052],[-.004,.092,.040],[.022,.086,.018]],
  [[-.048,.070,.042],[-.032,.096,.012],[-.020,.090,-.040],[-.018,.064,-.082]],
  [[.016,.082,.040],[.028,.090,.002],[.030,.072,-.048],[.020,.046,-.084]],
  [[.032,.074,.028],[.044,.074,-.014],[.038,.054,-.064],[.024,.024,-.088]],
  [[.046,.060,.020],[.056,.060,-.020],[.048,.040,-.066],[.028,.012,-.088]],
  [[-.046,.058,.024],[-.056,.060,-.018],[-.048,.040,-.066],[-.028,.012,-.088]],
  [[.056,.038,.012],[.064,.034,-.024],[.052,.012,-.068]],
  [[-.056,.038,.012],[-.064,.034,-.024],[-.052,.012,-.068]],
  [[.063,.026,.007],[.064,.005,.004],[.061,-.016,.000]],
  [[-.063,.026,.007],[-.064,.005,.004],[-.061,-.016,.000]],
  [[.061,.018,.002],[.062,.000,-.002],[.059,-.014,-.006]],
  [[-.061,.018,.002],[-.062,.000,-.002],[-.059,-.014,-.006]]
 ]
};
export const PEOPLE={
 berit:{girth:[1.04,1.03],belly:.0,bun:0,crop:1,wear:[.29,.74,1],tunic:[.17,-.10],open:[.095,.33],line:1,fringe:[.051,.16,.012,.036],temple:1.3,face:{brow:[[.013,.0235,.087],[.033,.0300,.079],[.051,.0235,.060]],browW:.56,arch:1.08,lid:.58,iris:.0047,gaze:[-.0012,-.0006],mouth:[[-.021,-.0498,.075],[-.002,-.0488,.0815],[.020,-.0490,.076],[.0235,-.0478,.073]],under:.42},...dressed('berit'),outfit:OUTFITS.berit.dance},
 ambrose:{girth:[1.40,1.22],belly:1,bun:0,crop:1,wear:[.54,.99,1.14],line:1.35,fringe:[1,0,1,.030],temple:1.4,face:{brow:[[.010,.0195,.088],[.029,.0225,.082],[.052,.0145,.058]],browW:1.08,pale:[.44,.36,.30],arch:.55,lid:.58,iris:.0042,gaze:[0,-.0010],under:.54,frown:.32,tache:1},...dressed('ambrose'),outfit:OUTFITS.ambrose.shop},
 casimir:{girth:[.94,.91],belly:0,bun:0,crop:0,sweep:1,flat:1,carriage:1,wear:[.34,.97,1.14],tunic:[-.088,-.03],open:[.088,.32],line:1,fringe:[1,0,1,.015],temple:1.13,face:{brow:[[.0075,.0152,.0895],[.0275,.0165,.0835],[.0505,.0102,.0615]],browW:1.85,pale:0,arch:.44,lid:.90,iris:.0046,gaze:[-.0012,-.0002],mouth:[[-.0195,-.0468,.0785],[-.002,-.0456,.0845],[.0155,-.0462,.0800],[.0215,-.0438,.0755]],under:.68,lines:.72},...dressed('casimir'),outfit:OUTFITS.casimir.dance},
 dancer:{girth:[1,1],belly:0,bun:1,crop:0,wear:[0,.17,1],line:1,cloth:pal(['#2d3a44','#4b606b','#7d929a']),flesh:pal(['#6b4744','#ab8375','#e8d8c0']),hair:hex('#2b2020')}};
export const GROUNDS={'laying-out':'#6f5140',herring:'#8b968f',mooring:['#3c3029','#6d5745'],ebb:'#93a898',reeds:'#a0935c',holding:'#24252a',inward:'#46352a',flood:'#5a5c55',plain:'#858f8c'};
export const PARTS=['torso','head','lArm','lHand','rArm','rHand','lLeg','rLeg','lFoot','rFoot'];
export const LOOKS=['drawn','oil','red'];
// How much of the machine to use. `standard` is the picture all of this was tuned on. A renderer starts at the top level (BASE, below).
// rows, cols: the largest canvas worth drawing ; guide: how finely the body is seen before it is drawn (3 = 440 rows, 6 = 880) ;
// prims: how many pieces of the body may overlap in one spot ; steps: how far the eye looks for a surface
export const QUALITY=[{name:'low',rows:1080,cols:1920,guide:3,prims:44,steps:56},{name:'standard',rows:1440,cols:2560,guide:3,prims:44,steps:56},
 {name:'high',rows:2160,cols:3840,guide:4,prims:64,steps:72},{name:'ultra',rows:2400,cols:4096,guide:6,prims:96,steps:72}]; // past 72 steps no pixel changes
const lum=c=>c[0]*.3+c[1]*.6+c[2]*.1;
// ---------- light and camera ----------
const KEY=nrm([-.52,.80,.50]),KX=nrm(cross([0,1,0],KEY)),KY=cross(KEY,KX);
const EYES={rowD:1.35,floor:.42}; // where a person could be looking from
// a still camera that holds everything in xs (half-width), top, seen from a named place
export function frame({x=0,half=1.6,top=1.9,aspect=1.6,from='rowD',z=6.4,near=0}){const y=EYES[from]??EYES.rowD,low=.20+Math.max(0,y*(z/(z-near)-1)),h=Math.max((top+low+.12)/2,half/aspect,.62);return{x,y,z,tan:h/z,shift:(h-low-y)/z};}
// a camera in which someone standing at depth z0 has their feet at (u,v) of the picture (0..1 from top left) and is `height` of it tall
export function place({x=.5,y=.9,height=.5},feet=[0,0,0],aspect=1.6,from='rowD',tall=1.68){const cy=EYES[from]??EYES.rowD,z=6.4,d=z-feet[2],tan=tall/(2*height*d);return{x:feet[0]-(x*2-1)*aspect*tan*d,y:cy,z,tan,shift:(feet[1]-cy)/d-(1-y*2)*tan};}

export function createRenderer(target,opts={}){
const own=!!target.getContext,canvas=own?target:target.canvas,gl=own?target.getContext('webgl2',{alpha:!!opts.transparent,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'high-performance'}):target;
if(!gl)throw Error('WebGL2 is not available');
const now=opts.now||(()=>0); // a host that wants to know where the time goes passes its clock; the drawing itself never reads it
const cam={x:0,y:1.35,z:6.4,tan:.2,shift:0,aspect:1.6};
let ROLL=null,FING=null,WHO=PEOPLE.berit,ON={coat:0,apron:0,shoes:0},CLOTH=null;const twist=(i,ax)=>off([ROLL[i*3],ROLL[i*3+1],ROLL[i*3+2]],ax),fingers=si=>FING[si];
const MAXP=136; let np=0;
const uA=new Float32Array(MAXP*4),uB=new Float32Array(MAXP*4),uC=new Float32Array(MAXP*4),uD=new Float32Array(MAXP*4),uS=new Float32Array(MAXP*4),uSR=new Float32Array(MAXP*4),uL=new Float32Array(MAXP*4),uLR=new Float32Array(MAXP*4);
const TORSO=0,HEAD=1,NG=8,uJN=new Float32Array(NG*4),uGV=new Float32Array(NG*4),uGL=new Float32Array(NG*4),GR=[]; // groups: torso, head, arm, hand, arm, hand, leg, leg
const head={},chest={},hips={};
const NAPE=[52,62,.03,.15,.030,.020]; // a neck folded forward over the chest: the lean in degrees at which the mend starts and at which it is whole ; how far in front of the middle of her chest the skin of her nape starts ; how far along the neck a collar reaches ; how far the base of the neck goes down into her shoulders and forward
// A: a.xyz,r1  B: (b-a).xyz,1/len2  C: which way its front (or palm, or instep) faces, flattening-1  D: blend k, bulge, bulge centre, r2
// S: projected segment  SR: screen radius, depth range, group  L: segment seen from the lamp  LR: r1,r2,region,material(+8 if a small detail)
const SKIN=0,BODICE=1,HAIR=2,THIGH=3, R_ARM=2,R_PALM=3,R_FINGER=4,R_TIP=5,R_HEAD=6,R_EAR=7,R_THIGH=8,R_SHIN=9,R_FOOT=10,R_TOE=11,R_BONE=12,R_TORSO=13,R_COLLAR=14;
function addPrim(group,mat,a,b,r1,r2,k,n,o={}){{const w=group===0?WHO.girth[0]:group===1?1:group===3||group===5?1+(WHO.girth[1]-1)*.5:WHO.girth[1];if(!(o.region===12||o.region===11)&&!(group===0&&o.minor)){r1*=w;r2*=w;}}const i=np*4,s=o.s||1,bu=o.bulge||0;if(o.puff){r1+=o.puff;r2+=o.puff;}
  a=a.slice();b=b.slice(); a[1]=Math.max(a[1],r1/s*.92);b[1]=Math.max(b[1],r2/s*.92);
  const d=sub(b,a),l2=Math.max(dot(d,d),1e-8); if(l2>1e-6){n=add(n,d,-dot(n,d)/l2);n=len(n)>1e-3?nrm(n):nrm(cross(d,[.3,.5,.8]));}
  uA.set([a[0],a[1],a[2],r1],i);uB.set([d[0],d[1],d[2],1/l2],i);uC.set([n[0],n[1],n[2],s-1],i);uD.set([k,bu,o.bc??.5,r2],i);
  const za=cam.z-a[2],zb=cam.z-b[2],rm=Math.max(r1,r2)+bu+k*.5+(group===3||group===5?.010:.030),zn=Math.min(za,zb)-rm;
  uS.set([(a[0]-cam.x)/za,(a[1]-cam.y)/za,(b[0]-cam.x)/zb,(b[1]-cam.y)/zb],i);uSR.set([rm/zn,zn,Math.max(za,zb)+rm,group],i);
  uL.set([dot(a,KX),dot(a,KY),dot(b,KX),dot(b,KY)],i);uLR.set([r1+bu*.5,r2+bu*.3,o.region||0,mat+(o.minor?8:0)],i); np++;}
const at=(o,L,U,F,x,y,z)=>add(add(add(o,L,x),U,y),F,z);
const toward=(d,n,th)=>add(mul(d,Math.cos(th)),n,Math.sin(th));
function buildHand(G,g,S,si,w,hd,pn){const sg=si?-1:1,sd=mul(cross(hd,pn),-sg),[c0,c1,c2,c3,lat,low,th,spr,pt]=fingers(si),C=[lerp(c0,.03,pt),lerp(c1,.82,pt),lerp(c2,.88,pt),lerp(c3,.86,pt)],p=(x,y,z)=>at(w,hd,sd,pn,x,y,z);
  addPrim(G,SKIN,p(.010,0,0),p(.076,-.001,0),.0215,.0365,.012,pn,{s:2.5,region:R_PALM});
  addPrim(G,SKIN,p(.020,.013,.007),p(.056,.024,.008),.0145,.0125,.014,pn,{region:R_PALM});
  addPrim(G,SKIN,p(.018,-.014,.006),p(.064,-.025,.005),.0125,.0110,.012,pn,{region:R_PALM});
  const FJ=[];[[.087,.0255,.105,.040,.024,.019,1],[.091,.0075,.02,.044,.028,.020,1.02],[.086,-.0105,-.06,.041,.026,.020,.98],[.077,-.0265,-.16,.032,.019,.017,.87]].forEach(([x,y,sp,l1,l2,l3,q],i)=>{
    const c=clamp(C[i],-.14,1.05),d0=nrm(add(hd,sd,sp*(.45+1.5*spr+low*.3+Math.max(0,.2-c)*.6)*(1-.7*clamp(c,0,1))+lat)); let m=c*1.05-.05,pi=c*1.45+.06,di=c*.85+.04;
    if(low>.01){const fl=clamp(Math.atan2(d0[1],-pn[1]),-1.3,.5);m=lerp(m,fl,low);pi=lerp(pi,.05,low);di=lerp(di,.02,low);}
    const a=p(x,y,-.003),b=add(a,toward(d0,pn,m),l1),e=add(b,toward(d0,pn,m+pi),l2),f=add(e,toward(d0,pn,m+pi+di),l3),nn=t=>toward(pn,d0,-t);
    addPrim(G,SKIN,a,b,.0108*q,.0086*q,.0065,nn(m),{region:R_FINGER});
    addPrim(G,SKIN,b,e,.0089*q,.0075*q,.004,nn(m+pi),{region:R_FINGER});
    addPrim(G,SKIN,e,f,.0077*q,.0062*q,.004,nn(m+pi+di),{region:R_TIP});FJ.push({a,b,e,f,c});});
  // thumb: swings out from the wrist, opposes a little
  const o=clamp(th,-.1,.9),d1=nrm(at([0,0,0],hd,sd,pn,.70,.66-.25*o,.22+.5*o*(1-low))),d2=nrm(at([0,0,0],hd,sd,pn,.88,.44-.45*o,(.12+.45*o)*(1-low))),d3=nrm(at([0,0,0],hd,sd,pn,.95,.22-.55*o,(.12+.55*o)*(1-low)));
  const t0=p(.022,.019,.005),t1=add(t0,d1,.040),t2=add(t1,d2,.031),t3=add(t2,d3,.024),tn=nrm(add(mul(sd,-.75),pn,.65));
  addPrim(G,SKIN,t0,t1,.0125,.0105,.010,tn,{region:R_FINGER});addPrim(G,SKIN,t1,t2,.0104,.0090,.004,tn,{region:R_FINGER});addPrim(G,SKIN,t2,t3,.0094,.0070,.004,tn,{region:R_TIP});
  // a hand half closed is not a ring to look through: flesh fills the hollow inside folded fingers, and the gap between the thumb and the first finger when they meet. Always these two shapes, next to nothing when the hand is open
  const mid=(...v)=>mul(v.reduce((s,x)=>add(s,x,1)),1/v.length),sm=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);},hol=j=>{const J=FJ[j];return{p:mid(J.a,J.b,J.e,J.f),r:Math.max(.0012,(Math.min(len(sub(J.e,J.a)),len(sub(J.f,J.b)))*.5-.004)*sm(.5,.82,J.c))};};
  const hA=hol(FJ[0].c>FJ[1].c?0:1),hB=hol(FJ[2].c>FJ[3].c?2:3);addPrim(G,SKIN,hA.p,hB.p,hA.r,hB.r,.006,pn,{region:R_PALM});
  const J0=FJ[0],near=Math.min(len(sub(t3,J0.f)),len(sub(t3,J0.e)),len(sub(t3,FJ[1].f))),wp=mid(t1,t2,J0.b,J0.e);addPrim(G,SKIN,wp,add(wp,pn,.002),Math.max(.0012,Math.min(.021,len(sub(t2,J0.e))*.5-.002)*(1-sm(.045,.090,near))),.0012,.006,pn,{region:R_PALM});}
function buildFoot(G,sg,n,c,he,to,cFr){const fd=nrm(sub(to,he)),q=len(sub(to,he))/.2,fU=twist(STEP+(sg>0?0:1),fd),med=mul(cross(fU,fd),-sg);
  // rising onto the ball of the foot, the toes stay down
  const rise=sstep(.05,.11,he[1])*sstep(.075,.03,to[1])*(1-sstep(.80,.95,Math.abs(fd[1])))*sstep(.0,.3,fU[1]),drop=Math.max(0,at(he,fd,med,fU,.145*q,0,.016)[1]-.016)*rise,td=nrm(mix3(fd,nrm([fd[0],Math.min(0,fd[1])*.05,fd[2]]),rise)),tU=off(mix3(fU,[0,1,0],rise),td);
  const p=(x,y,z)=>{const v=at(he,fd,med,fU,x*q,y,z);v[1]-=drop*sstep(.06,.14,x);return v;},sh=ON.shoes?1:0,pf={puff:.007*sh};
  addPrim(G,SKIN,add(n,c,-.012),p(.016,0,.030),.0275,.0255,.028,fU,{...pf,region:sh?R_FOOT:0});
  addPrim(G,SKIN,p(.010,0,.0235),p(.030,-.003,.0215),.0250,.0225,.014,fU,{...pf,region:sh?R_FOOT:R_BONE});
  addPrim(G,SKIN,add(at(n,fd,med,fU,.012,.002,.004),c,-.004),p(.136,.008,.022),.0295,.0175,.030,fU,{puff:.005*sh,region:sh?R_FOOT:0});
  addPrim(G,SKIN,p(.032,-.010,.019),p(.124,-.023,.015),.0200,.0150,.020,fU,{...pf,region:R_FOOT});
  addPrim(G,SKIN,p(.147,.021,.0165),p(.126,-.026,.0135),.0175,.0140,.016,fU,{...pf,region:R_FOOT});
  [[.150,.0235,.054,.0132,.0112],[.146,.0075,.060,.0098,.0082],[.140,-.0065,.060,.0094,.0078],[.133,-.0185,.053,.0090,.0074],[.125,-.0290,.045,.0086,.0072]].forEach(([x,y,l,r1,r2],i)=>{const a=p(x,y,r1+.003);
    addPrim(G,SKIN,a,add(add(a,td,l*q*(sh?.94:1)),tU,r2-r1-.002),sh?.0165:r1,sh?.0135:r2,sh?.022:.0045,tU,{region:R_TOE});});}
function buildBody(q){np=0;const g=n=>{const i=J[n]*3;return[q[i],q[i+1],q[i+2]];};let gs=0;const close=()=>{GR[uSR[gs*4+3]]=[gs,np];gs=np;};
  const pel=g('pelvis'),ch=g('chest'),nk=g('neck'),hd=g('head'),ls=g('lShoulder'),rs=g('rShoulder'),lh=g('lHip'),rh=g('rHip');
  const sp=mix3(g('spine'),mix3(pel,ch,.5),.38); // one spine point overstates the bend; real ones share it out
  const pU=nrm(sub(sp,pel)),pF=twist(FRONT,pU),pL=cross(pU,pF);
  const cU=nrm(sub(ch,sp)),cF=twist(FRONT+1,cU),cL=cross(cU,cF); const mU=nrm(add(pU,cU)),mL=off(add(pL,cL),mU),mF=cross(mL,mU);
  Object.assign(chest,{P:ch,L:cL,U:cU,F:cF});Object.assign(hips,{P:pel,L:pL,U:pU,F:pF});
  const off_=1-ON.coat,cw=ON.coat>0?1-sstep(.10,.40,off_):0,pf_=Math.max(cw*.013,WHO.shirt!==WHO.cloth&&WHO.wear[0]?.007:0),T=TORSO,B=BODICE,TR={region:R_TORSO,puff:pf_},Tm={region:R_TORSO,minor:1},c=(x,y,z)=>at(ch,cL,cU,cF,x,y,z),pv=(x,y,z)=>at(pel,pL,pU,pF,x,y,z);
  const fl_=WHO.flat;
  addPrim(T,B,pv(fl_?.046:.060,.02,-.006),pv(fl_?-.046:-.060,.02,-.006),fl_?.080:.092,fl_?.080:.092,.05,pF,{s:1.14,region:R_TORSO,puff:pf_});
  addPrim(T,B,pv(0,.07,0),at(sp,mL,mU,mF,0,-.01,.004),fl_?.102:.120,fl_?.104:.106,.07,mF,{s:1.44,region:R_TORSO,puff:pf_});
  addPrim(T,B,at(sp,cL,cU,cF,0,.03,0),c(0,-.10,-.006),fl_?.112:.111,fl_?.134:.132,.06,cF,{s:1.36,region:R_TORSO,puff:pf_});
  addPrim(T,B,c(fl_?.086:.075,-.055,-.012),c(fl_?-.086:-.075,-.055,-.012),fl_?.075:.074,fl_?.075:.074,.06,cF,{s:1.06,region:R_TORSO,puff:pf_});
  addPrim(T,B,pv(0,.10,.035+.045*WHO.belly),at(sp,mL,mU,mF,0,.02,.030+.045*WHO.belly),.060+.045*WHO.belly,.060+.035*WHO.belly,.07,mF,{s:1.1,region:R_TORSO}); // belly
  for(const s of[1,-1])addPrim(T,B,fl_?c(s*.050,-.080,.012):c(s*.058,-.095,.045),fl_?c(s*.055,-.105,.014):c(s*.070,-.125,.052),fl_?.020:.050,fl_?.020:.052,.05,cF,TR);
  [['l',lh],['r',rh]].forEach(([S,h],i)=>{const u=nrm(sub(g(S+'Knee'),h)),tF=twist(LEG+i*2,u),s=i?-1:1; // seat: slides with the thigh
    addPrim(T,B,pv(s*.052,.022,-.040),add(add(add(h,u,.045),tF,-.034),pL,-s*.018),fl_?.054:.062,fl_?.053:.061,.06,mul(pF,1),TR);});
  const nb=c(0,.040,-.018);
  for(const S of[ls,rs]){const tip=mix3(nb,S,.80),s=S===ls?1:-1;
    addPrim(T,B,add(nb,cU,.034),add(tip,cU,-.002),.034,.031,.06,cF,TR);                                   // trapezius
    addPrim(T,B,c(s*.016,-.012,.053),add(add(tip,cU,.013),cF,.026),.0085,.0085,.013,cF,Tm);               // collarbone
    addPrim(T,B,add(mix3(ch,S,.48),cF,-.066).map((v,i)=>v-cU[i]*.030),c(s*.060,-.150,-.078),.030,.014,.022,cF,{s:1.5,region:R_TORSO,minor:1});} // shoulder blade
  const hF=nrm(sub(g('nose'),hd)),hU=twist(CROWN,hF),hL=cross(hU,hF),h=(x,y,z)=>at(hd,hL,hU,hF,x,y,z);
  const ne=at(nk,hL,hU,hF,0,.012,-.004),nd=nrm(sub(ne,nb)),fold=sstep(NAPE[0],NAPE[1],Math.atan2(dot(nd,cF),dot(nd,cU))*180/Math.PI),fa=fold*Math.PI/2,nf=mix3(nb,c(0,.040-NAPE[4],-.018+NAPE[5]),fold); // how far her neck is folded forward over her chest: nothing below 50 degrees, and she stands at 22. Folded, the neck comes out of the front of her shoulders, not the top
  chest.N=[...add(mul(cU,Math.cos(fa)),cF,Math.sin(fa)),.082*(1-Math.cos(fa))-NAPE[2]*Math.sin(fa)];chest.fold=fold;
  addPrim(T,SKIN,nf,ne,.048,.043,.05,cF,{region:R_TORSO});
  {const cc=ON.coat>0&&off_<.06,sc=WHO.wear[0]>0&&!WHO.tunic,k=cc||sc;addPrim(T,k?B:SKIN,k?mix3(c(0,.030,-.012),nf,fold):nb,k?mix3(mix3(c(0,.052+.022*cw,-.004),nk,.35),mix3(nf,ne,NAPE[3]),fold):nb,k?(cc?.061:.056):.004,k?(cc?.063:.054):.004,k?.012:.002,cF,k?{region:R_COLLAR,s:1.04}:{region:R_COLLAR,minor:1});}
  for(const s of[1,-1])addPrim(T,SKIN,WHO.sweep?h(s*.040,-.026,-.010):h(s*.056,-.030,-.018),c(s*.012,.004,.050),.0100,.0075,.016,cF,Tm);     // the two cords of the neck
  close();
  Object.assign(head,{P:hd,L:hL,U:hU,F:hF}); const HR=s=>({s,region:R_HEAD}),sw=WHO.sweep;
  addPrim(1,SKIN,sw?h(0,.020,-.028):h(0,.026,-.022),sw?h(0,.025,.018):h(0,.030,.018),sw?.076:.083,sw?.072:.077,.03,hL,HR(sw?1.13:1.13));
  addPrim(1,SKIN,sw?h(0,.006,.032):h(0,.004,.030),sw?h(0,-.073,.057):h(0,-.071,.054),sw?.052:.058,sw?.024:.027,sw?.033:.045,hL,HR(sw?1.15:1.08));
  addPrim(1,SKIN,sw?h(.025,-.048,.017):h(.022,-.044,.014),sw?h(-.025,-.048,.017):h(-.022,-.044,.014),sw?.026:.033,sw?.026:.033,sw?.024:.03,hF,HR(sw?1.06:1));
  addPrim(1,SKIN,sw?h(0,.022,.087):h(0,.015,.089),sw?h(0,-.019,.1025):h(0,-.020,.1035),sw?.0078:.0064,sw?.0086:.0112,sw?.011:.012,hL,HR(sw?1.16:1));
  addPrim(1,HAIR,sw?h(0,.025,-.048):h(0,.036,-.036),sw?h(0,.042,-.008):h(0,.050,-.006),sw?.073:.092,sw?.066:.080,sw?.016:.014,hL,HR(sw?1.11:1.1));
  for(const s of[1,-1])addPrim(1,SKIN,h(s*.073,.006,-.010),h(s*.070,-.018,-.002),.010,.007,.008,hF,{region:R_EAR});
  addPrim(1,HAIR,WHO.bun?h(0,.060,-.118):sw?h(0,.014,-.062):h(0,.020,-.066),WHO.bun?h(0,.078,-.134):sw?h(0,-.032,-.048):h(0,-.030,-.058),WHO.bun?.042:sw?.055:WHO.crop?.068:.05,WHO.bun?.038:sw?.026:WHO.crop?.048:.04,sw?.028:.03,hL,sw?HR(1.13):undefined);
  {const b=WHO.beard;addPrim(1,b||sw?HAIR:SKIN,b?h(0,-.050,.054):sw?h(-.026,.092,.042):h(0,0,0),b?h(0,-.094,.052):sw?h(.010,.090,-.032):h(0,0,0),b?.042:sw?.031:.002,b?.034:sw?.032:.002,b?.022:sw?.020:.002,b?hL:sw?hU:hL,b?HR(1.1):sw?HR(1.28):{region:R_HEAD,minor:1});addPrim(1,b||sw?HAIR:SKIN,b?h(.046,-.046,.024):sw?h(.032,.072,.016):h(0,0,0),b?h(-.046,-.046,.024):sw?h(-.002,.056,-.064):h(0,0,0),b?.038:sw?.025:.002,b?.038:sw?.034:.002,b?.02:sw?.022:.002,b?hF:sw?hU:hF,b?HR(1):sw?HR(1.34):{region:R_HEAD,minor:1});}
  uJN.set([...nk,.022],4);close();
  ['l','r'].forEach((S,i)=>{const sg=i?-1:1,G=2+i*2,gt=WHO.girth[0],a0=g(S+'Shoulder'),e0=g(S+'Elbow'),w=g(S+'Wrist'),a=add(a0,cL,sg*Math.max(0,gt-1.06)*.11),e=add(e0,cL,sg*Math.max(0,.150*gt+.035-dot(sub(e0,ch),cL)*sg)*sstep(1.06,1.2,gt)*(1-sstep(.10,.24,dot(sub(e0,ch),cF)))),u=nrm(sub(e,a)),f=nrm(sub(w,e)),hx=handAxis(g,S),pn=twist(PALM+i,hx),pf=twist(FORE+i,f),sd=mul(cross(f,pf),-sg),ep=twist(ELBOW+i,u),fl=mul(ep,-1);
    const lu=len(sub(e,a)),lf=len(sub(w,e)),su=ON.coat>0?1-sstep(.22,.42,off_):0,sl=ON.coat>0?1-sstep(.40,.58,off_):0,pu=Math.max(su*.014,WHO.wear[0]>.3?.009:0),A={region:R_ARM,puff:pu},Am={region:R_ARM,minor:1,puff:pu*.8},Al={region:R_ARM,minor:1,puff:sl*.011},U=(t,x)=>add(add(a,u,lu*t),fl,x),F=(t,y,z)=>at(e,f,sd,pf,lf*t,y,z);
    addPrim(G,SKIN,add(add(a,cU,-.012),cL,-sg*.006),add(a,u,.115),.0425,.034,.045,fl,A);
    addPrim(G,SKIN,a,e,.0355,.0275,.03,fl,A);
    addPrim(G,SKIN,U(.30,.010),U(.76,.007),.0265,.0205,.03,fl,Am);
    addPrim(G,SKIN,U(.22,-.012),U(.70,-.007),.0275,.0190,.03,fl,Am);
    addPrim(G,SKIN,add(add(e,ep,.0115),f,-.004),add(add(e,ep,.0095),f,.016),.0175,.0140,.012,fl,{region:R_BONE,minor:1});   // point of the elbow
    addPrim(G,SKIN,e,w,.0285,.0212,.02,pf,{s:1.2-.12*sl,region:R_ARM,puff:sl*.0135});
    addPrim(G,SKIN,F(.02,.011,-.002),F(.58,.007,0),.0235,.0140,.025,pf,Al);
    addPrim(G,SKIN,F(.08,-.007,.009),F(.60,-.003,.004),.0235,.0140,.025,pf,Al);
    addPrim(G,SKIN,F(.93,-.0165,-.010),F(.96,-.0165,-.010),.0085,.0085,.010,pf,{region:R_BONE,minor:1});               // wrist bone, little-finger side
    uJN.set([...add(a,u,.02),.055],G*4);close();
    buildHand(G+1,g,S,i,w,hx,pn);uJN.set([...w,.016],(G+1)*4);close();});
  ['l','r'].forEach((S,i)=>{const sg=i?-1:1,G=6+i,a=g(S+'Hip'),k=g(S+'Knee'),n=g(S+'Ankle'),he=g(S+'Heel'),to=g(S+'Toe'); for(const [v,r] of[[he,.002],[to,.002]])v[1]=lerp(r,Math.max(v[1],r),sstep(.02,.06,v[1]));
    const tp=WHO.wear[1]>.8?.013:.004,u=nrm(sub(k,a)),c=nrm(sub(n,k)),tF=twist(LEG+i*2,u),sF=twist(LEG+1+i*2,c),lt=len(sub(k,a)),L=len(sub(n,k)),sL=cross(sF,mul(c,-1)),Q=(t,x,z)=>at(k,c,sL,sF,L*t,x,z),TH=(t,z)=>add(add(a,u,lt*t),tF,z); // sL: the dancer's left when standing
    addPrim(G,SKIN,add(add(a,mul(pL,sg),-.004),u,.015),k,.074,.0425,.05,tF,{bulge:.005,bc:.35,region:R_THIGH,puff:tp});
    addPrim(G,SKIN,TH(.22,.018),TH(.88,.013),.056,.031,.05,tF,{region:R_THIGH});                                          // front of the thigh
    addPrim(G,SKIN,add(add(k,tF,.020),u,-.022),add(add(k,sF,.021),c,.014),.0255,.0225,.020,nrm(add(tF,sF)),{region:R_BONE,minor:1}); // kneecap
    addPrim(G,SKIN,k,n,.0405,.0255+(tp>.01?.006:0),.03,sF,{region:R_SHIN,puff:tp>.01?.010:0});
    addPrim(G,SKIN,Q(.08,-sg*.004,.024),Q(.86,-sg*.004,.012),.0135,.0100,.018,sF,{region:R_SHIN,minor:1});                   // ridge of the shin
    addPrim(G,SKIN,Q(.10,-sg*.015,-.018),Q(.52,-sg*.010,-.014),.0310,.0165,.030,sF,{region:R_SHIN,bulge:.006,bc:.35});       // calf, inner and fuller
    addPrim(G,SKIN,Q(.09,sg*.016,-.016),Q(.44,sg*.011,-.012),.0290,.0165,.030,sF,{region:R_SHIN,bulge:.005,bc:.35});         // calf, outer
    addPrim(G,SKIN,Q(.52,0,-.017),add(he,off(sub(n,he),nrm(sub(to,he))),.045),.0125,.0085,.014,sF,{region:R_SHIN,minor:1});   // Achilles
    addPrim(G,SKIN,Q(.985,-sg*.021,.004),Q(1.0,-sg*.021,.004),.0110,.0110,.012,sF,{region:R_BONE,minor:1});
    addPrim(G,SKIN,Q(1.0,sg*.021,-.004),Q(1.02,sg*.021,-.004),.0105,.0105,.012,sF,{region:R_BONE,minor:1});
    buildFoot(G,sg,n,c,he,to,sF);uJN.set([...add(a,u,.03),.07],G*4);close();});
  // group bounds, seen by the audience and by the lamp
  for(let G=0;G<NG;G++){const[s,e]=GR[G];for(const[V,rad,out]of[[uS,i=>uSR[i*4],uGV],[uL,i=>Math.max(uLR[i*4],uLR[i*4+1])+.06,uGL]]){let x0=9,x1=-9,y0=9,y1=-9;for(let i=s;i<e;i++){const r=rad(i);for(const k of[0,2]){x0=Math.min(x0,V[i*4+k]-r);x1=Math.max(x1,V[i*4+k]+r);y0=Math.min(y0,V[i*4+k+1]-r);y1=Math.max(y1,V[i*4+k+1]+r);}}out.set([(x0+x1)/2,(y0+y1)/2,(x1-x0)/2,(y1-y0)/2],G*4);}}
}

const BONES=[['pelvis','chest'],['chest','neck'],['neck','head'],['head','nose'],['lShoulder','rShoulder'],['lHip','rHip'],['lShoulder','lElbow'],['lElbow','lWrist'],['lWrist','lHand'],['rShoulder','rElbow'],['rElbow','rWrist'],['rWrist','rHand'],
 ['lHip','lKnee'],['lKnee','lAnkle'],['lAnkle','lToe'],['rHip','rKnee'],['rKnee','rAnkle'],['rAnkle','rToe']].map(b=>b.map(n=>J[n]*3));
const NF=BONES.length;
const BPART=[0,0,1,1,0,0,2,2,3,4,4,5,6,6,8,7,7,9]; // which part each of those bones belongs to
const scr=(q,i)=>{const z=(cam.z-q[i+2])*cam.tan;return[(q[i]-cam.x)/z,((q[i+1]-cam.y)/(cam.z-q[i+2])-cam.shift)/cam.tan];};
let NP=0,BODY=null;{const p=restPose();ROLL=p.roll;FING=p.fingers;buildBody(p.q);NP=np;BODY=new Float32Array(NP*32);}
const packBody=()=>[uA,uB,uC,uD,uS,uSR,uL,uLR].forEach((a,k)=>BODY.set(a.subarray(0,NP*4),k*NP*4));

// ---------- what hangs: a coat, an apron ----------
// A tube or a sheet of strands, pinned to the body from chest to hip and free below. It falls, lies over the thighs and shins
// and never through the floor. With no memory (a still) it is let down from scratch, so a still is always the same.
const CA=27,CR=10,CV=new Float32Array((CA-1)*(CR-1)*36),CN=new Float64Array(CA*CR*3); // the mesh that is drawn, and its normals on the way there
const KICK=[-.45,-.2]; // the shin of a heel kicked up behind her: from the first the hem of her coat stops being level, at the second it is as it rides
const CHORD=[.007,.15,.45,6]; // a knee poking through the straight chord between two adjacent strands: how far the chord must clear each leg capsule, the range of lv over which the outward push comes in (off when a heel is kicked up or a thigh is raised), and the most steps outward per chord
const cover=()=>{const u=1-ON.coat,c=ON.coat>0;return{uCoat:[.13-.42*sstep(.02,.40,u),sstep(.05,.45,u)*1.0,.975,c&&u<.6?1:0],uDress:[WHO.wear[0]>0&&WHO.shirt!==WHO.cloth?1:0,WHO.tunic?.[1]??.02,ON.shoes?1:0,WHO.tunic?.[0]??0],uOpen:WHO.open??[1,0]};};
const LAP=[.15,.45,.022,-.75,-.45,.12,.012,3,.12,.15,.02,1.15,1.4,.85,.6]; // folded over with both knees forward and apart, as in the bow that opens the dance. How far both thighs are raised (rise, of 1) where the front of the coat begins to lie over the two thighs and the gap between them, and where it wholly does; how far off the thighs it lies; which strands are laid so (by the cosine of where they are round her: none at the first, all at the second, which is all but the few at her back); how far down the thighs it comes out from under her (of their length); and for the straight lines of the cloth from one point to the next, how far each is kept off a leg and how many times over; and for the back of it, how far to the side a strand begins for it to go as much sideways as back, and how far out from the middle of her hips it goes round her seat at the least; how far down the thighs the first row of the front lies; and how high her hips are above the lower ankle, in thigh lengths, where all this begins and where it is whole; and how upright her hips are (1 is upright) where it begins and where it is whole
const HIGH=[-.76,-.62,.10,.20,-.70,-.82,.60,.72,1.4,1.65,.15,.05,.17,.26,0,.3,.022,40,105,.035,.085,.12,.22,24,50]; // one leg lifted high while she stands on the other: a knee up in front, a kick. Her coat is then carried by that leg. Where it begins and where it is whole: by how level the raised thigh is (the drop of its direction), how far its ankle is above the other (m), how steep the standing thigh is, how upright her hips are, and how high they are above the standing ankle in thigh lengths. Then where it is wholly off again, for the balance she holds with a leg stretched out to the side or behind and her body leaning away from it, which hangs as it did: by how much the raised thigh points where her hips face, how far she leans forward across it, and how much the shin goes on outward from the knee. Then how far off the leg the cloth lies; up to how many degrees either side of the raised thigh a strand goes over the thigh, and from how many it hangs straight down from her hips; how much wider that part is at the hem; how far the cloth is kept off the middle of the raised shin, how far past the ankle the shin is taken to go on (for the foot), and the most the cloth is moved for it; and from how many degrees either side of the thigh it is moved at all, and from how many wholly
function hang(S){const coat=ON.coat>0,apron=ON.apron>.5;if(!coat&&!apron||!WHO.over){if(S)S.cloth=null;return null;}
  const u=coat?1-ON.coat:0,held=sstep(.42,.66,u),gt=WHO.girth[0],bl=WHO.belly,pt=(o,U,L,F,y,x,z)=>at(o.P,L,U,F,x,y,z),C=chest,H=hips,mU=nrm(add(C.U,H.U)),mL=off(add(C.L,H.L),mU),mF=cross(mL,mU),mid={P:mix3(H.P,C.P,.47)};
  const legs=[6,7].map(G=>{const g=GR[G][0],a=pA_(g),k=pB_(g),n=pB_(g+3);return{a,k,n,u:nrm(sub(k,a)),c:nrm(sub(n,k)),ra:uA[g*4+3],rk:uD[g*4+3]};}),lt=len(sub(legs[0].k,legs[0].a)),M=apron?.010:.013;
  const lvl=l=>sstep(.50,.24,Math.abs(l.u[1])),seat=coat&&!held?lvl(legs[0])*lvl(legs[1]):0,seatY=Math.min(legs[0].a[1]-legs[0].ra,legs[1].a[1]-legs[1].ra)-.006,sU=nrm(add(legs[0].u,legs[1].u)),sA=mix3(legs[0].a,legs[1].a,.5); // seated: both thighs level. What she sits on is then just under them, as far forward as the knees
  const drop=sstep(.02,.42,u),rows=coat?[[C,C.U,C.L,C.F,-.085-.10*drop,.150*gt+.012,.112*gt+.010,-.006,1],[mid,mU,mL,mF,-.03*drop,.152*gt+.012,.116*gt+.012,.004,1],[H,H.U,H.L,H.F,.0,.178*gt+.010,.132*gt+.010,-.010,1]]
   :[[C,C.U,C.L,C.F,-.035,.150*gt+M,.112*gt+M,.004,.19],[mid,mU,mL,mF,.02,.138*gt+M,.108*gt+M+.058*bl,.012,.56],[H,H.U,H.L,H.F,.02,.150*gt+M,.124*gt+M+.034*bl,.0,.60]];
  const free_=CR-3,L=(lt+(coat?.115:.125))/free_,ang=(j,r)=>(j/(CA-1)*2-1)*Math.PI*(r<3?rows[r][8]:coat?1:.56),down=[0,-1,0],P=[],Lk=[];
  // hand that carries it, once it is off
  const hs=[3,5].map(G=>pB_(GR[G][0])),hd=hs[0][2]>hs[1][2]?hs[0]:hs[1];
  for(let r=0;r<3;r++){const[o,U,Lx,F,y,rx,rz,z0]=rows[r],row=[];for(let j=0;j<CA;j++){const a=ang(j,r),t=pt(o,U,Lx,F,y,Math.sin(a)*rx,Math.cos(a)*rz+z0);row.push(held?mix3(t,add(add(hd,[Math.sin(a)*.05,-.02-r*.115,Math.cos(a)*.045]),[Math.sin(a*2)*.02*r,0,0]),held):t);}P.push(row);}
  if(!held)for(const l of legs){const up=sstep(-.86,-.35,l.u[1]);if(up)for(const r of[1,2])for(const p of P[r]){const d=sub(p,l.a),h=clamp(dot(d,l.u)/lt,0,1);if(dot(d,l.u)<-.02)continue;const c=add(l.a,l.u,lt*h),q=sub(p,c),R=lerp(l.ra,l.rk,h)+.024,w=Math.hypot(q[0],q[2]);if(w<R&&q[1]<Math.sqrt(R*R-w*w)&&q[1]>-R)p[1]=lerp(p[1],c[1]+Math.sqrt(R*R-w*w),up);}}
  // what a strand has the same in every row and every pass is worked out once for the strand
  const rise=legs.map(l=>sstep(-.90,-.50,l.u[1])),both=coat&&!held?(1-rise[0])*(1-rise[1]):0; // both: how far she is upright on her legs. Then the coat goes round the two of them together, and no part of it hangs between them: at each height it is kept outside the shape of one leg, the other, and the straight band from one to the other. Without this the back of the coat sagged in front of the leg behind her, and that thigh showed through
  // folded over, knees forward and apart: the front of the coat fell between her thighs and hung behind them like a bag, and both knees came out bare. A coat lies over the thighs there, spans the gap between them and falls from the knees. So the front strands are kept above the band from one thigh to the other, from the hips as far as the knees. Not seated (that has its own way), not with a knee higher than the hips, and not on her way down to the floor or on it: her hips have to be well above her ankles. And only folded forward: upright with her knees wide the coat hangs well enough as it did, and half of this laid on top of that put a knee through it
  const lapw=coat&&!held?sstep(LAP[0],LAP[1],Math.min(rise[0],rise[1]))*(1-seat)*sstep(.15,-.05,Math.max(legs[0].u[1],legs[1].u[1]))*sstep(LAP[11],LAP[12],((legs[0].a[1]+legs[1].a[1])/2-Math.min(legs[0].n[1],legs[1].n[1]))/lt)*sstep(LAP[13],LAP[14],H.U[1]):0,lapU=nrm(add(legs[0].u,legs[1].u)),lapO=mix3(legs[0].a,legs[1].a,.5),lapK=Math.max(.3,(dot(legs[0].u,lapU)+dot(legs[1].u,lapU))/2)*lt,
   lapAt=(p,w)=>{const A=legs[0],B=legs[1],tr=((p[0]-lapO[0])*lapU[0]+(p[1]-lapO[1])*lapU[1]+(p[2]-lapO[2])*lapU[2])/lapK;if(tr<-.15||tr>1.02)return;const t=clamp(tr,0,1)*lt,ax=A.a[0]+A.u[0]*t,ay=A.a[1]+A.u[1]*t,az=A.a[2]+A.u[2]*t,ex=B.a[0]+B.u[0]*t-ax,ey=B.a[1]+B.u[1]*t-ay,ez=B.a[2]+B.u[2]*t-az,s=((p[0]-ax)*ex+(p[1]-ay)*ey+(p[2]-az)*ez)/(ex*ex+ey*ey+ez*ez||1e-6);const sc=clamp(s,0,1),el=Math.hypot(ex,ey,ez),dl=Math.abs(s-sc)*el;
     const ux=lerp(A.u[0],B.u[0],sc),uy=lerp(A.u[1],B.u[1],sc),uz=lerp(A.u[2],B.u[2],sc);let nx=ey*uz-ez*uy,ny=ez*ux-ex*uz,nz=ex*uy-ey*ux;const nl=Math.hypot(nx,ny,nz)*(ny<0?-1:1)||1e-6;nx/=nl;ny/=nl;nz/=nl;
     const h=(p[0]-ax-ex*sc)*nx+(p[1]-ay-ey*sc)*ny+(p[2]-az-ez*sc)*nz,R=lerp(lerp(A.ra,A.rk,t/lt),lerp(B.ra,B.rk,t/lt),sc)+LAP[2];if(dl>=R)return;const top=Math.sqrt(R*R-dl*dl);if(h<top){const m=(top-h)*w; /* beyond either thigh it comes down round it, like a cloth over a table's edge */p[0]+=nx*m;p[1]+=ny*m;p[2]+=nz*m;}};
  const hiA=legs[0].n[1]>legs[1].n[1]?legs[0]:legs[1],hiB=hiA===legs[0]?legs[1]:legs[0];let hiw=0; // the leg that is up, the leg she stands on, and how far her coat is carried by the first
  if(coat&&!held&&hiA.u[1]>HIGH[0]&&hiA.n[1]-hiB.n[1]>HIGH[2]){const u=hiA.u,c=hiA.c,ul=Math.hypot(u[0],u[2])||1e-4,fl=Math.hypot(H.F[0],H.F[2])||1e-4;
    hiw=sstep(HIGH[0],HIGH[1],u[1])*sstep(HIGH[2],HIGH[3],hiA.n[1]-hiB.n[1])*sstep(HIGH[4],HIGH[5],hiB.u[1])*sstep(HIGH[6],HIGH[7],H.U[1])*sstep(HIGH[8],HIGH[9],((hiA.a[1]+hiB.a[1])/2-hiB.n[1])/lt)*(1-lapw)
      ;}
  const legAt=(l,y)=>{const top=y>=l.k[1],p=top?l.a:l.k,q=top?l.k:l.n,dy=Math.max(1e-3,p[1]-q[1]),h=clamp((p[1]-y)/dy,0,1),sx=q[0]-p[0],sz=q[2]-p[2],sl=Math.hypot(sx,sz);return[p[0]+sx*h,p[2]+sz*h,top?lerp(l.ra,l.rk,h):lerp(l.rk,.040,h),sl>1e-5?sx/sl:0,sl>1e-5?sz/sl:0,Math.min(3,(sl/dy)**2)];}, // where a leg is at a height: its middle, how thick, which way it slants and how much. A slanting leg cut level is longer along the slant than it is thick, and a keep-out that forgot that let the knee and shin behind her through the back of the coat
   wide=(L,ux,uz)=>L[2]*Math.sqrt(1+L[5]*(ux*L[3]+uz*L[4])**2),round2=(p,c,m=0)=>{const ol=Math.hypot(c[0],c[2])||1,ox=c[0]/ol,oz=c[2]/ol,A=legAt(legs[0],p[1]),B=legAt(legs[1],p[1]),dx=B[0]-A[0],dz=B[1]-A[1],dd=dx*dx+dz*dz||1e-6;let x=p[0],z=p[2];for(let n=0;n<6;n++){const t=clamp(((x-A[0])*dx+(z-A[1])*dz)/dd,0,1),ex=x-A[0]-dx*t,ez=z-A[1]-dz*t,e=Math.hypot(ex,ez)||1e-5,R=lerp(wide(A,ex/e,ez/e),wide(B,ex/e,ez/e),t)+.018+m;if(e>=R)break;x+=ox*(R-e+.001);z+=oz*(R-e+.001);}p[0]=lerp(p[0],x,both);p[2]=lerp(p[2],z,both);}; // out by the way that strand faces (the back of the coat backwards, the front forwards), not by the nearest way: a point of the back that had got in front of the thigh behind her would otherwise be pushed further in front of it
  const col=[];for(let j=0;j<CA;j++){const a=ang(j,3),sa=Math.sin(a),ca=Math.cos(a),w=sstep(.30,-.30,sa),fr=(.5+.5*ca)**.8*(coat?lerp(lerp(rise[0],rise[1],w),1,lapw):1),th=nrm(add(mix3(legs[0].u,legs[1].u,w),down,.02)),out=add(mul(H.L,sa),H.F,ca*.7);
    col.push({fw:lapw*sstep(LAP[3],LAP[4],ca),bw:lapw*(1-sstep(LAP[3],LAP[4],ca)),lf:coat?1-seat*sstep(.50,.88,Math.abs(sa)):1,s0:Math.max(0,dot(sub(P[2][j],mix3(legs[0].a,legs[1].a,w)),th)),dn:nrm(add(mul(down,1-fr),th,fr)),o:[out[0],0,out[2]],Lj:L*(1+held*(.10*Math.sin(a+1)+.07*Math.sin(3*a)-.08)),sk:Math.sin(a*(coat?6:7)+.8),c:add(mul(H.L,sa),H.F,ca)});}
  for(let r=3;r<CR;r++){const row=[],up=P[r-1],k=L*.10*(1-held);for(let j=0;j<CA;j++){const c=col[j],fall=held||!((r-3)*L+c.s0*seat<lt*1.04);row.push(add(add(up[j],fall?down:c.dn,c.Lj),c.o,k));}P.push(row);}
  let V=null;if(S){const c=S.cloth;if(c&&c.P.length===CR&&c.kind===(coat?1:2)){const dd=[H.P[0]-c.at[0],H.P[1]-c.at[1],H.P[2]-c.at[2]],k=.82,m=.30+.2*held;V=c.V;for(let r=3;r<CR;r++){const cr=c.P[r],pr=P[r],vr=V[r];for(let j=0;j<CA;j++){const q=cr[j],t=pr[j],v=vr[j];for(let i=0;i<3;i++){const n=q[i]+dd[i]*k+v[i]*.45;t[i]=lerp(n,t[i],m);}}}}}
  const rest=[];for(let r=3;r<CR;r++){const b=(coat?.215:.205)*gt**.6+(r-3)*.008;rest.push(b*(coat?2*Math.PI:1.2*Math.PI)/(CA-1)*(1-.55*held));}
  const tapes=[];for(const l of legs){tapes.push([l.a,l.k,l.ra+.004,l.rk+.006]);tapes.push([l.k,l.n,l.rk+.006,.040]);}
  const tp=tapes.map(([a,b,r1,r2])=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2];return{a,bx,by,bz,bb:bx*bx+by*by+bz*bz,flat:1-Math.abs(by)/Math.hypot(bx,by,bz),r1,r2};}),NT=held?0:tp.length;
  const pin=lapw?P[2].map((p,j)=>{if(!col[j].fw)return p;const c=p.slice();lapAt(c,col[j].fw);return c;}):P[2]; // folded over, the front of the coat at her hips is in the crease under her, below the thighs it has to lie on: its length is counted from where it comes out on top of them, or three rows of it were spent getting there and it ended at the middle of her thighs
  const it=V?6:12;for(let n=0;n<it;n++){for(let r=3;r<CR;r++){const row=P[r],up=r===3?pin:P[r-1],m=rest[r-3],m8=m*.8;
     for(let j=0;j<CA;j++){const p=row[j];p[1]-=.006;}
     for(let e=0;e<4;e++){for(let j=0;j<CA-1;j++){const a=row[j],b=row[j+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],d=Math.hypot(dx,dy,dz)||1e-4,g=d>m?(d-m)/d*.5:d<m8?(d-m8)/d*.22:0;a[0]+=dx*g;a[1]+=dy*g;a[2]+=dz*g;b[0]-=dx*g;b[1]-=dy*g;b[2]-=dz*g;}
       if(coat){const a=row[CA-1],b=row[0];for(let i=0;i<3;i++)a[i]=b[i]=(a[i]+b[i])/2;}}
     for(let j=0;j<CA;j++){const p=row[j],q=up[j];for(let t=0;t<NT;t++){const tq=tp[t],a=tq.a,bx=tq.bx,by=tq.by,bz=tq.bz,h=clamp(((p[0]-a[0])*bx+(p[1]-a[1])*by+(p[2]-a[2])*bz)/tq.bb,0,1),x=p[0]-a[0]-bx*h,y=p[1]-a[1]-by*h,z=p[2]-a[2]-bz*h,R=lerp(tq.r1,tq.r2,h)+.020,o=R*1.000001;if(x>o||x<-o||y>o||y<-o||z>o||z<-o)continue; // farther off along one axis than the limb is thick: not inside it, and the distance need not be taken
         const d=Math.hypot(x,y,z)||1e-4;if(d<R){const uy=y>-.5*d?y+d*1.1*tq.flat*col[j].lf:y,k=R/(Math.hypot(x,uy,z)||1e-4);p[0]=a[0]+bx*h+x*k;p[1]=a[1]+by*h+uy*k;p[2]=a[2]+bz*h+z*k;}}if(both>.02)round2(p,col[j].c);if(col[j].fw)lapAt(p,col[j].fw);
       let dx=p[0]-q[0],dy=p[1]-q[1],dz=p[2]-q[2],d=Math.hypot(dx,dy,dz)||1e-4,Lj=held?col[j].Lj:L,k=Lj/d;if(d>Lj){p[0]=q[0]+dx*k;p[1]=q[1]+dy*k;p[2]=q[2]+dz*k;}if(p[1]<.014)p[1]=.014;if(seat&&p[1]<seatY&&(p[0]-sA[0])*sU[0]+(p[2]-sA[2])*sU[2]<lt-.02)p[1]=lerp(p[1],seatY,seat);}}}
  const clear=()=>{for(let r=3;r<CR;r++)for(const p of P[r])for(let t=0;t<NT;t++){const tq=tp[t],a=tq.a,h=clamp(((p[0]-a[0])*tq.bx+(p[1]-a[1])*tq.by+(p[2]-a[2])*tq.bz)/tq.bb,0,1),x=p[0]-a[0]-tq.bx*h,y=p[1]-a[1]-tq.by*h,z=p[2]-a[2]-tq.bz*h,R=lerp(tq.r1,tq.r2,h)+.016,d=Math.hypot(x,y,z)||1e-4;if(d<R){const k=R/d;p[0]=a[0]+tq.bx*h+x*k;p[1]=Math.max(.014,a[1]+tq.by*h+y*k);p[2]=a[2]+tq.bz*h+z*k;}}};
  if(coat&&NT)for(let n=0;n<2;n++)clear();
  if(both>.02)for(let r=3;r<CR;r++)for(let j=0;j<CA;j++)round2(P[r][j],col[j].c);
  // the hem is level at a walk. A strand that lies out over a thigh ended higher than one that hangs straight: from the side that left a notch in the back of the coat with the knee behind her in it, and a front that curled under. And she leans back a little as she walks, which tipped the whole hem up at the front. So each ring of the cloth is put at the height it would have hanging straight from the middle of her hips, and is then put outside her legs at that height: the back of the coat lies on the calf behind her, the front hangs from the knee in front
  // but not where a heel is kicked up behind her, as it is at every stride on the steps and the quay: level, the cloth had to go out round that foot, and trailed behind her like a board. There the hem is let ride up as it did, and the foot comes out under it. KICK is how level a shin has to be (its downward part, of 1): at a walk on the flat no shin gets past .5
  let lv=both;for(const l of legs){const dy=l.n[1]-l.k[1];lv=Math.min(lv,both*(1-sstep(KICK[0],KICK[1],dy/(Math.hypot(l.n[0]-l.k[0],dy,l.n[2]-l.k[2])||1))));}
  if(lv>.02){let ym=0;for(let j=0;j<CA;j++)ym+=P[2][j][1]/CA;for(let r=3;r<CR;r++)for(let j=0;j<CA;j++){const p=P[r][j];p[1]=lerp(p[1],Math.max(.014,ym-(r-2)*L*.995),lv);}
    for(let r=3;r<CR;r++)for(let j=0;j<CA;j++)round2(P[r][j],col[j].c,.012);
    if(NT)clear();}
  if(both>.02){const face=j=>{const c=col[j].c,l=Math.hypot(c[0],c[2])||1;return[c[0]/l,c[2]/l];};
    // clear() and round2() keep every strand vertex outside the legs, yet two strands straddling a wide knee leave a straight chord that cuts through it: push any cutting chord outward the way its two strands face
    if(NT&&lv>CHORD[1]){const w=sstep(CHORD[1],CHORD[2],lv);for(let r=3;r<CR;r++)for(let j=0;j<CA-1;j++){
      const a=P[r][j],b=P[r][j+1],ex=b[0]-a[0],ey=b[1]-a[1],ez=b[2]-a[2],ee=ex*ex+ey*ey+ez*ez||1e-8,cx=col[j].c[0]+col[j+1].c[0],cz=col[j].c[2]+col[j+1].c[2],cl=Math.hypot(cx,cz)||1,ox=cx/cl,oz=cz/cl;
      let sx=0,sz=0;for(let n=0;n<CHORD[3];n++){let mv=0;for(let t=0;t<NT;t++){const tq=tp[t],o=tq.a,ax=a[0]+sx,ay=a[1],az=a[2]+sz;
        let h=clamp(((ax+ex*.5-o[0])*tq.bx+(ay+ey*.5-o[1])*tq.by+(az+ez*.5-o[2])*tq.bz)/tq.bb,0,1);
        const q=clamp(((o[0]+tq.bx*h-ax)*ex+(o[1]+tq.by*h-ay)*ey+(o[2]+tq.bz*h-az)*ez)/ee,0,1),px=ax+ex*q,py=ay+ey*q,pz=az+ez*q;
        h=clamp(((px-o[0])*tq.bx+(py-o[1])*tq.by+(pz-o[2])*tq.bz)/tq.bb,0,1);
        const R=lerp(tq.r1,tq.r2,h)+CHORD[0],vx=px-o[0]-tq.bx*h,vy=py-o[1]-tq.by*h,vz=pz-o[2]-tq.bz*h;if(vx>R||vx<-R||vy>R||vy<-R||vz>R||vz<-R)continue;
        const d=Math.hypot(vx,vy,vz);if(d<R)mv=Math.max(mv,R-d);}if(!mv)break;sx+=ox*mv;sz+=oz*mv;}
      if(sx||sz){a[0]+=sx*w;a[2]+=sz*w;b[0]+=sx*w;b[2]+=sz*w;if(!j){P[r][CA-1][0]=a[0];P[r][CA-1][2]=a[2];}if(j===CA-2){P[r][0][0]=b[0];P[r][0][2]=b[2];}}}}
    // it does not tuck in under itself: below the widest place it hangs straight down. Without this the hem closed in under her knees like a pod
    for(let r=3;r<CR;r++)for(let j=0;j<CA;j++){const p=P[r][j],q=P[r-1][j],f=face(j),d=(p[0]-q[0])*f[0]+(p[2]-q[2])*f[1];if(d<0){p[0]-=f[0]*d*both;p[2]-=f[1]*d*both;}}
    // a hand hanging at her side is outside the coat: the cloth gives way to it, as far as her legs let it
    for(const G of[3,5]){const g=GR[G][0],hc=mix3(pA_(g),pB_(g),.6);for(let r=3;r<CR;r++)for(let j=0;j<CA;j++){const p=P[r][j],f=face(j),dx=p[0]-hc[0],dy=p[1]-hc[1],dz=p[2]-hc[2],s=dx*f[0]+dz*f[1],lat=Math.hypot(dx-f[0]*s,dy,dz-f[1]*s);if(lat<.085&&s>-.034&&s<.07){const m=(s+.034)*sstep(.085,.045,lat)*both;p[0]-=f[0]*m;p[2]-=f[1]*m;}}}
    for(let r=3;r<CR;r++)for(let j=0;j<CA;j++)round2(P[r][j],col[j].c);}
  if(lapw){const A=legs[0],B=legs[1],hp=Math.PI/2,jc=(CA-1)/2;
    // the front is laid where a cloth would lie: straight across from the top of one thigh to the top of the other, round each thigh to its outer side and straight down from there, and at the knees round them and straight down. Each strand keeps its place across (the back of her is the middle of the ring's other half), each row its distance from where the cloth comes out from under her. Settling it the way the rest is settled left it short and narrow: on top of the thighs only, with their outer sides and both knees bare
    const lay=(r,j,q,f)=>{const p=P[r][j];p[0]=lerp(p[0],q[0],f);p[1]=Math.max(.014,lerp(p[1],q[1],f));p[2]=lerp(p[2],q[2],f);},xe=Math.max(0,LAP[5]*lt+(CR-3)*L-lt),hemY=Math.min(A.k[1]-A.rk-LAP[2],B.k[1]-B.rk-LAP[2])-Math.max(0,xe-(A.rk+LAP[2])*hp); // the hem is level, at the height the front comes down to from the lower knee: left to hang as far as each strand was long, the sides came down in two points
    for(let r=3;r<CR;r++){const d=LAP[10]+(r-3)*(LAP[5]*lt+(CR-3)*L-LAP[10])/(CR-4),t=Math.min(1,d/lt), /* the first row close by her hips, the rest evenly on from there: a row's length away, the cloth went straight from her hip to the thigh and a patch of the hip showed above it */ x=Math.max(0,d-lt),pa=add(A.a,A.u,lt*t),pb=add(B.a,B.u,lt*t),ev=sub(pb,pa),el=len(ev)||1e-4,e=mul(ev,1/el),RA=lerp(A.ra,A.rk,t)+LAP[2],RB=lerp(B.ra,B.rk,t)+LAP[2],w=rest[r-3],
      up=u=>{const n=nrm(cross(ev,u));return n[1]<0?mul(n,-1):n;},nA=up(A.u),nB=up(B.u);
      for(let j=0;j<CA;j++){const f=col[j].fw;if(!f)continue;const sg=(j-jc)*w,as=Math.abs(sg);let c,R,u,rho,hangs=0;
        if(as<=el/2){const sc=.5-sg/el;c=add(pa,ev,sc);R=lerp(RA,RB,sc);u=nrm(mix3(A.u,B.u,sc));rho=up(u);}
        else{const onA=sg>0,o=onA?mul(e,-1):e,s1=as-el/2;R=onA?RA:RB;u=onA?A.u:B.u;c=onA?pa:pb;const ph=Math.min(s1/R,hp);rho=add(mul(onA?nA:nB,Math.cos(ph)),o,Math.sin(ph));hangs=Math.max(0,s1-R*hp);}
        const ps=Math.min(x/R,hp),q=add(add(c,add(mul(rho,Math.cos(ps)),u,Math.sin(ps)),R),down,hangs+Math.max(0,x-R*hp));if(q[1]<hemY)q[1]=hemY;lay(r,j,q,f);}}
    // and the back of it goes over her seat and hangs behind her. Its strands begin on top of her, her back being uppermost, and let straight down from there they went through her hips and were pushed up again into a heap on them: the seat and the backs of her thighs were bare
    const Hc=mix3(A.a,B.a,.5),bh=nrm([H.P[0]-C.P[0],0,H.P[2]-C.P[2]]),lat=[-bh[2],0,bh[0]];
    for(let j=0;j<CA;j++){const f=col[j].bw;if(!f)continue;const dv=sub(P[2][j],Hc),bj=nrm(add(bh,lat,dot(dv,lat)/LAP[8])),hx=dot(dv,bj),hy=dv[1],base=add(add(P[2][j],bj,-hx),down,hy),rho=Math.max(LAP[9],Math.hypot(hx,hy)),th0=Math.atan2(hx,hy);
      for(let r=3;r<CR;r++){const th=th0+(r-2)*L/rho,q=th<hp?add(add(base,bj,rho*Math.sin(th)),down,-rho*Math.cos(th)):add(add(base,bj,rho),down,(th-hp)*rho);if(q[1]<hemY)q[1]=hemY;lay(r,j,q,f);}}
    if(NT)clear();
    // every point of the cloth is outside her legs by now, but the cloth is drawn straight from one point to the next, and such a line can still cut a leg. Each one that does is put outside the leg it cuts, the way it is nearest to being out
    const out=(a,b)=>{for(let t=0;t<NT;t++){const tq=tp[t],o=tq.a,ex=b[0]-a[0],ey=b[1]-a[1],ez=b[2]-a[2],ee=ex*ex+ey*ey+ez*ez||1e-8;let h=clamp(((a[0]+ex*.5-o[0])*tq.bx+(a[1]+ey*.5-o[1])*tq.by+(a[2]+ez*.5-o[2])*tq.bz)/tq.bb,0,1);
      const q=clamp(((o[0]+tq.bx*h-a[0])*ex+(o[1]+tq.by*h-a[1])*ey+(o[2]+tq.bz*h-a[2])*ez)/ee,0,1),px=a[0]+ex*q,py=a[1]+ey*q,pz=a[2]+ez*q;h=clamp(((px-o[0])*tq.bx+(py-o[1])*tq.by+(pz-o[2])*tq.bz)/tq.bb,0,1);
      const R=lerp(tq.r1,tq.r2,h)+LAP[6],vx=px-o[0]-tq.bx*h,vy=py-o[1]-tq.by*h,vz=pz-o[2]-tq.bz*h,d=Math.hypot(vx,vy,vz);if(d>=R||d<1e-5)continue;const m=(R-d)/d*lapw;a[0]+=vx*m;a[1]+=vy*m;a[2]+=vz*m;b[0]+=vx*m;b[1]+=vy*m;b[2]+=vz*m;}};
    for(let n=0;n<LAP[7];n++)for(let r=3;r<CR;r++){const row=P[r];for(let j=0;j<CA;j++){if(j<CA-1)out(row[j],row[j+1]);if(r<CR-1)out(row[j],P[r+1][j]);}const a=row[CA-1],b=row[0];for(let i=0;i<3;i++)a[i]=b[i]=(a[i]+b[i])/2;for(const p of row)if(p[1]<.014)p[1]=.014;}}
  // carried by a raised leg: each row is laid as one loop, over the top of the raised thigh on that side and hanging level round the standing leg on the other, so the hem is one line that climbs to the knee
  if(hiw){const A=hiA,B=hiB,u=A.u,ul=Math.hypot(u[0],u[2])||1e-4,hd=[u[0]/ul,0,u[2]/ul],sd=[hd[2],0,-hd[0]],nn=[-hd[0]*u[1],ul,-hd[2]*u[1]],gap=HIGH[16],K=CR-3,D=Math.PI/180,t0=.10; // where the thigh heads, its side, its top; and how far down the thigh the hem would begin
    const rv=add(sub(A.a,H.P),hd,.13),a0=Math.atan2(dot(rv,H.L)/.178,dot(rv,H.F)/.132); // which way round her the raised thigh comes out of her hips
    const cg=sstep(-.05,.65,A.c[0]*hd[0]+A.c[2]*hd[2])*sstep(.45,-.15,A.c[1]),e=nrm(mix3(down,A.c,cg)),om=Math.acos(clamp(dot(u,e),-1,1)); // past the knee the cloth falls, or lies on along the shin of a leg that is held out straight
    let ym=0;for(let j=0;j<CA;j++)ym+=P[2][j][1]/CA;
    const onLeg=(d,ph)=>{const sp=Math.sin(ph),cp=Math.cos(ph);if(d<=lt){const R=lerp(A.ra,A.rk,Math.max(0,d)/lt)+gap;return add(add(add(A.a,u,d),nn,cp*R),sd,sp*R);} // d along the leg, over the knee and on; ph round it, 0 on top
      const R=A.rk+gap,x=d-lt,ps=Math.min(x/R,om),n1=add(mul(nn,Math.cos(ps)),u,Math.sin(ps));return add(add(add(A.k,n1,cp*R),sd,sp*R),e,Math.max(0,x-R*om));};
    const keep=(v,ox,oz,f)=>{const l=legAt(B,v[1]),R0=wide(l,ox,oz)+gap,dy=Math.max(0,v[1]-B.a[1])/R0;if(dy>=1)return;const R=R0*Math.sqrt(1-dy*dy),X=l[0]+ox*R,Z=l[1]+oz*R,m=f*sstep(-clamp(.3*Math.hypot(X-v[0],Z-v[2]),.02,.15),0,(X-v[0])*ox+(Z-v[2])*oz);v[0]=lerp(v[0],X,m);v[2]=lerp(v[2],Z,m);}; // outside the standing leg
    const over=(v,f)=>{const d=sub(v,A.a),t=dot(d,u);if(t>lt)return;const R=lerp(A.ra,A.rk,Math.max(0,t)/lt)+gap,l=dot(d,sd),h=dot(d,nn),s2=R*R-l*l-(t<0?t*t:0);if(s2<=0)return;const m=(Math.sqrt(s2)-h)*f;if(m>0){v[0]+=nn[0]*m;v[1]+=nn[1]*m;v[2]+=nn[2]*m;}}; // on top of the raised thigh, where it leaves her hips
    const fe=add(sub(A.n,A.k),A.c,HIGH[21]);
    const clear=(v,nx,nz,f)=>{const fn=fe[0]*nx+fe[2]*nz,gx=fe[0]-nx*fn,gz=fe[2]-nz*fn,dx=A.k[0]-v[0],dy=A.k[1]-v[1],dz=A.k[2]-v[2],dn=dx*nx+dz*nz,ex=dx-nx*dn,ez=dz-nz*dn,h=clamp((-(ex*gx+dy*fe[1]+ez*gz)+(fn>0?.002:0))/(gx*gx+fe[1]*fe[1]+gz*gz+.002),0,1),ov=dn+fn*h+HIGH[20];if(ov<=0)return;let ty=dy+fe[1]*h;if(ty>0)ty*=.4;const m=Math.min(ov,HIGH[22])*f*sstep(.18,.06,Math.hypot(ex+gx*h,ty,ez+gz*h));v[0]+=nx*m;v[2]+=nz*m;}; // outside the raised shin and foot where they fold back or across under the cloth: moved level, and only the cloth near them
    for(let j=0;j<CA;j++){let b=ang(j,3)-a0;b-=2*Math.PI*Math.round(b/(2*Math.PI));const ab=Math.abs(b)/D,ph=clamp(b/D/HIGH[17],-1,1)*Math.PI/2,w=clamp((ab-HIGH[17])/(HIGH[18]-HIGH[17]),0,1),c=col[j].c,cl=Math.hypot(c[0],c[2])||1,ox=c[0]/cl,oz=c[2]/cl,q=P[2][j];keep(q,ox,oz,hiw);if(ab<90)over(q,hiw);const tj=dot(sub(q,A.a),u);
      for(let r=3;r<CR;r++){const k=(r-2)/K;let g=null,t=null;
        if(w>0){const y=lerp(q[1],ym,k)-(r-2)*L*.995,fl=HIGH[19]*k;g=[q[0]+ox*fl,y,q[2]+oz*fl];} // hanging from her hips
        if(w<1)t=onLeg(lerp(tj,t0,k)+(r-2)*L,ph); // over the thigh
        const v=!t?g:!g?t:mix3(t,g,w),p=P[r][j];if(g)keep(v,ox,oz,sstep(.05,.3,w));if(ab>HIGH[23]){const sg=b>0?1:-1,nx=lerp(sg*sd[0],ox,w),nz=lerp(sg*sd[2],oz,w),nl=Math.hypot(nx,nz)||1;clear(v,nx/nl,nz/nl,sstep(HIGH[23],HIGH[24],ab));}
        p[0]=lerp(p[0],v[0],hiw);p[1]=Math.max(.014,lerp(p[1],v[1],hiw));p[2]=lerp(p[2],v[2],hiw);}}
  }
  const pc=S?S.cloth:null,same=!!pc&&pc.kind===(coat?1:2),hp=H.P;
  const out={P,at:H.P.slice(),kind:coat?1:2,held,V:P.map((row,r)=>{if(!same)return row.map(()=>[0,0,0]);const o=pc.P[r],c=pc.at;return row.map((p,j)=>{const q=o[j];return[clamp(p[0]-q[0]-(hp[0]-c[0]),-.05,.05),clamp(p[1]-q[1]-(hp[1]-c[1]),-.05,.05),clamp(p[2]-q[2]-(hp[2]-c[2]),-.05,.05)];});})};if(S)S.cloth=out;
  // folds: the hem has more cloth in it than the hip does
  const ck=coat?.013:.008,hk=1+held*2.2,Q=P.map((row,r)=>r<3?row.slice():row.map((p,j)=>add(p,col[j].c,(r-2)/(CR-3)*ck*col[j].sk*hk)));out.Q=Q;
  const w=coat?i=>(i+CA-1)%(CA-1):i=>clamp(i,0,CA-1);
  for(let r=0;r<CR;r++){const row=Q[r],dn=Q[Math.min(CR-1,r+1)],ur=Q[Math.max(0,r-1)];for(let j=0;j<CA;j++){const p1=row[w(j+1)],p0=row[w(j-1)],q1=dn[j],q0=ur[j],ax=p1[0]-p0[0],ay=p1[1]-p0[1],az=p1[2]-p0[2],bx=q1[0]-q0[0],by=q1[1]-q0[1],bz=q1[2]-q0[2],cx=by*az-bz*ay,cy=bz*ax-bx*az,cz=bx*ay-by*ax,il=1/(Math.hypot(cx,cy,cz)||1e-9),k=(r*CA+j)*3;CN[k]=cx*il;CN[k+1]=cy*il;CN[k+2]=cz*il;}}
  let n=0;const v=(r,j)=>{const q=Q[r][j],k=(r*CA+j)*3;CV[n]=q[0];CV[n+1]=q[1];CV[n+2]=q[2];CV[n+3]=CN[k];CV[n+4]=CN[k+1];CV[n+5]=CN[k+2];n+=6;};for(let r=0;r<CR-1;r++)for(let j=0;j<CA-1;j++){v(r,j);v(r+1,j);v(r,j+1);v(r,j+1);v(r+1,j);v(r+1,j+1);}
  return out;}
function drape(to,zr){gl.bindVertexArray(D.cv);gl.bindBuffer(gl.ARRAY_BUFFER,D.cb);gl.bufferSubData(gl.ARRAY_BUFFER,0,CV);gl.depthFunc(gl.LESS);use(D.cloth,{uCam:[cam.x,cam.y,cam.z,cam.tan],uView:[cam.aspect,cam.shift,0,0],uZ:zr,uKey:KEY});gl.bindFramebuffer(gl.FRAMEBUFFER,to.fb);gl.viewport(0,0,to.w,to.h);gl.drawArrays(gl.TRIANGLES,0,CV.length/6);}

// ---------- GL ----------
let HF,D=null,T=null,ubo,empty,lost=false;const figs=new Map(),ms={sit:0,read:0,trace:0,put:0},stats={marks:0,redrawn:0,ms};
function prog(vs,fs){const p=gl.createProgram(),fix=s=>(SH.common+'\n'+s).replace(/__NP__/g,NP).replace(/__NF__/g,NF).replace(/__NG__/g,NG).replace(/__MA__/g,MA).replace(/__RS__/g,RS).replace('__GR__',GR.map(g=>`ivec2(${g})`).join());
  for(const[ty,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(ty);gl.shaderSource(h,fix(s));gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost()){const why=gl.getShaderInfoLog(h)+s.slice(0,120);gl.deleteShader(h);gl.deleteProgram(p);throw Error(why);}gl.attachShader(p,h);gl.deleteShader(h);} // a shader lives on in its program and goes with it
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost()){const why=gl.getProgramInfoLog(p);gl.deleteProgram(p);throw Error(why);}
  const bi=gl.getUniformBlockIndex(p,'Body');if(bi!==gl.INVALID_INDEX)gl.uniformBlockBinding(p,bi,0);
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]={l:gl.getUniformLocation(p,a.name),t:a.type};}return{p,u};}
function use(pr,vals){gl.useProgram(pr.p);let unit=0;for(const k in vals){const u=pr.u[k];if(!u)continue;const v=vals[k];switch(u.t){
  case gl.SAMPLER_2D:gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,v.tex);gl.uniform1i(u.l,unit++);break;
  case gl.FLOAT:v.length?gl.uniform1fv(u.l,v):gl.uniform1f(u.l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u.l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u.l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u.l,v);break;}}}
function target_(w,h,half,linear=true){const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  if(half&&HF)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);return{tex,fb,w,h};}
const free=t=>{if(t){gl.deleteTexture(t.tex);gl.deleteFramebuffer(t.fb);}};
function draw(t){gl.bindFramebuffer(gl.FRAMEBUFFER,t?t.fb:null);gl.viewport(0,0,t.w,t.h);gl.bindVertexArray(empty);gl.drawArrays(gl.TRIANGLES,0,3);}


const MV=60000;
// GH: rows of the guide ; GN: one contour point every so many guide pixels ; GS: how much finer than the 440 rows everything was tuned on ; GM: the finest GN the level allows
let QL=-1,GM=3,GN=3,GS=1,GH=440,MA=44,RS=56; function fitGuide(h){const n=clamp(Math.floor(h*3/440),3,GM);if(n!==GN){GN=n;GS=GN/3;GH=Math.round(440*GS);}} // the body is never seen at more rows than the canvas has: a small picture laid into a scene gets a guide to match
function setQuality(q){if(typeof q==='string'){const i=QUALITY.findIndex(o=>o.name===q);q=i>=0?i:q.trim()?+q:NaN;}if(typeof q!=='number'||!isFinite(q)){if(QL>=0)return QL;q=BASE;}q=clamp(Math.round(q),0,QUALITY.length-1);if(q===QL)return QL;const o=QUALITY[q],was=[MA,RS];MA=o.prims;RS=o.steps; // what is not a level changes nothing
  if(D&&(MA!==was[0]||RS!==was[1])){let g;try{g=prog(SH.quad,SH.body+'\n'+SH.guide);}catch(e){[MA,RS]=was;throw e;}gl.deleteProgram(D.guide.p);D.guide=g;}QL=q;GM=o.guide;fitGuide(gl.drawingBufferHeight);return QL;} // the new program is made before the old one goes; the next render() makes the buffers again
// starts at the top level, whatever draws it: the game does not choose a level by itself. card is the graphics card's name, for whoever asks
const card=(()=>{try{let s=String(gl.getParameter(gl.RENDERER));if(/^(webkit webgl|mozilla)$/i.test(s)){const e=gl.getExtension('WEBGL_debug_renderer_info');if(e)s=String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL));}return s;}catch(e){return'';}})(),BASE=QUALITY.length-1;
setQuality(opts.quality??BASE);
function init(){try{init_();}catch(e){D=null;throw e;}} function init_(){HF=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float');D={};D.guide=prog(SH.quad,SH.body+'\n'+SH.guide);for(const n of['block','cast','page','fig','wipe'])D[n]=prog(SH.quad,SH.paper+'\n'+SH[n]);for(const n of['carry','blur'])D[n]=prog(SH.quad,SH[n]);D.cloth=prog(SH.clothV,SH.clothF);D.cv=gl.createVertexArray();D.cb=gl.createBuffer();gl.bindVertexArray(D.cv);gl.bindBuffer(gl.ARRAY_BUFFER,D.cb);gl.bufferData(gl.ARRAY_BUFFER,CV.byteLength,gl.DYNAMIC_DRAW);for(const i of[0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);}gl.bindVertexArray(null);D.mark=prog(SH.markV,SH.paper+'\n'+SH.markF);
  empty=gl.createVertexArray();ubo=gl.createBuffer();gl.bindBuffer(gl.UNIFORM_BUFFER,ubo);gl.bufferData(gl.UNIFORM_BUFFER,BODY.byteLength,gl.DYNAMIC_DRAW);gl.bindBufferBase(gl.UNIFORM_BUFFER,0,ubo);D.buf=new Float32Array(MV*12);D.shared=ribbon(MV);T=null;figs.clear();}
function ribbon(cap){const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,cap*48,gl.DYNAMIC_DRAW);for(const i of[0,1,2]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16);}gl.bindVertexArray(null);return{v,b,cap,batches:[]};}
function guideSet(){const gw=T.gw,g=target_(gw,GH),m=target_(gw,GH),k=target_(gw,GH),z=gl.createRenderbuffer(),px=new Uint8Array(gw*GH*4+4);px.set([0,255,255,0],gw*GH*4); // the last pixel stands for everywhere that was not read back: bare page
 gl.bindRenderbuffer(gl.RENDERBUFFER,z);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,gw,GH);gl.bindFramebuffer(gl.FRAMEBUFFER,g.fb);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,z);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,m.tex,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT2,gl.TEXTURE_2D,k.tex,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1,gl.COLOR_ATTACHMENT2]);return{g,m,k,z,px,r:[0,0,1,1]};}
function size(){const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;cam.aspect=w/h;fitGuide(h);if(T&&T.w===w&&T.h===h&&T.gh===GH)return;for(const f of figs.values())drop(f);figs.clear();if(T){for(const k in T)if(T[k]&&T[k].tex&&k!=='g'&&k!=='m')free(T[k]);freeSet(T.line);if(T.echo)freeSet(T.echo);}
  T={w,h,gh:GH,gw:Math.max(2,Math.round(GH*w/h/2)*2)};T.sent=T.gw*GH*4;T.line=guideSet();T.echo=null;T.g=T.line.g;T.m=T.line.m;T.px=T.line.px;const sw=Math.max(2,Math.round(440*w/h/2)*2)>>1;T.s0=target_(sw,220);T.s1=target_(sw,220);T.sh=GS>1?target_(sw*2,440):null;T.disp=target_(Math.max(2,w>>2),Math.max(2,h>>2),1);T.gnd=target_(w,h);stageKey='';}
const freeSet=s=>{free(s.g);free(s.m);free(s.k);gl.deleteRenderbuffer(s.z);};
function drop(f){if(f.pending){gl.deleteSync(f.pending.fence);f.pending=null;}if(f.pb)gl.deleteBuffer(f.pb);for(const k of['f0','f1','n0'])if(f[k])free(f[k]);if(f.set)freeSet(f.set);if(f.rib){gl.deleteBuffer(f.rib.b);gl.deleteVertexArray(f.rib.v);}}
const wipeClean=b=>{gl.bindFramebuffer(gl.FRAMEBUFFER,b.fb);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);};

// --- laying down ribbons ---
let nv=0,batches=[],count=0;
const U=1/450; // one page unit: a 900-pixel-high page
function mark(pts,o){const n=pts.length;if(n<2||nv+n*2+4>MV)return;count++;const B=D.buf,er=o.erase?1:0;
  let L=0;const acc=[0];for(let i=1;i<n;i++){L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);acc.push(L);}if(L<1e-5)return;
  let b=batches[batches.length-1];if(!b||b.er!==er){b={er,at:nv,n:0};batches.push(b);}const seed=o.seed??0,c=o.c;
  const put=(x,y,s,t,p,u)=>{const k=nv*12;B[k]=x;B[k+1]=y;B[k+2]=s;B[k+3]=t;B[k+4]=c[0];B[k+5]=c[1];B[k+6]=c[2];B[k+7]=o.a??1;B[k+8]=o.k;B[k+9]=seed;B[k+10]=p;B[k+11]=u;nv++;b.n++;};
  for(let i=0;i<n;i++){const p=pts[Math.max(0,i-1)],q=pts[Math.min(n-1,i+1)],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,u=acc[i]/L,pr=pts[i][2]??1;
    const w=o.w*(o.flat?1:(.35+.65*pr)*(o.taper===0?1:Math.min(1,.25+u*7,.12+(1-u)*5)))*(pts[i][3]??1),nx=-dy/l*w,ny=dx/l*w,x=pts[i][0],y=pts[i][1];
    if(!i&&b.n){B.copyWithin(nv*12,(nv-1)*12,nv*12);nv++;b.n++;put(x+nx,y+ny,acc[i],1,pr,u);}
    put(x+nx,y+ny,acc[i],1,pr,u);put(x-nx,y-ny,acc[i],-1,pr,u);}
}
function flush(to,view){if(nv){const r=D.shared;gl.bindVertexArray(r.v);gl.bindBuffer(gl.ARRAY_BUFFER,r.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,D.buf.subarray(0,nv*12));gl.bindFramebuffer(gl.FRAMEBUFFER,to.fb);gl.viewport(0,0,to.w,to.h);
  use(D.mark,{uView:view,uUnit:T.h/900,uCarry:0,uFade:1,uDim:1});gl.enable(gl.BLEND);for(const b of batches){gl.blendFunc(b.er?gl.ZERO:gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLE_STRIP,b.at,b.n);}gl.disable(gl.BLEND);}nv=0;batches=[];}
function layer(pr,to,v){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);use(pr,v);draw(to);gl.disable(gl.BLEND);}

// --- looking ---
const pj=v=>{const z=cam.z-v[2];return[(v[0]-cam.x)/z/cam.tan,((v[1]-cam.y)/z-cam.shift)/cam.tan,z];};
let zRef=6.4;const depthOf=z=>clamp((z-zRef)/2.2+.5,0,.98)*255;
let RX=0,RY=0,RW=1,RH=1; // the rectangle of the guide that T.px holds, packed tight
const look=(x,y)=>{const i=Math.floor((x/cam.aspect*.5+.5)*T.gw),j=Math.floor((y*.5+.5)*GH);if(i<0||j<0||i>=T.gw||j>=GH)return -1;const a=i-RX,b=j-RY;return a<0||b<0||a>=RW||b>=RH?T.sent:(b*RW+a)*4;};
const seen=(p,tol=.045,on)=>{const i=look(p[0],p[1]);return i>=0&&(T.px[i+3]<128?!on:T.px[i+2]>=depthOf(p[2])-tol/2.2*255);};
// contour: follow the cracks between nearer and farther, whole lines at a time
const TDX=[1,0,-1,0],TDY=[0,1,0,-1],TLE=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,TSA=TLE?24:0,TSZ=TLE?16:8,TSG=TLE?12:20,TSAME=128<<TSA|255<<TSZ|15<<TSG; // where alpha, depth and the kind of stuff sit when a pixel is read as one number
function trace(){const W=RW,H=RH,px=T.px,V=W+1,NV=V*(H+1),out=[];if(!T.E||T.E.length<NV){T.E=new Uint8Array((NV+3)&~3);T.Mt=new Uint8Array((NV+3)&~3);T.E4=new Uint32Array(T.E.buffer);T.Mt4=new Uint32Array(T.Mt.buffer);}const E=T.E,Mt=T.Mt;E.fill(0,0,NV);Mt.fill(0,0,NV);
  if(T.p4of!==px){T.p4of=px;T.p4=new Int32Array(px.buffer,px.byteOffset,px.length>>2);}const P=T.p4;
  // a crack lies between two pixels where one is body and the other is not, or one is much nearer (1: an outline); or where the stuff changes (2: an inner line)
  const DT=6/GS;let lo=NV,hi=-1,lo2=NV,hi2=-1; // the first and last corner any crack touches: nothing is ever found outside them
  for(let y=1;y<H-1;y++){const v0=y*V;let p=y*W+1,r=P[p];for(let x=1;x<W-1;x++,p++){const c=r,d=P[p+W];r=P[p+1];if(!(((c^r)|(c^d))&TSAME)||!((c|r|d)>>>TSA&128))continue;const A=c>>>TSA&128; // the same body, depth and stuff as its two neighbours, or all three empty: no crack here
    let k=0;if(A!==(r>>>TSA&128))k=1;else if(A){const z=(c>>>TSZ&255)-(r>>>TSZ&255);if((z<0?-z:z)>DT)k=1;else if((c>>>TSG&15)!==(r>>>TSG&15))k=2;}
    if(k){const v=v0+x+1;if(k===1){E[v]|=2;E[v+V]|=8;if(v<lo)lo=v;if(v+V>hi)hi=v+V;}else{Mt[v]|=2;Mt[v+V]|=8;if(v<lo2)lo2=v;if(v+V>hi2)hi2=v+V;}}
    k=0;if(A!==(d>>>TSA&128))k=1;else if(A){const z=(c>>>TSZ&255)-(d>>>TSZ&255);if((z<0?-z:z)>DT)k=1;else if((c>>>TSG&15)!==(d>>>TSG&15))k=2;}
    if(k){const v=v0+V+x;if(k===1){E[v]|=1;E[v+1]|=4;if(v<lo)lo=v;if(v+1>hi)hi=v+1;}else{Mt[v]|=1;Mt[v+1]|=4;if(v<lo2)lo2=v;if(v+1>hi2)hi2=v+1;}}}}
  const far=6000*GS,least=9*GS,HK=GS===1?.82:Math.pow(.82,1/GS);
  for(let kind=0;kind<2;kind++){const Q=kind?Mt:E,Q4=kind?T.Mt4:T.E4,a=kind?lo2:lo,b=kind?hi2:hi;
    for(let pass=0;pass<2;pass++)for(let v=a;v<=b;v++){if(!(v&3)&&v+3<=b&&!Q4[v>>2]){v+=3;continue;}const q=Q[v];if(!q||(!pass&&(q&1)+(q>>1&1)+(q>>2&1)+(q&1)!==1))continue;let d=0;while(!(q>>d&1))d++; // four empty corners are passed over at once
      const c=[v];let u=v,hx=0,hy=0;for(let g=0;g<far;g++){if(!(Q[u]>>d&1))break;Q[u]&=~(1<<d);u+=TDX[d]+TDY[d]*V;Q[u]&=~(1<<((d+2)&3));hx=hx*HK+TDX[d];hy=hy*HK+TDY[d];c.push(u);
        const m=Q[u];let best=-1,bs=-9;for(let e=0;e<4;e++)if(m>>e&1){const s=TDX[e]*hx+TDY[e]*hy;if(s>bs){bs=s;best=e;}}if(best<0)break;d=best;}
      if(c.length>least)out.push({c,kind});}}
  const FW=T.gw,R8=Math.round(8*GS),soft=.045/(GS*GS),EX=new Float64Array(2*R8+1);for(let k=-R8;k<=R8;k++)EX[k+R8]=Math.exp(-k*k*soft); // the same smoothing and the same spacing on the page, whatever the guide's size
  return out.map(({c,kind})=>{const n=c.length,s=[],g=[],cx=new Float64Array(n),cy=new Float64Array(n);for(let i=0;i<n;i++){const v=c[i];cx[i]=v%V+RX;cy[i]=((v/V)|0)+RY;}const loop=Math.hypot(cx[0]-cx[n-1],cy[0]-cy[n-1])<2&&n>30*GS;
    for(let i=0;i<n;i+=GN){let x=0,y=0,w=0;const r=loop?R8:Math.min(R8,i,n-1-i);for(let k=-r;k<=r;k++){const j=loop?(i+k+n)%n:i+k,e=EX[k+R8];x+=cx[j]*e;y+=cy[j]*e;w+=e;}s.push([(x/w/FW*2-1)*cam.aspect,y/w/GH*2-1]);}
    if(loop)s.push(s[0].slice());
    for(let i=0;i<s.length;i++){const a=s[Math.max(0,i-1)],b=s[Math.min(s.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,e=3.2/440*2;let nx=-dy/l,ny=dx/l;const p=look(s[i][0]+nx*e,s[i][1]+ny*e),q=look(s[i][0]-nx*e,s[i][1]-ny*e);
      const dp=p<0||px[p+3]<128?999:px[p+2],dq=q<0||px[q+3]<128?999:px[q+2],near=dp<dq?p:q;if(dp<dq){nx=-nx;ny=-ny;}const bg=Math.max(dp,dq)===999;g.push([nx,ny,near<0?0:px[near+1]&15,near<0?0:px[near+1]>>4,near<0?0:px[near]/255,bg?1:0]);} // normal points away from the nearer form
    return{s,g,kind,loop};});}

// --- what a hand does with an outline ---
function contour(o){const{chains,seed,an,ab,ow}=o,S=o.style,lt=lum(o.who.hair)>.5;
  chains.forEach((ch,ci)=>{const{s,g,kind}=ch;let st=[],id=0,len_=0;const minP=S.lift??.24;
    const end=()=>{if(st.length>3)emit(st);st=[];len_=0;id++;};
    const emit=q=>{const n=q.length,m0=q[n>>1],key=jh(Math.round((m0.x-an[0])*9)+m0.gr*17,Math.round((m0.y-an[1])*9));const mem=ow[m0.gr];if(S.only&&!S.only(m0.gr,key))return;
      const sd=jh(seed+id*3.1,ci+.7),times=1+(jh(key*91,2)<(S.restate??0)+mem*1.5?1:0)+(mem>.3&&key>.75-mem*.6?1:0)+(mem>.7&&key<.5?1:0);
      for(let r=0;r<times;r++){const amp=(S.wob??1)*o.small*(r?3.4:1.5)*U*(1+mem*3.2),sx=(jh(sd*77,r)-.5)*amp*(r?1.3:.5),sy=(jh(sd*55,r+4)-.5)*amp*(r?1.3:.5),f=8+5*sd,pts=[];
        const from=r?Math.floor(n*jh(sd*13,r)*.35):0,to=r?n-Math.floor(n*jh(sd*17,r)*.35):n;
        for(let i=from;i<to;i++){const e=q[i],w=(jn(i*3/440*f+seed*3.7+r*9,id+ci*1.3)-.5)*amp*1.5,wn=(jn(i*.09+seed*1.3,ci+id*5+r)-.5)*amp;pts.push([e.x+e.nx*(w+wn)+sx,e.y+e.ny*(w+wn)+sy,clamp(e.p*(r?.62:1),0,1)]);}
        if(pts.length<3)continue;const a=pts[0],b=pts[1],c=pts[pts.length-1],d=pts[pts.length-2],o1=(1.5+3*jh(sd,9))*U,l1=Math.hypot(a[0]-b[0],a[1]-b[1])||1,l2=Math.hypot(c[0]-d[0],c[1]-d[1])||1; // run on a little past the end
        pts.unshift([a[0]+(a[0]-b[0])/l1*o1,a[1]+(a[1]-b[1])/l1*o1,a[2]*.6]);pts.push([c[0]+(c[0]-d[0])/l2*o1*1.6,c[1]+(c[1]-d[1])/l2*o1*1.6,c[2]*.3]);
        mark(pts,{k:S.k,w:S.w*U*(r?.7:1)*(kind?.6:1)*(m0.gr===1?.8:1),c:S.in&&!m0.bg?S.in:S.c,a:S.a*(r?.75:1),seed:sd*50+r});}};
    for(let i=0;i<s.length;i++){const[nx,ny,gr,mt,,bg]=g[i];const x=s[i][0],y=s[i][1],rx=x-an[0],ry=y-an[1];
      const mem=ow[gr]??0,lit=nx*-.62+ny*.70,shade=clamp(.5-.62*lit,0,1);let p=(S.base??.30)+.62*shade+(jn(rx*4.2+gr*7,ry*4.2+gr*3)-.5)*(1.1+mem*.9)+(bg?0:.16);if(kind)p=.42+(jn(rx*6,ry*6)-.5)*.7;p+=mem*.16;
      let turn=0;if(i>2&&i<s.length-3){const a=[s[i][0]-s[i-3][0],s[i][1]-s[i-3][1]],b=[s[i+3][0]-s[i][0],s[i+3][1]-s[i][1]];turn=Math.acos(clamp((a[0]*b[0]+a[1]*b[1])/((Math.hypot(...a)*Math.hypot(...b))||1),-1,1));}
      if(gr===3||gr===5||(kind?(gr===1?lt:mt===2):lt&&gr===1&&mt===2&&!bg)){end();continue;}                                     // hands and hair get their own marks
      if(p<minP||ab[gr]>0&&(ab[gr]>.95||jn(rx*9+3,ry*9+gr)<ab[gr]*1.2-.08)){end();continue;} st.push({x,y,nx,ny,p:Math.min(1,p),gr,bg});len_++;
      if(turn>.95&&st.length>5||len_>34+60*jh(ci,id)){const k=st.slice(-3);end();st=k;}}
    end();});}
// parallel strokes across the dark, all from the same wrist
function hatch(o,S){const{seed,an,ab,ow}=o,th=S.th,ax=Math.cos(th),ay=Math.sin(th),nx=-ay,ny=ax,x0=o.box[0],x1=o.box[1],y0=o.box[2],y1=o.box[3],R=Math.hypot(x1-x0,y1-y0)/2,cx=(x0+x1)/2,cy=(y0+y1)/2,ph=an[0]*nx+an[1]*ny,c0=cx*nx+cy*ny,d0=cx*ax+cy*ay,px=T.px;
  for(let i=Math.ceil((c0-R-ph)/S.gap);i*S.gap+ph<c0+R;i++){let run=null,miss=0;const c=i*S.gap+ph+(jh(i,seed)-.5)*S.gap*.45,sl=(jh(i,seed+3)-.5)*.10;
    const end=()=>{if(run&&run.b-run.a>S.min){const h=jh(i*3.3+Math.round((run.a-an[0])*6),7);const m_=ow[run.g];if(h>(m_>.1?.08:.34)&&!(ab[run.g]>0&&h<ab[run.g]*1.1)){const a=run.a-(jh(i,seed+1)*.6)*.02,b=Math.min(run.b,run.a+.16+.1*h)+(jh(i,seed+2)-.3)*.02,m=(a+b)/2,bow=(h-.5)*.012;const P=t=>[ax*t+nx*(c+sl*(t-m)),ay*t+ny*(c+sl*(t-m))];const q=P(m);
      mark([[...P(b),.75],[q[0]+nx*bow,q[1]+ny*bow,.8],[...P(a),.35]],{k:S.k,w:S.w*U,c:S.c,a:S.a,seed:h*40});}}run=null;};
    for(let d=d0-R;d<d0+R;d+=.007){const q=look(ax*d+nx*c,ay*d+ny*c),ok=q>=0&&px[q+3]>127&&(px[q+1]>>4)===0&&px[q]/255<S.t+ow[px[q+1]&15]*.42*(.5+jn(d*5,i*.2))+(jn(d*8,i*.35)-.5)*.1&&(px[q+1]&15)!==1,g=ok?px[q+1]&15:-1;
      if(ok&&(!run||run.g===g)){if(!run)run={a:d,g};run.b=d;miss=0;}else if(run&&(++miss>1||ok))end();}
    end();}}
// a line known in the body: drawn only where it faces us and nothing is in front
function line3(o,pts,n,S,p0=1){if(n){const m=pts[pts.length>>1],v=nrm(sub([cam.x,cam.y,cam.z],m));if(dot(n,v)<(S.face??.12))return;}
  const g_=S.g??0;if(jh(S.id??1,3)<o.ab[g_]*1.05)return;const mem=o.ow[g_],q=pts.map(pj),amp=1.6*U*(1+mem*3)*(S.wob??1),sd=jh(o.seed,S.id??1),sx=(sd-.5)*amp,sy=(jh(sd*31,2)-.5)*amp;let r=[];
  // more points than given: a hand draws curves, not joints
  const c=[];for(let i=0;i<q.length-1;i++)for(let k=0;k<4;k++){const u=k/4,I=[i-1,i,i+1,i+2].map(j=>q[clamp(j,0,q.length-1)]),u2=u*u,u3=u2*u,w=[-.5*u3+u2-.5*u,1.5*u3-2.5*u2+1,-1.5*u3+2*u2+.5*u,.5*u3-.5*u2];c.push([0,1,2].map(j=>w[0]*I[0][j]+w[1]*I[1][j]+w[2]*I[2][j]+w[3]*I[3][j]));}c.push(q[q.length-1]);
  const end=()=>{if(r.length>1)mark(r,{k:S.k,w:S.w*U*(S.scale??1),c:S.c,a:S.a,seed:sd*60,taper:S.taper});r=[];};
  const again=mem>.35&&!S.once&&jh(S.id??1,o.seed>>1)<mem;c.forEach((v,i)=>{if(!seen(v,S.tol,S.on)){end();return;}const w=(jn(i*.6+o.seed*2.3,S.id??1)-.5)*amp;r.push([v[0]+sx+w,v[1]+sy+w*.7,p0*(S.press?S.press(i/(c.length-1)):1)]);});end();if(again)line3({...o,seed:o.seed+17},pts,n,{...S,once:1},p0*.7);}
// a dot known in the body, r metres to its edge: the iris of an eye. Drawn as one turn of the pen
function dot3(o,p,r,n,S){if(n&&dot(n,nrm(sub([cam.x,cam.y,cam.z],p)))<(S.face??.12))return;const g_=S.g??0;if(jh(S.id??1,3)<o.ab[g_]*1.05)return;const q=pj(p);if(!seen(q,S.tol,S.on))return;
  const R=r/(q[2]*cam.tan)/1.5,pts=[];for(let i=0;i<=8;i++){const a=i*.7854;pts.push([q[0]+Math.cos(a)*R,q[1]+Math.sin(a)*R,1]);}mark(pts,{k:S.k,w:R,c:S.c,a:S.a,seed:(S.id??1)*7,flat:1,taper:0});}
const pA_=i=>[uA[i*4],uA[i*4+1],uA[i*4+2]],pB_=i=>[uA[i*4]+uB[i*4],uA[i*4+1]+uB[i*4+1],uA[i*4+2]+uB[i*4+2]],pC_=i=>[uC[i*4],uC[i*4+1],uC[i*4+2]];
const EYE=()=>[cam.x,cam.y,cam.z];
function hands(o,S0,fill){for(const G of[3,5]){if(o.ab[G]>.9)continue;const S={...S0,g:G};const g=GR[G][0],w=pA_(g),k=pB_(g),pn=pC_(g),hx=nrm(sub(k,w)),v=nrm(sub(EYE(),k)),palm=dot(pn,v),zs=1/((cam.z-k[2])*cam.tan);
  const off2=(a,b,r,s)=>{const p=pj(a),q=pj(b),dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;return[-dy/l*r*zs*s,dx/l*r*zs*s];};
  if(palm>.25||palm<-.25){const sd=cross(hx,pn),at2=(x,y,z=0)=>add(add(add(w,hx,x),sd,y),pn,z),sg=dot(sub(pA_(g+1),w),sd)>0?1:-1,f=palm>0?1:-1;
    if(!fill){if(f>0){line3(o,[at2(.074,.020*sg,.012),at2(.056,.006*sg,.012),at2(.034,.004*sg,.012),at2(.014,.012*sg,.012)],pn,{...S,id:G*9,w:S.w*.6},.6);line3(o,[at2(.070,-.030*sg,.012),at2(.062,-.008*sg,.012),at2(.070,.012*sg,.012)],pn,{...S,id:G*9+1,w:S.w*.45},.45);}
     else for(let i=0;i<4;i++){const a=pA_(g+3+i*3),b=add(a,hx,.007);line3(o,[add(add(a,pn,-.013),sd,-.004),add(b,pn,-.014),add(add(a,pn,-.013),sd,.004)],mul(pn,-1),{...S,id:G*9+2+i,w:S.w*.55},.5);}}}
  if(fill){const q=[add(w,hx,-.012),mix3(w,k,.55),add(k,hx,.012)].map(pj);if(seen(q[1],.05)){const t=T.px[Math.max(0,look(q[1][0],q[1][1]))]/255,wd=lerp(.017,.040,Math.abs(palm))*zs;mark(q.map(p=>[p[0],p[1],1]),{k:1,w:wd,c:fill.pick(clamp(t||.5,0,1),1),a:.97,seed:G,flat:1});mark(q.map((p,j)=>[p[0]-wd*.3,p[1]+wd*.3,1]),{k:1,w:wd*.45,c:fill.pick(clamp((t||.5)+.25,0,1),0),a:.9,seed:G+3,flat:1});}}
  // each finger is one stroke that goes round its tip; the shaded side is pressed
  for(let i=0;i<5;i++){const a=g+3+i*3,J4=[pA_(a),pA_(a+1),pA_(a+2),pB_(a+2)],rr=[uA[a*4+3],uA[a*4+7],uA[a*4+11],uD[a*4+11]];if(jh(i+G,3)<o.ab[G])continue;
    const folded=!fill&&i<4&&dot(nrm(sub(J4[1],J4[0])),nrm(sub(J4[3],J4[2])))<-.38;if(folded&&(i===1||i===2))continue;
    if(fill){const q=J4.map(pj);if(!seen(q[2],.05))continue;const t=T.px[Math.max(0,look(q[2][0],q[2][1]))]/255;const c=fill.pick(clamp(t||.5,0,1),i);mark([...q.map((p,j)=>[p[0],p[1],1-j*.05])],{k:1,w:rr[1]*zs*1.15,c,a:.96,seed:i*3+G,taper:0});continue;}
    for(let rr_=0;rr_<1+(o.ow[G]>.25?1:0)+(o.ow[G]>.6?1:0);rr_++){const s2=off2(J4[1],J4[3],1,1),side=(s2[0]*.62-s2[1]*.70)>0?1:-1,q=J4.map(pj),L=[],R=[];for(let j=0;j<4;j++){const a_=J4[Math.max(0,j-1)],b_=J4[Math.min(3,j+1)],e=off2(a_,b_,rr[j]*1.05,side);L.push([q[j][0]+e[0],q[j][1]+e[1],q[j][2]]);R.push([q[j][0]-e[0],q[j][1]-e[1],q[j][2]]);}
    const tp=q[3],pv=q[2],l=Math.hypot(tp[0]-pv[0],tp[1]-pv[1])||1,tip=[tp[0]+(tp[0]-pv[0])/l*rr[3]*zs*1.1,tp[1]+(tp[1]-pv[1])/l*rr[3]*zs*1.1,tp[2]];
    const amp=1.1*U*(1+o.ow[G]*4),sx=(jh(o.seed+rr_*9,i+G)-.5)*amp,sy=(jh(o.seed+rr_*9,i+G+20)-.5)*amp,go=(P,p0)=>{let r=[];const e=()=>{if(r.length>1)mark(r,{k:S.k,w:S.w*U*.62,c:S.c,a:S.a,seed:i+G*7});r=[];};P.forEach((v,j)=>{if(!seen(v,.03)){e();return;}r.push([v[0]+sx,v[1]+sy,p0*(1-.10*j)]);});e();};
    go([...L,tip,R[3]],folded?.6:.85);if(!folded&&jh(i,G+Math.floor(o.seed/5))>.35)go([R[2],R[1],R[0]],.42);}}}}
function features(o,S,W){const h=(x,y,z)=>at(head.P,head.L,head.U,head.F,x,y,z),F=head.F,v=nrm(sub(EYE(),head.P)),fc=dot(F,v),sL=dot(head.L,v)>0?1:-1;const big=(o.who.girth[0]-1)*.2,E=(id,w)=>({...S,...(S.f&&(id<43||id>98&&id<120)&&{c:S.f}),id,w:S.w*w,on:1,g:id<60?1:id<70?0:id<90?(id&1?7:6):id>=140?(id===142?2:4):0,tol:.035+(id>=60?big:0)});if(o.ab[1]<.95){
  const near=sstep(88,128,.25/((cam.z-head.P[2])*cam.tan)*T.h/2),far=1-near,firm=(w,px)=>w+(Math.max(w,px*2/T.h/U/S.w)-w)*far,sure=(p,to=1)=>p+(Math.max(p,to)-p)*far,fa={...FACE,...o.who.face},P=a=>h(a[0],a[1],a[2]),fr=o.who.fringe?.[0]<1,fw=1/Math.max(1,o.who.line); /* a thick body's bolder outline does not thicken the face's fine pen; near ramps fine face marks in smoothly with head size. far is the other end of the same ramp, a head small in a wide place: nothing at all in a studio. There the hand puts down fewer marks and leans on them: firm() keeps half a line's width at so many pixels of the picture, sure() its pressure, and what would only be dust is left out */
  const nM=nrm(add(F,head.L,sL*.8)),soft=k=>o.who.hair.map((v,i)=>Math.min(1,v*(k[i]??k))),tap=u=>.72+.28*Math.sin(u*Math.PI),nd=(id,w)=>({...E(id,w),a:S.a*near}),np=.55+.45*near;
  if(fc>-.25&&o.small>.30){ // a face is a few strokes of the pen: the brow, an open eye, the nose's shadow, the mouth
   if(o.who.sweep){const zs=1/((cam.z-head.P[2])*cam.tan),pxH=.25*zs*T.h/2,gn=sstep(50,105,pxH),pw=o.paint>.5?.34:1,shc=o.who.flesh[0].map((v,i)=>v*.78+o.who.flesh[1][i]*.22),hlc=o.who.flesh[2].map(v=>Math.min(1,v*1.06));
    const okM=(x,y,mat)=>{const k=look(x,y);return k>=0&&T.px[k+3]>127&&(T.px[k+1]>>4)===mat;};
    const sLine=(pts,n,st,p0)=>{if(n&&dot(n,nrm(sub(EYE(),pts[pts.length>>1])))<(st.face??.12))return;const q=pts.map(pj),c=[];for(let i=0;i<q.length-1;i++)for(let k=0;k<4;k++){const u=k/4,I=[i-1,i,i+1,i+2].map(j=>q[clamp(j,0,q.length-1)]),u2=u*u,u3=u2*u,w=[-.5*u3+u2-.5*u,1.5*u3-2.5*u2+1,-1.5*u3+2*u2+.5*u,.5*u3-.5*u2];c.push([0,1,2].map(j=>w[0]*I[0][j]+w[1]*I[1][j]+w[2]*I[2][j]+w[3]*I[3][j]));}c.push(q[q.length-1]);let r=[];const pd=st.pad??0,end=()=>{if(r.length>1)mark(r,{k:st.k,w:st.w,c:st.c,a:st.a,seed:st.id*13,taper:st.taper,flat:st.flat});r=[];};for(let i=0;i<c.length;i++){const v=c[i];if(!seen(v,st.tol??.065,1)||!okM(v[0],v[1],0)||(pd>0&&(!okM(v[0]+pd,v[1],0)||!okM(v[0]-pd,v[1],0)||!okM(v[0],v[1]+pd,0)||!okM(v[0],v[1]-pd,0)))){end();continue;}r.push([v[0],v[1],p0*(st.press?st.press(i/(c.length-1)):1)]);}end();};
    for(const s of[1,-1]){const n=nrm(add(F,head.L,s*.75));
     sLine([h(s*.011,.0115,.087),h(s*.026,.0115,.082),h(s*.042,.0070,.068)],n,{k:1,w:.0082*zs,pad:.0032*zs,c:shc,a:.50*pw,id:120+s,face:.12,tol:.065,press:tap},1);
     sLine([h(s*.028,-.008,.076),h(s*.044,-.012,.060)],n,{k:1,w:.0070*zs,pad:.003*zs,c:hlc,a:.34*pw,id:136+s,face:.12,tol:.065,press:tap},1);
     sLine([h(s*.036,-.016,.064),h(s*.048,-.035,.044),h(s*.036,-.058,.034)],n,{k:1,w:.0110*zs,pad:.0045*zs,c:shc,a:.32*pw,id:123+s,face:.10,tol:.075,press:tap},1);
     if(gn>.15)sLine([h(s*.019,.0048,.083),h(s*.0305,.0050,.0805),h(s*.0425,.0038,.070)],n,{k:4,w:.0034*zs,pad:.001*zs,c:[.91,.87,.81],a:.52*gn,id:138+s,face:.22,tol:.055,press:tap},1);}
    if(fc>.32){const ns=fc>.88?1:-sL;sLine([h(ns*.0085,.017,.089),h(ns*.0105,-.002,.096),h(ns*.0110,-.019,.094)],null,{k:1,w:.0060*zs,pad:.002*zs,c:shc,a:.42*pw,id:129,tol:.065,press:tap},1);
     sLine([h(-ns*.0025,.016,.089),h(-ns*.0020,-.002,.097),h(-ns*.0015,-.016,.101)],null,{k:1,w:.0038*zs,pad:.0015*zs,c:hlc,a:.36*pw,id:141,tol:.065,press:tap},1);}
    sLine([h(-.0095,-.024,.094),h(0,-.026,.097),h(.0095,-.024,.094)],F,{k:1,w:.0044*zs,pad:.0016*zs,c:shc,a:.52*pw,id:130,face:.22,tol:.06,press:tap},1);
    if(fc>.42&&gn>.15)sLine(fa.mouth.map(a=>h(a[0],a[1]+.0020,a[2])),F,{k:1,w:.0030*zs,pad:.001*zs,c:[.56,.38,.31],a:.44*gn,id:142,face:.22,tol:.07,press:tap},1);
    sLine([h(-.032,-.064,.044),h(0,-.076,.056),h(.032,-.064,.044)],nrm(add(F,head.U,-.8)),{k:1,w:.0082*zs,pad:.0035*zs,c:shc,a:.34*pw,id:131,face:.12,tol:.07,press:tap},1);}
   for(const s of[1,-1]){const n=nrm(add(F,head.L,s*.75));if(o.who.sweep){const zs=1/((cam.z-head.P[2])*cam.tan),pxH=.25*zs*T.h/2,bw=.0052*zs/U,brp=u=>(1-.34*u)*(.84+.16*Math.sin(u*Math.PI));line3(o,fa.brow.map(a=>h(s*a[0],a[1],a[2])),n,{...E(30+s,bw/S.w),press:brp,tol:.055},1);line3(o,fa.brow.map((a,i)=>h(s*a[0],a[1]+.0028*(1-i*.38),a[2])),n,{...E(30+s*2,bw*.72/S.w),press:brp,tol:.055},.94);if(pxH>105)line3(o,fa.brow.map((a,i)=>h(s*(a[0]+.001),a[1]+.0050*(1-i*.50),a[2])),n,{...E(115+s,bw*.44/S.w),press:brp,tol:.055},.80);}else{line3(o,fa.brow.map(a=>h(s*a[0],a[1],a[2])),n,{...E(30+s,firm(fa.browW*fw,1.05)),press:tap,...(fa.pale&&{c:soft(fa.pale)})},fa.browW>1.5?1:sure(.82,.92));if(fa.browW>1.5)line3(o,fa.brow.map(a=>h(s*a[0],a[1]+.0028,a[2])),n,{...E(30+s*2,fa.browW*.75*fw),press:tap,tol:.05},.92);}
    line3(o,[h(s*.016,.0030,.0830),h(s*.024,.003+.007*fa.arch,.0820),h(s*.035,.003+.0075*fa.arch,.0775),h(s*.0475,.0040-.007*(1-fa.arch),.0650)],n,{...E(33+s,(o.who.sweep?Math.max(fa.lid*fw,.0026/((cam.z-head.P[2])*cam.tan)/U/S.w):firm(fa.lid*fw,1.25))),press:tap,face:.2},o.who.sweep?.95:sure(.85));
    dot3(o,h(s*.0305+fa.gaze[0],.0050+fa.gaze[1]-.0015*far,.0805),fa.iris+(Math.max(fa.iris,2.15*2/T.h*(cam.z-head.P[2])*cam.tan)-fa.iris)*far,n,{...E(100+s,1),g:1,face:.2,tol:.05});
    if(fa.under&&near>.01)line3(o,[h(s*.020,-.0075,.0815),h(s*.032,-.0098,.0765),h(s*.043,-.0072,.0685)],n,{...nd(103+s,.38*fw),press:tap,g:1,face:.25},fa.under*np);}
   if(fc>(o.who.sweep?.48:.62))line3(o,o.who.sweep?[h(-sL*.0065,.018,.089),h(-sL*.0075,-.003,.098),h(-sL*.0100,-.019,.097),h(sL*.002,-.0250,.097)]:[h(-sL*.0075,.012,.092),h(-sL*.0085,-.004,.101),h(-sL*.0115,-.020,.098),h(sL*.002,-.0255,.099)],null,{...E(36,firm((o.who.sweep?.64:.46)*fw,.8)),tol:.055},o.who.sweep?.84:sure(.7,.75)); // from further round, the outline and nostril wing carry the nose
   line3(o,o.who.sweep?[h(sL*.003,-.0245,.098),h(sL*.0125,-.0235,.0925),h(sL*.0155,-.0175,.0895)]:[h(sL*.003,-.0260,.098),h(sL*.0125,-.0245,.0925),h(sL*.0155,-.0185,.0895)],nM,{...E(39,firm((o.who.sweep?.46:.42)*fw,.8)),tol:.055,face:.05},sure(o.who.sweep?.68:.58,.72)); // the wing and underside shadow of the nostril on our side
   if(fa.tache){for(const s of[1,-1])line3(o,[h(s*.002,-.0365,.0925),h(s*.014,-.0395,.0890),h(s*.026,-.0465,.0805)],nrm(add(F,head.L,s*.75)),{...E(37+s*.25,1.0*fw),c:soft(.72),face:-.05,tol:.06},.82);if(fc>.45)line3(o,[h(-.014,-.0495,.0885),h(0,-.0485,.0925),h(.014,-.0495,.0885)],nM,{...E(37,.52*fw),tol:.06},.68);else line3(o,[h(sL*.002,-.0490,.0920),h(sL*.012,-.0495,.0880),h(sL*.023,-.0505,.0810)],nM,{...E(37,.52*fw),tol:.065},.70);}
   else if(fc>.45)line3(o,fa.mouth.map(P),F,{...E(37,firm((fa.lines?.86:.56)*fw,1.25)),press:tap,tol:fa.lines?.08:.055,...(fa.lines&&{taper:0})},fa.lines?.96:sure(.80,.92));else line3(o,fa.lines?[h(sL*.002,-.0465,.0820),h(sL*.012,-.0468,.0775),h(sL*.022,-.0452,.0700)]:[h(sL*.002,-.0495,.0820),h(sL*.013,-.0498,.0775),h(sL*(.025+.006*far),-.0485,.0695-.009*far)],nM,{...E(37,firm((fa.lines?.74:.60)*fw,1.4)),press:tap,tol:.065},sure(.86,.95)); // mouth sits on the skin surface so profile views keep it; under a moustache one quiet shadow line
   if(!fa.tache)line3(o,fa.lines?[h(-.009,-.0550,.079),h(.009,-.0556,.079)]:[h(-.009,-.0595,.0785),h(.009,-.0600,.0785)],F,{...nd(38,(fa.lines?.46:.40)*fw),tol:.05},fa.lines?.54:.30);
   if(!o.who.beard&&fc>.86){const dy=o.who.sweep?.003:0;line3(o,[h(-.031,-.078+dy,.055),h(-.014,-.089+dy,.064),h(.014,-.089+dy,.064),h(.031,-.078+dy,.055)],nrm(add(F,head.U,-.8)),{...nd(109,.48*fw),g:1,face:.25},.42);}
   if(near>.01){if(fa.frown&&fc>.55)line3(o,[h(.0040,.033,.0900),h(.0030,.019,.0915)],F,{...nd(108,.38*fw),c:soft(.44),g:1},fa.frown*np);if(fa.tache)line3(o,[h(-.026,.042,.081),h(0,.0435,.088),h(.026,.042,.081)],F,{...nd(107,.36*fw),c:soft(.48),g:1,press:tap},.40*np);if(fa.lines){line3(o,[h(-.024,.044,.080),h(0,.046,.087),h(.024,.044,.080)],F,{...nd(107,.32*fw),g:1,press:tap,tol:.06},fa.lines*.55*np);line3(o,[h(-.020,.055,.076),h(0,.057,.083),h(.020,.055,.076)],F,{...nd(110,.26*fw),g:1,press:tap,tol:.06},fa.lines*.42*np);line3(o,[h(.003,.025,.090),h(.002,.014,.091)],F,{...nd(108,.32*fw),g:1,tol:.06},fa.lines*.56*np);for(const s of[1,-1]){line3(o,[h(s*.036,-.026,.066),h(s*.042,-.042,.052),h(s*.034,-.058,.044)],nrm(add(F,head.L,s*.85)),{...nd(113+s,.26*fw),g:1,press:tap,face:.18,tol:.065},fa.lines*.44*np);line3(o,[h(s*.045,.003,.064),h(s*.052,.000,.057)],nrm(add(F,head.L,s*.85)),{...nd(143+s,.22*fw),g:1,face:.18,tol:.06},fa.lines*.45*np);}}}}
  if(o.small>.45)for(const s of[1,-1])line3(o,fr?[h(s*.082,.002,-.020),h(s*.080,-.010,-.016),h(s*.077,-.020,-.008)]:[h(s*.079,.018,-.008),h(s*.082,.006,-.020),h(s*.077,-.020,-.008)],mul(head.L,s),E(40+s,.56*fw),.6); // ear
  if(fr&&o.small>.45)for(const[i,q]of FRINGE.entries())line3(o,q.map(P),nrm(add(add(mul(head.L,q[1][0]*8),head.U,.8),F,.3)),{...E(50+i,.45*fw),c:soft(1.26),face:.05,tol:.05},.55); // the fringe, from the parting on her left across the brow
  else if(o.who.bun&&o.small>.45)for(let i=0;i<5;i++){const a=(i/4-.5)*2.1,sx=Math.sin(a),cz=Math.cos(a);line3(o,[h(sx*.078,.058+.032*cz,.055*cz-.010),h(sx*.080,.092+.018*cz,-.030),h(sx*.045,.098,-.086),h(sx*.012,.074,-.118)],nrm(add(add(mul(head.L,sx),head.U,.8),F,-.25)),{...E(50+i,.6),c:W.hair,face:.05,tol:.05},.7);} // pulled back to the knot
  if(o.who.beard&&o.small>.3){for(const[i,x]of[-.022,0,.022].entries()){const q=[h(x,-.074,.092-Math.abs(x)*.5),h(x*.97,-.084,.090-Math.abs(x)*.4),h(x*.9,-.094,.084)],m=pj(q[1]),k=look(m[0],m[1]);if(k>=0&&T.px[k+3]>127&&T.px[k+1]>>4===2)line3(o,q,nrm(add(F,head.U,-.6)),{...E(46+i,.42*fw),c:soft(.76),face:.2},.38);}
   for(const s of[1,-1])for(const[j,q]of[[[s*.042,-.042,.064],[s*.048,-.056,.058],[s*.044,-.070,.052]],[[s*.060,-.034,.044],[s*.063,-.048,.038],[s*.058,-.062,.034]]].entries()){const p3=q.map(P),m=pj(p3[1]),k=look(m[0],m[1]);if(k>=0&&T.px[k+3]>127&&T.px[k+1]>>4===2)line3(o,p3,nrm(add(mul(head.L,s),F,.4)),{...E(54+j*2+(s>0?1:0),.40*fw),c:soft(.78),face:.15,tol:.05},.36);} /* cheek-beard texture on beard pixels only */
   for(const s of[1,-1]){const p3=[h(s*.036,.078,.044),h(s*.052,.082,.008),h(s*.054,.068,-.036)],m=pj(p3[1]),k=look(m[0],m[1]);if(k>=0&&T.px[k+3]>127&&T.px[k+1]>>4===2)line3(o,p3,nrm(add(add(mul(head.L,s),head.U,.9),F,.2)),{...E(43+s,.40*fw),c:soft(.78),face:.05,tol:.05},.36);}} /* brushed-back hair texture on hair pixels only */
  if(o.who.sweep&&o.small>.3){const zs=1/((cam.z-head.P[2])*cam.tan),pxH=.25*zs*T.h/2,gn=sstep(50,105,pxH),shc=o.who.flesh[0].map((v,i)=>v*.78+o.who.flesh[1][i]*.22),dkH=[.39,.41,.45],hiH=[.93,.94,.92],lnH=[.22,.24,.28];
   const okM=(x,y,mat)=>{const k=look(x,y);return k>=0&&T.px[k+3]>127&&(T.px[k+1]>>4)===mat;};
   const mLine=(pts,n,st,p0,mat)=>{if(n&&dot(n,nrm(sub(EYE(),pts[pts.length>>1])))<(st.face??.12))return;const q=pts.map(pj),c=[];for(let i=0;i<q.length-1;i++)for(let k=0;k<4;k++){const u=k/4,I=[i-1,i,i+1,i+2].map(j=>q[clamp(j,0,q.length-1)]),u2=u*u,u3=u2*u,w=[-.5*u3+u2-.5*u,1.5*u3-2.5*u2+1,-1.5*u3+2*u2+.5*u,.5*u3-.5*u2];c.push([0,1,2].map(j=>w[0]*I[0][j]+w[1]*I[1][j]+w[2]*I[2][j]+w[3]*I[3][j]));}c.push(q[q.length-1]);let r=[];const pd=st.pad??0,end=()=>{if(r.length>1)mark(r,{k:st.k,w:st.w,c:st.c,a:st.a,seed:st.id*13,taper:st.taper,flat:st.flat});r=[];};for(let i=0;i<c.length;i++){const v=c[i];if(!seen(v,st.tol??.065,1)||!okM(v[0],v[1],mat)||(pd>0&&(!okM(v[0]+pd,v[1],mat)||!okM(v[0]-pd,v[1],mat)||!okM(v[0],v[1]+pd,mat)||!okM(v[0],v[1]-pd,mat)))){end();continue;}r.push([v[0],v[1],p0*(st.press?st.press(i/(c.length-1)):1)]);}end();};
   for(const[i,q]of SWEEP.dk.entries()){const sb=i===4||i===5,ww=(i<4?.010:sb?.0045:i<8?.011:.009)*zs;mLine(q.map(P),null,{k:1,w:ww,pad:sb?0:ww*.35,c:dkH,a:(i<4?.38:sb?.52:i<8?.36:.32),id:50+i,tol:.085,press:tap},1,2);}
   for(const[i,q]of SWEEP.hi.entries()){const ww=(i<3?.011:.0085)*zs;mLine(q.map(P),null,{k:1,w:ww,pad:ww*.35,c:hiH,a:(i<3?.70:.54),id:60+i,tol:.085,press:tap},1,2);}
   for(const[i,q]of SWEEP.ln.entries())mLine(q.map(P),nrm(add(add(mul(head.L,q[1][0]*6),head.U,.85),F,.25)),{k:0,w:Math.min(S.w*.40*fw*U,.0026*zs),c:lnH,a:(i<6?.76:i<10?.62:.52),id:70+i,face:-.22,tol:.085,press:tap},1,2);
   if(fc>-.25)for(const s of[1,-1]){const n=nrm(add(F,head.L,s*.75));
     mLine([h(s*.017,-.020,.085),h(s*.026,-.041,.074),h(s*.022,-.058,.065)],n,{k:0,w:Math.min(S.w*.30*fw*U,.0021*zs),c:S.f??S.c,a:S.a*(.18+.54*gn),id:111+s,face:.18,tol:.065,press:tap},1,0);
     if(gn>.10)mLine([h(s*.017,.0092,.083),h(s*.030,.0112,.079),h(s*.043,.0070,.069)],n,{k:0,w:Math.min(S.w*.28*fw*U,.0019*zs),c:S.f??S.c,a:S.a*.58*gn,id:126+s,face:.25,tol:.055,press:tap},1,0);
     if(gn>.10)mLine([h(s*.021,-.0015,.082),h(s*.031,-.0022,.079),h(s*.042,-.0005,.070)],n,{k:0,w:Math.min(S.w*.22*fw*U,.0015*zs),c:shc,a:.62*gn,id:132+s,face:.25,tol:.055,press:tap},1,0);}} /* swept hair shading/strands and Casimir's facial structure */
  if(o.who.bun)line3(o,[h(.030,.080,-.150),h(-.012,.103,-.150),h(-.034,.066,-.156)],mul(F,-1),{...E(58,.6),c:W.hair,face:-.6,tol:.06},.7);}
  const C=(x,y,z)=>at(chest.P,chest.L,chest.U,chest.F,x,y,z),H=(x,y,z)=>at(hips.P,hips.L,hips.U,hips.F,x,y,z),cB=mul(chest.F,-1);
  if(CLOTH&&o.small>.3)garment(o,E);if(o.who.wear[0]>.3&&o.who.wear[0]<.8&&!o.who.tunic&&o.small>.3){const F=chest.F,C=(x,y,z)=>at(chest.P,chest.L,chest.U,F,x,y,z);for(const s of[1,-1])line3(o,[C(s*.050,.068,.020),C(s*.026,.044,.060),C(0,.020,.082)],nrm(add(F,chest.U,.4)),{...E(174+s,.85),tol:.09,g:0},.7);line3(o,[C(0,.022,.080),C(0,-.06,.108)],F,{...E(176,.6),tol:.09,g:0},.55);} // a collar, and where it buttons
  if(o.small<.45)return;const cov=ON.coat>.6,bare=o.who.wear[0]<.02&&!cov;if(bare||o.who.tunic?.[0]<0&&!cov)for(const s of[1,-1]){line3(o,[C(s*.022,-.006,.064),C(s*.050,.006,.064),C(s*.092,.010,.050)],chest.F,E(60+s,bare?.7:.42),bare?.55:.36);            // collarbones
   if(bare)line3(o,[C(s*.052,-.035,-.098),C(s*.050,-.090,-.108),C(s*.066,-.142,-.104),C(s*.098,-.128,-.088)],cB,E(63+s,.9),.62);}          // shoulder blades
  if(!cov)line3(o,[C(0,.010,-.075),C(.002,-.09,-.098),mix3(C(0,-.19,-.10),H(0,.16,-.085),.5),H(0,.06,-.10)],cB,{...E(66,1.05),press:u=>.45+.5*u},.75); // the back's long line
  if(bare)line3(o,[C(0,-.055,.068),C(0,-.03,.064)],chest.F,E(67,.6),.4);
  for(const G of[6,7]){if(o.who.wear[1]>.8||cov)continue;const g=GR[G][0],kn=pA_(g+2),kf=pC_(g+2),u=nrm(sub(pB_(g),pA_(g))),c=nrm(sub(pB_(g+3),pA_(g+3))),sF=pC_(g+3),lat=cross(sF,c),K=pB_(g),A=pB_(g+3),tF=pC_(g);
   line3(o,[at(kn,lat,u,kf,.024,-.018,.018),at(kn,lat,u,kf,.027,.022,.014),at(kn,lat,u,kf,.006,.044,.018),at(kn,lat,u,kf,-.017,.036,.016)],kf,{...E(70+G,.95),tol:.06,face:.3},.72);      // under the kneecap
   const L=len(sub(A,K)),Q=(t,x,z)=>at(K,c,lat,sF,L*t,x,z);line3(o,[Q(.20,.004,.040),Q(.45,.002,.036),Q(.72,0,.028)],sF,{...E(74+G,.6),face:.45},.42);                               // shin
   line3(o,[Q(.30,.004,-.052),Q(.47,.006,-.044),Q(.54,.018,-.034)],mul(sF,-1),{...E(78+G,.8),face:.25},o.who.wear[1]>.8?0:.62);line3(o,[Q(.74,.009,-.028),Q(.96,.010,-.034)],mul(sF,-1),{...E(82+G,.7),face:.2},.6); // calf, Achilles
   line3(o,[add(add(K,tF,-.040),lat,.026),add(K,tF,-.036),add(add(K,tF,-.040),lat,-.024)],mul(add(tF,sF),-.5),{...E(86+G,.8),face:.2},.6);                                                // the fold behind the knee
   const e=GR[G][1]-5;if(!ON.shoes)for(let i=0;i<4;i++){const a=mix3(pA_(e+i),pA_(e+i+1),.5),b=mix3(pB_(e+i),pB_(e+i+1),.5),n=pC_(e+i);line3(o,[add(a,n,.007),add(b,n,.004)],null,{...E(90+G*5+i,.45),tol:.02,on:0,g:G+2},.6);}}
  for(const G of[2,4]){if(cov||o.who.wear[0]>.3)continue;const g=GR[G][0],e=pA_(g+4),n=nrm(sub(e,pA_(g+5))),f=nrm(sub(pB_(g+5),pA_(g+5))),x=cross(n,f);line3(o,[at(e,x,f,n,.012,-.010,.014),at(e,x,f,n,0,.012,.017),at(e,x,f,n,-.012,-.004,.014)],n,{...E(140+G,.8),tol:.05,face:.3},.62);}}

// where the cloth is pulled: from the opposite hip to a knee that comes forward, down from the seat behind a leg that is left behind, and round the waist
// when the shoulders turn against the hips. Every end is a place on the cloth, so the lines go where it goes
function coatFolds(o,Q,m,e){const F=hips.F,on=(r,j)=>{const a=clamp(r,0,CR-1),R=Math.min(CR-2,Math.floor(a)),n=CA-1,J=((j%n)+n)%n,i=Math.floor(J),u=J-i,v=a-R;return mix3(mix3(Q[R][i],Q[R][i+1],u),mix3(Q[R+1][i],Q[R+1][i+1],u),v);},run=(a,b,bow)=>[0,.25,.5,.75,1].map(t=>on(lerp(a[0],b[0],t),lerp(a[1],b[1],t)+bow*Math.sin(t*Math.PI)));
  for(const[G,s]of[[6,1],[7,-1]]){const g=GR[G][0],d=dot(nrm(sub(pB_(g),pA_(g))),F),f=clamp(d*2.2,0,1),b=clamp(-d*2.6,0,1);
    line3(o,run([3-.6*f,m+s*lerp(4.6,1.2,f)],[lerp(7.4,6.2,f),m+s*lerp(5.4,3.4,f)],s*.7),null,{...e(157+(s>0?0:1),1.35),tol:.022},.62+.30*f);   // over the thigh
    line3(o,run([2.5,m+s*(8.6+1.2*b)],[lerp(7.6,8.8,b),m+s*(9.4-1.4*b)],-s*.8),null,{...e(190+(s>0?0:1),1.35),tol:.022},.62+.28*b);}               // behind it
  const tw=dot(chest.F,hips.L)-dot(chest.L,hips.F),s=tw>0?1:-1,k=clamp(Math.abs(tw)*2.4,0,1);line3(o,run([.15,m-s*(6.2-k)],[2.1,m-s*(3.6-4*k)],s*.4),null,{...e(192,1.2),tol:.022},.55+.35*k);}
// the few lines a coat or an apron is made of: where it closes, the lapel, a pocket, the strings
function garment(o,E){const Q=CLOTH.Q,m=(CA-1)/2,e=(id,w)=>({...E(id,w),tol:.05,on:0,g:0,once:1}),col=j=>Q.map(r=>r[j]),C=(x,y,z)=>at(chest.P,chest.L,chest.U,chest.F,x,y,z),gt=o.who.girth[0];
  if(CLOTH.kind===1){if(CLOTH.held>.3){line3(o,col(4),null,e(150,.7),.55);line3(o,col(17),null,e(151,.7),.5);return;}const c=col(m),n=chest.F;line3(o,[C(.010,.030,.070),C(.006,-.03,.105),...c],null,{...e(152,.95)},.72);line3(o,[C(.050,.052,.030),C(.040,.0,.085),C(.010,-.055,.112)],n,e(153,.85),.66);line3(o,[C(-.050,.052,.030),C(-.040,.0,.085),C(.004,-.055,.112)],n,e(154,.85),.66);
    for(const j of[m-5,m+5]){const a=mix3(Q[2][j-1],Q[3][j-1],.7),b=mix3(Q[2][j+1],Q[3][j+1],.45);line3(o,[a,mix3(a,b,.5),b],null,e(155+(j>m?1:0),1),.7);}coatFolds(o,Q,m,e);}
  else{const w=Q[1];line3(o,w,null,e(160,.8),.6);for(const s of[1,-1]){const t=Q[0][s>0?CA-1:0];const sp=[t,mix3(t,C(s*.074,.066,.02),.55).map((v,i)=>v+chest.F[i]*.022),C(s*.074,.066,.005)];line3(o,sp,null,{...e(161+s,1),k:4,w:5*o.small*gt,c:o.who.over[1],a:1,taper:0,tol:.2,wob:.3},1);line3(o,sp.map(p=>add(p,chest.L,s*.014)),null,{...e(181+s,.8),tol:.2},.6);line3(o,sp.map(p=>add(p,chest.L,-s*.014)),null,{...e(184+s,.8),tol:.2},.6);line3(o,[C(s*.05,.070,-.055),C(s*.02,-.05,-.086*gt),C(-s*.078*gt,-.20,-.074*gt),w[s>0?0:CA-1]],mul(chest.F,-1),{...e(164+s,1.1),on:1,tol:.08},.7);line3(o,[w[s>0?CA-1:0],at(hips.P,hips.L,hips.U,hips.F,0,.10,-.088*gt)],mul(hips.F,-1),{...e(167+s,1.1),on:1,tol:.08},.7);}
    const a=mix3(Q[2][m-4],Q[3][m-4],.2),b=mix3(Q[2][m+4],Q[3][m+4],.2);line3(o,[a,mix3(Q[2][m],Q[3][m],.3),b],null,e(170,.85),.6);line3(o,col(m-7).slice(3),null,e(171,.6),.4);line3(o,col(m+6).slice(4),null,e(172,.6),.4);}}
// --- oil: the figure is a few hundred loaded strokes, dark to light, and the ground is cut back in around it ---
let dabs=null;
function oilTable(){if(dabs)return;dabs=[];let s=77;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};for(let i=0;i<NP;i++){const z=uLR[i*4+2],mn=uLR[i*4+3]>7;if(mn||z>=3&&z<=5||z===7||z===11||z===12)continue;const r=(uA[i*4+3]+uD[i*4+3])/2,l=Math.hypot(uB[i*4],uB[i*4+1],uB[i*4+2]),n=Math.max(4,Math.round((l+r)*r*6.28*(z===6?2300:1250)));for(let k=0;k<n;k++)dabs.push([i,R(),R()*6.283,R(),R(),R()]);}}
function dab(o){oilTable();const Q=[],px=T.px,eye=EYE(),W=o.who,HA=[.65,1,1.5].map(k=>W.hair.map(v=>v*k));for(const[i,h,an,a,b,c]of dabs){const P0=pA_(i),B=[uB[i*4],uB[i*4+1],uB[i*4+2]],bl=len(B),ax=bl>1e-4?mul(B,1/bl):[0,1,0],n=pC_(i),m=cross(ax,n),r=lerp(uA[i*4+3],uD[i*4+3],h),fl=1+uC[i*4+3],cs=Math.cos(an),sn=Math.sin(an);
   const N=nrm(add(mul(n,cs*fl),m,sn)),P=add(add(add(P0,B,h),n,cs*r/fl),m,sn*r),f=dot(N,nrm(sub(eye,P)));if(f<.22)continue;const q=pj(P);if(!seen(q,.05))continue;const k=look(q[0],q[1]);if(k<0||px[k+3]<128)continue;
   const g=px[k+1]&15,mt=px[k+1]>>4,ow=o.ow[g];if(jh(a*91,b*17)<o.ab[g]*1.05||ow>.1&&jn((q[0]-o.an[0])*4,(q[1]-o.an[1])*4+Math.floor(o.seed/3)*.7)<ow*.42)continue;
   const tone=px[k]/255+(c-.5)*(.08+ow*.4),lv=tone<.24?0:tone<.54?1:2,co=(mt===1?W.cloth:mt===2?HA:mt===3?W.shirt:mt===4?W.over:mt===5?W.shoe:W.flesh)[lv];
   const wd=clamp(r*.60,.012,.036)*(g===1?.62:1)*(.75+.6*b),L=wd*(g===1?1.7:2.6+1.8*c),t=nrm(add(mul(ax,a>.12?1:.35),cross(N,ax),(b-.5)*.8+(jh(a*33,o.seed)-.5)*.3)),z=1/(q[2]*cam.tan);
   const own=e=>{const u=look(e[0],e[1]);return u>=0&&T.px[u+3]>127&&(T.px[u+1]&15)===g&&(T.px[u+1])===mt;};let e0=pj(add(P,t,-L)),e1=pj(add(P,t,L));for(let k=0;k<3;k++){if(!own(e0))e0=mix3(q,e0,.62);if(!own(e1))e1=mix3(q,e1,.62);}const bow=(c-.5)*.35*wd*z,dx=e1[0]-e0[0],dy=e1[1]-e0[1],l=Math.hypot(dx,dy)||1,w=wd*z*(.45+.55*f);Q.push([lv+a*1.7+(mt===2?1.5:0)+clamp((zRef-q[2])*22,-5,5)+(g>1&&q[2]<zRef-.12?3:0),[[e0[0],e0[1],1],[q[0]-dy/l*bow,q[1]+dx/l*bow,1],[e1[0],e1[1],.9]],w,co,a*40]);}
  Q.sort((x,y)=>x[0]-y[0]);for(const[,p,w,c,sd]of Q)mark(p,{k:1,w,c,a:.97,seed:sd,flat:1});}
function cutIn(o){o.chains.forEach((ch,ci)=>{if(ch.kind)return;const s=ch.s,g=ch.g;for(let i=4;i<s.length-30;i+=24){if(!g[i][5]||o.ab[g[i][2]]>.3||g[i+8]&&!g[i+8][5]||g[i][2]===3||g[i][2]===5||g[i][2]===1&&jh(i,ci)>.4)continue;const x=s[i][0]-o.an[0],y=s[i][1]-o.an[1];if(jn(x*4+3,y*4)<.55)continue;const w=(9+9*jh(ci,i))*U,pts=[];for(let k=0;k<14+14*jh(ci,i+2)&&i+k<s.length;k+=2){const e=g[i+k];if(!e[5])break;const d=w*(.86+.12*jn(k*.3+o.seed,ci+i));pts.push([s[i+k][0]+e[0]*d,s[i+k][1]+e[1]*d,1]);}
   if(pts.length<3)continue;const b=jh(ci,i+5);mark(pts,{k:1,w,c:D.field[0].map(v=>v*(.97+.06*b)),a:.96,seed:b*30,flat:1});}});}

// every mark of the figure, in the order a hand would put them down
function strokesFor(o,lk){const ink=o.ink,dk=(o.paint??1)>.5?[.075,.072,.082]:ink,wl=o.who.line*o.nib*(.55+.45*o.small);
  if(lk===0){const S={k:0,w:3.3*wl,c:ink,a:.97};if(o.paint>.5)hatch(o,{th:.98,gap:.0185,t:.24,min:.026,w:1.7*wl,k:0,c:o.who.flesh[0].map(v=>v*.35),a:.85});contour({...o,style:{...S,in:dk,restate:0,wob:1.1,base:lerp(.62,.20,o.paint),...(o.paint<.9?{lift:.10}:{})}});features(o,{...S,c:dk,f:[.075,.072,.082],w:2.6*wl},{hair:lum(o.who.hair)>.5?o.who.hair.map(v=>v*.45):o.who.hair.map(v=>Math.min(1,v*1.6+.22))});hands(o,{...S,c:dk,w:3.0*wl});}
  else if(lk===1){const c=[.085,.05,.075],S={k:0,w:3*wl,c,a:.92};if(o.paint>.6)dab(o),hands(o,S,{pick:t=>o.who.flesh[t<.24?0:t<.54?1:2]});if(o.paint>.9&&!stage.transparent)cutIn(o);contour({...o,style:{...S,base:.02,lift:.44,wob:1.3}});features(o,S,{hair:lum(o.who.hair)>.5?o.who.hair.map(v=>v*.45):o.who.hair.map(v=>Math.min(1,v*1.5+.1))});hands(o,{...S,a:.85});}
  else{const c=o.ink[0]>.5?o.ink:[.10,.085,.17],S={k:0,w:1.75*wl,c,a:.95};contour({...o,style:{...S,base:.38,lift:.20,wob:1.5}});features(o,{...S,w:2.2*wl},{hair:[.86,.46,.43]});hands(o,{...S,w:2.1*wl});}
  let m=0;for(const v of o.ow)m=Math.max(m,v);if(m>.12){ // where she is not sure, it has been rubbed and gone over
    const ps=[];for(let i=0;i<NF;i++)if(o.ow[BPART[i]]>.12)ps.push(i);const L=scrBones();for(let i=0;i<Math.min(9,Math.round(m*.7*ps.length+1));i++){const e=Math.floor(o.seed/3)*7+i,k=ps[Math.floor(jh(e,1)*ps.length)],u=jh(e,2),w0=o.ow[BPART[k]],x=lerp(L[k*4],L[k*4+2],u),y=lerp(L[k*4+1],L[k*4+3],u),a=.5+jh(e,3)*1.1,l=.04+.12*jh(e,4),w=(6+14*jh(e,5))*U*(.6+w0*.7),c=Math.cos(a),s=Math.sin(a);if(jh(e,6)>w0*1.1)continue;mark([[x-c*l,y-s*l,1],[x+c*l,y+s*l,1]],{erase:1,k:1,w:w*1.1,c:[1,1,1],a:1,seed:e%50,flat:1});}
    contour({...o,seed:o.seed+90,style:{k:0,w:(lk===2?1.4:2.2)*wl,c:lk===1?[.085,.05,.075]:ink,in:lk===1?[.085,.05,.075]:dk,a:.75,base:.2,lift:.30,wob:2.2,only:(g,key)=>o.ow[g]>.12&&key<.35+o.ow[g]*.6}});}}
const scrBones=()=>{const p=restCur,o=new Float32Array(NF*4);bones(p,cam,o);return o;};let restCur=null;
function lineOnly(o,f){const wl=o.who.line*(.6+.4*o.small)*(f.weight??1),S={k:0,w:2.6*wl,c:f.ink?hex(f.ink):o.ink,a:.9};contour({...o,style:{...S,base:.62,lift:.10,wob:1.1}});if(!f.bare){features(o,{...S,w:2.1*wl},{hair:S.c});hands(o,{...S,w:2.2*wl});}}


// ---------- the stage ----------
// the walked figure's wash: how much darker away from the light, how uneven, how much darker towards the floor, how much pigment at the edge (the last two are off: they muddied bare feet and outlined nothing). It is laid only where the stage asks for it: setStage({wash:true}), or four numbers of its own; without it the tone is flat
const WASH=[.13,.11,0,0];
let stage={},stageKey='';const setStage=s=>{stage=s||{};stageKey='';};
// what a stage manager would rule, in pencil, and carry past the corners; and pieces of pink tape
function ruleStage(view){const g=stage.ground??GROUNDS.plain,a=Array.isArray(g)?g:[g,g],key=JSON.stringify([stage,cam]);D.field=a.map(hex);D.split=0;if(key===stageKey)return;stageKey=key;wipeClean(T.gnd);nv=0;batches=[];
  if(stage.transparent&&!stage.lines&&!stage.tape&&!stage.pairs){return;}const dark=lum(D.field[0])<.30,ink=dark?[.80,.77,.70]:[.16,.16,.18],P=(x,z)=>{const q=pj([x,0,z]);return[q[0],q[1]];};
  const rule=(p,q,sd,w=1.5)=>{const n=14,L=[];for(let i=0;i<=n;i++){const u=i/n;L.push([lerp(p[0],q[0],u),lerp(p[1],q[1],u),.62-.22*u]);}mark(L,{k:0,w:w*U,c:ink,a:.8,seed:sd,taper:0});}; // pressed at the start, lighter as the arm runs out
  const lines=stage.lines??['floor'],W=stage.wide??2.9,B=-2.3,F=1.4;
  if(lines.includes('floor')){const y=P(0,B)[1];rule([-cam.aspect*.985,y],[cam.aspect*.985,y],3,1.8);}
  if(lines.includes('centre')){const p=P(0,B-.02),q=P(0,B+.75);rule([p[0],p[1]+.03],q,5);}
  if(lines.includes('wings'))for(const s of[-1,1]){const p=P(s*W,B),q=P(s*W*.985,F);rule([p[0]-(q[0]-p[0])*.06,p[1]-(q[1]-p[1])*.10],[q[0]+(q[0]-p[0])*.05,q[1]+(q[1]-p[1])*.05],7+s);}
  for(const[i,t]of(stage.tape??[]).entries()){const c=Math.cos((t.turn??0)*Math.PI/180),s=Math.sin((t.turn??0)*Math.PI/180),l=(t.long??.22)/2,z=cam.z-t.z,w=.024/z/cam.tan;const p=P(t.x-c*l,t.z-s*l),q=P(t.x+c*l,t.z+s*l);mark([[...p,1],[(p[0]+q[0])/2,(p[1]+q[1])/2,1],[...q,1]],{k:4,w:w*(.45+.55*Math.abs(s)),c:hex('#d98a94'),a:.95,seed:i*3+1,flat:1});}
  for(const[i,t]of[...(stage.pairs??[])].sort((a,b)=>a.z-b.z).entries())for(const e of[-1,1])patten(t,e,i*7+e,ink);
  flush(T.gnd,view);}
// a wooden shoe on two blocks, left standing. turn: 0 toes to the audience, 90 toes to audience right
function patten(t,e,sd,ink){const a=(t.turn??0)*Math.PI/180,f=[Math.sin(a),0,Math.cos(a)],r=[f[2],0,-f[0]],o=[t.x+r[0]*e*.062+f[0]*e*.012,0,t.z+r[2]*e*.062+f[2]*e*.012],P=(u,y,v=0)=>{const q=pj(add(add(add(o,f,u),r,v),[0,1,0],y));return[q[0],q[1],1];},z=1/((cam.z-o[2])*cam.tan),W=.042*z,al=hex('#a4683c'),dk=hex('#5d3a24'),L={k:0,w:1.5*U,c:ink[0]>.5?[.11,.09,.08]:ink,a:.95,taper:0},
   box=(u0,u1,v,y0,y1)=>[[u0,-v],[u1,-v],[u1,v],[u0,v]].flatMap(([u,w])=>[P(u,y0,w),P(u,y1,w)]),fill=(p,c,s)=>{let x0=9,x1=-9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);}const H=hullOf(p),n=7,up=[],yy=x=>{let lo=9,hi=-9;for(let i=0;i<H.length;i++){const a=H[i],b=H[(i+1)%H.length];if((a[0]-x)*(b[0]-x)<=0&&a[0]!==b[0]){const y=lerp(a[1],b[1],(x-a[0])/(b[0]-a[0]));lo=Math.min(lo,y);hi=Math.max(hi,y);}}return[lo,hi];};let w=0;for(let i=0;i<=n;i++){const x=lerp(x0+1e-4,x1-1e-4,i/n),[lo,hi]=yy(x);up.push([x,(lo+hi)/2,1,(hi-lo)/2]);w=1;}mark(up,{k:4,w,c,a:1,seed:s,flat:1});mark([...H,H[0]].map(q=>[q[0],q[1],.7]),L);};
  for(const[u0,u1]of[[-.095,-.055],[.045,.09]])fill(box(u0,u1,.036,0,.062),dk,sd);fill(box(-.13,.135,.043,.062,.085),al,sd+1);
  mark([P(.02,.085,-.043),P(.028,.135,-.022),P(.028,.140,.022),P(.02,.085,.043)],{k:0,w:4.2*U*Math.max(.6,W*14),c:hex('#6e4128'),a:1,seed:sd,taper:0});}
const hullOf=p=>{const s=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),h=q=>{const o=[];for(const v of q){while(o.length>1&&(o[o.length-1][0]-o[o.length-2][0])*(v[1]-o[o.length-2][1])-(o[o.length-1][1]-o[o.length-2][1])*(v[0]-o[o.length-2][0])<=0)o.pop();o.push(v);}o.pop();return o;};return h(s).concat(h(s.reverse()));};

// ---------- one figure ----------
const FRr=[.10,.09,.05,.05,.07,.09,.045,.035,.03,.045,.035,.03,.07,.05,.04,.07,.05,.04],FA=new Float32Array(NF*4),FV=new Float32Array(NF*4),FR=new Float32Array(NF*2);
const swap=s=>{T.g=s.g;T.m=s.m;T.px=s.px;[RX,RY,RW,RH]=s.r;};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function carriage(q){const o=q.slice(),g=n=>{const i=J[n]*3;return[o[i],o[i+1],o[i+2]];},set=(n,v)=>o.set(v,J[n]*3),pel=g('pelvis'),ch=g('chest'),hd=g('head'),ls=g('lShoulder'),rs=g('rShoulder'),up=sstep(.72,.84,pel[1])*sstep(.82,.94,nrm(sub(ch,pel))[1])*sstep(.52,.66,hd[1]-pel[1]);if(up<.01)return o;const pU=nrm(sub(ch,pel)),sL=nrm(sub(ls,rs)),F=nrm(cross(sL,pU)),mv=(n,d)=>set(n,add(g(n),d)),sh=add(mul(F,-.010*up),[0,.008*up,0]),hn=add(mul(F,-.013*up),[0,.011*up,0]);mv('chest',add(mul(F,-.008*up),[0,.006*up,0]));mv('lShoulder',add(sh,sL,.011*up));mv('rShoulder',add(sh,sL,-.011*up));mv('neck',add(mul(F,-.011*up),[0,.009*up,0]));for(const n of['head','nose','lEar','rEar'])if(J[n]*3<o.length)mv(n,hn);const hd2=g('head'),d=sub(g('nose'),hd2),hL=nrm(cross([0,1,0],d)),al=.095*up,c=Math.cos(al),s=Math.sin(al),u=nrm(cross(d,hL)),dl=len(d),df=dot(d,nrm(d)),du=0;set('nose',add(add(hd2,d,c),u,dl*s));const st=up*sstep(.36,.20,len(sub(g('lAnkle'),g('rAnkle'))));if(st>.01)for(const k of['l','r']){const h0=g(k+'Hip'),kn=g(k+'Knee'),an=g(k+'Ankle'),mid=mix3(h0,an,.505),offK=dot(sub(kn,mid),F);if(offK>0)set(k+'Knee',add(kn,F,-offK*.45*st));}return o;}
function sit(pose,who,set,on,mem){const t0=now();WHO=who;ON=on;ROLL=pose.roll;FING=pose.fingers;V2=pose.q.length>=96;buildBody(pose.q);packBody();CLOTH=hang(mem);gl.bindBuffer(gl.UNIFORM_BUFFER,ubo);gl.bindBufferBase(gl.UNIFORM_BUFFER,0,ubo);gl.bufferSubData(gl.UNIFORM_BUFFER,0,BODY);const zr=cam.z-hips.P[2];
  gl.disable(gl.BLEND);use(D.guide,{uGV,uGL,JN:uJN,uCam:[cam.x,cam.y,cam.z,cam.tan],uView:[cam.aspect,cam.shift,0,0],uH:GH,uKey:KEY,uKX:KX,uKY:KY,hP:head.P,hL:head.L,hU:head.U,hF:head.F,cP:chest.P,cL:chest.L,cU:chest.U,cF:chest.F,uNape:chest.N,uFold:chest.fold,pP:hips.P,pL:hips.L,pF:hips.F,uZ:zr,uWear:[...who.wear,who.beard?1:0],uFringe:who.fringe??[1,0,1,0],uTemple:who.temple??1,...cover()});gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.ALWAYS);draw(set.g);if(CLOTH)drape(set.g,zr);gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.FRAMEBUFFER,set.g.fb);gl.readBuffer(gl.COLOR_ATTACHMENT0);
  // the shader leaves everything outside the groups' boxes bare, and what hangs is a mesh whose corners are known, so that rectangle (and two pixels round it) is all there is to read back
  let x0=9,x1=-9,y0=9,y1=-9;for(let g=0;g<NG;g++){x0=Math.min(x0,uGV[g*4]-uGV[g*4+2]);x1=Math.max(x1,uGV[g*4]+uGV[g*4+2]);y0=Math.min(y0,uGV[g*4+1]-uGV[g*4+3]);y1=Math.max(y1,uGV[g*4+1]+uGV[g*4+3]);}if(CLOTH)for(const row of CLOTH.Q)for(const p of row){const z=cam.z-p[2];if(z>1e-3){const x=(p[0]-cam.x)/z,y=(p[1]-cam.y)/z;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
  const ax=cam.aspect*cam.tan,X0=clamp(Math.floor((x0/ax*.5+.5)*T.gw)-2,0,T.gw-1),X1=clamp(Math.ceil((x1/ax*.5+.5)*T.gw)+2,X0+1,T.gw),Y0=clamp(Math.floor(((y0-cam.shift)/cam.tan*.5+.5)*GH)-2,0,GH-1),Y1=clamp(Math.ceil(((y1-cam.shift)/cam.tan*.5+.5)*GH)+2,Y0+1,GH);
  ms.sit+=now()-t0;
  return{q:pose.q.slice(),z:zr,cam:{...cam},body:[uA,uB,uC,uD,uLR,uGV].map(a=>a.slice()),parts:[head,chest,hips].map(o=>({...o})),who,on,cloth:CLOTH,rect:[X0,Y0,X1-X0,Y1-Y0]};}
function recall(h){restCur=h.q;[uA,uB,uC,uD,uLR,uGV].forEach((a,i)=>a.set(h.body[i]));[head,chest,hips].forEach((o,i)=>Object.assign(o,h.parts[i]));zRef=h.z;WHO=h.who;ON=h.on;CLOTH=h.cloth;}
const readNow=(set,r)=>{const t0=now();set.r=r;gl.readPixels(r[0],r[1],r[2],r[3],gl.RGBA,gl.UNSIGNED_BYTE,set.px);ms.read+=now()-t0;};
// doubt, part by part: {part:{level,kind,dir}} on top of one overall level, which is "gone over again"
function doubts(f){const ab=new Float32Array(10),ow=new Float32Array(10).fill(clamp(f.memory??0,0,1)),wipes=[],echo=new Set();for(const k in f.doubt||{}){const d=f.doubt[k],i=PARTS.indexOf(k),l=clamp(d.level??0,0,1);if(i<0||!l)continue;if(d.kind==='absent')ab[i]=l;else if(d.kind==='wiped')wipes.push({i,l,dir:d.dir??0});else if(d.kind==='contradicted')echo.add(i);else ow[i]=Math.max(ow[i],l);}return{ab,ow,wipes,echo};}
function info(h,seed,f,d){const c=h.cam,pel=pj(hips.P);let x0=9,x1=-9,y0=9,y1=-9;for(let g=0;g<NG;g++){x0=Math.min(x0,uGV[g*4]-uGV[g*4+2]);x1=Math.max(x1,uGV[g*4]+uGV[g*4+2]);y0=Math.min(y0,uGV[g*4+1]-uGV[g*4+3]);y1=Math.max(y1,uGV[g*4+1]+uGV[g*4+3]);}
  const fg=lum((D.field||[[.5,.5,.5]])[0]),t0=now(),chains=trace();ms.trace+=now()-t0;return{chains,seed,an:[pel[0],pel[1]],box:[x0/c.tan,x1/c.tan,(y0-c.shift)/c.tan,(y1-c.shift)/c.tan],ab:d.ab,ow:d.ow,ink:fg<.27?[.70,.66,.58]:[.075,.072,.082],small:clamp((y1-y0)/c.tan/1.2,.25,1),who:h.who,nib:f.nib??1,paint:f.paint??1};}
function bones(q,c,out,o=0){const s={...cam};Object.assign(cam,c);for(let i=0;i<NF;i++){const p0=scr(q,BONES[i][0]),p1=scr(q,BONES[i][1]);out[i*4]=p0[0];out[i*4+1]=p0[1];out[i*4+2]=p1[0];out[i*4+3]=p1[1];}Object.assign(cam,s);}
const HB=new Float32Array(NF*4),jumped=(S,h)=>!S.drawn||S.held&&!same(S.held.cam,h.cam)&&Math.abs(S.held.cam.tan-h.cam.tan)>1e-4;
function put(S,h,seed,f,cad){const t0=now(),a=ms.sit+ms.read;put_(S,h,seed,f,cad);ms.put+=now()-t0-(ms.sit+ms.read-a);} // an echo sits and is read back inside: that time is already counted
// the soft copy of the shape is made from 440 rows whatever the guide: a finer one is brought down to that first, so that none of its rows and columns is passed over
function soften(){let src=T.m;if(T.sh){use(D.blur,{uT0:T.m,uD:[0,0]});draw(T.sh);src=T.sh;}use(D.blur,{uT0:src,uD:[2.2*GS/T.gw,0]});draw(T.s0);use(D.blur,{uT0:T.s0,uD:[0,2.2*GS/GH]});draw(T.s1);}
function put_(S,h,seed,f,cad){const set=S.set??T.line,save={...cam};Object.assign(cam,h.cam);recall(h);swap(set);const d=doubts(f),lk=Math.max(0,LOOKS.indexOf(f.look??'drawn')),view=[cam.aspect,cam.shift,0,0],o=info(h,seed,f,d);nv=0;batches=[];count=0;stats.redrawn++;
  if(f.style==='line'){ // contour only
    lineOnly(o,f);const r=S.rib;gl.bindBuffer(gl.ARRAY_BUFFER,r.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,D.buf.subarray(0,Math.min(nv,r.cap)*12));r.batches=batches;S.marks=count;nv=0;batches=[];S.held=h;Object.assign(cam,save);return;}
  const who=h.who,oil=lk===1,u={uG:set.g,uM:set.m,uK:set.k,uSoft:T.s1,uView:view,uLook:lk,uSeed:seed,uAnchor:o.an,uUnit:T.h/900,uPart:Float32Array.from({length:20},(_,i)=>i%2?d.ow[i>>1]:Math.max(d.ab[i>>1],1-(f.paint??1))),uFlesh:who.flesh.flat(),uGarm:[who.cloth,who.shirt??who.cloth,who.over??who.cloth,who.shoe??who.cloth].flat(2),uHair:who.hair,uTone:(f.paint??1)<1?1:0,uGone:d.ab,uPaper:D.field?.[0]??[.5,.5,.5],uWash:Array.isArray(stage.wash)?stage.wash:stage.wash?WASH:[0,0,0,0],uSmall:o.small,uGS:GS};
  bones(h.q,h.cam,FA);wipeClean(S.f1);
  // an earlier try stays as its outline, under this one: seen where the part has moved on, and through what is left unpainted
  const mo=Math.max(...d.ow),old=S.old??=[];if(jumped(S,h))old.length=0;if(mo>.12)for(const[k,n]of[[1,.12],[3,.5]])if(old[k]&&mo>n){const near=new Float32Array(10);for(let i=0;i<NF;i++)near[BPART[i]]=Math.max(near[BPART[i]],Math.hypot(FA[i*4+2]-old[k].b[i*4+2],FA[i*4+3]-old[k].b[i*4+3]));const st={k:0,w:1.7*who.line*o.nib*(.55+.45*o.small),c:o.ink,a:.9,base:.40,lift:.34,wob:1.2,only:g=>d.ow[g]>n&&((f.memory??0)>.12||near[g]<.13)};contour({...o,...old[k],seed:seed+40+k,ab:d.ab,ow:new Float32Array(10),style:st});}
  old.unshift({chains:o.chains,an:o.an,b:FA.slice()});if(old.length>4)old.pop();if(nv)flush(S.f1,view);
  // the other version of what happened, for the parts that contradict themselves: drawn, and not rubbed out
  if(d.echo.size&&f.echoes?.length){T.echo??=guideSet();for(const[i,e]of f.echoes.slice(0,3).entries()){const he=sit(e,who,T.echo,h.on);readNow(T.echo,he.rect);recall(he);swap(T.echo);const ab=new Float32Array(10).fill(1);for(const p of d.echo)ab[p]=0;const oe=info(he,seed+31*(i+1),f,{ab,ow:new Float32Array(10)});
     soften();const pt=new Float32Array(20);for(let k=0;k<10;k++)pt[k*2]=ab[k];layer(D.block,S.f1,{...u,uG:T.echo.g,uM:T.echo.m,uK:T.echo.k,uAnchor:oe.an,uPart:pt});strokesFor(oe,lk);flush(S.f1,view);}
    recall(h);swap(set);}
  soften();
  wipeClean(S.n0);if(stage.shadow!==false&&!stage.transparent){const g=D.field?.[0]??[.5,.5,.5];layer(D.cast,S.n0,{...u,uIn:(1-Math.max(d.ab[6],d.ab[7])*.9)*(f.paint??1),uShade:g.map((v,i)=>v*[.34,.35,.42][i])});}
  layer(D.block,S.f1,u);o.paint=f.paint??1;strokesFor(o,lk);S.marks=count;flush(S.f1,view);[S.f0,S.f1]=[S.f1,S.f0];
  for(const w of d.wipes){const b=[];for(let i=0;i<NF;i++)if(BPART[i]===w.i)b.push(i);let cx=0,cy=0;for(const i of b){cx+=(FA[i*4]+FA[i*4+2])/2/b.length;cy+=(FA[i*4+1]+FA[i*4+3])/2/b.length;}const a=w.dir*Math.PI/180,k=1/(cam.z*cam.tan),R=[.24,.125,.16,.10,.16,.10,.30,.30,.12,.12][w.i];
    use(D.wipe,{uT0:S.f0,uView:view,uWipe:[cx,cy,Math.cos(a),Math.sin(a)],uWipeB:[R*2.5*k,R*1.15*k,w.l,w.i*3+1]});draw(S.f1);[S.f0,S.f1]=[S.f1,S.f0];}
  S.drawn=true;S.held=h;Object.assign(cam,save);}
// time is the caller's; the same time and pose always give the same picture
// wait: a caller with several renderers says so to the one whose turn it is not. What this one had asked of the card is then taken up at the next call, and a drawing that would be made at once (sync) is made at the next call. A first drawing, and the one after a cut or a long gap (jump), are never put off, nor is anything that stands before them
// soon (beside sync): the drawing is of this very time, as sync makes it, but it is read back like the others and shown a call or two later, so the call does not wait for the card. The drawing before it stands until then
function render(fr){if(lost||gl.isContextLost())return stats;if(!D)init();size();if(fr.camera)Object.assign(cam,fr.camera);const view=[cam.aspect,cam.shift,0,0],t=fr.time??0,cad=fr.cadence??12.5,list=fr.figures??[],out=fr.framebuffer??null;stats.redrawn=0;stats.marks=0;ms.sit=ms.read=ms.trace=ms.put=0;
  ruleStage(view);const dim=stage.dim??1;
  const seenIds=new Set(),N=list.length;list.forEach((f,fi)=>{const id=f.id??fi;seenIds.add(id);let S=figs.get(id);const line=f.style==='line';if(S&&S.line!==line){drop(S);S=null;}
    if(!S){S={line,key:'',held:null,pb:null,still:0,prev:null,pt:t,roll:null};if(line)S.rib=ribbon(9000);else{S.set=guideSet();S.f0=target_(T.w,T.h);S.f1=target_(T.w,T.h);S.n0=target_(T.w,T.h);}figs.set(id,S);}
    if(S.take!==f.take)S.roll=null;const po=clothed(f).carriage?{...f.pose,q:carriage(f.pose.q||f.pose.joints)}:f.pose,p=S.pose=po.roll?po:live(po,S,t),q=p.q;let mv=0;if(S.prev&&S.prev.length===q.length&&t>S.pt){for(let i=0;i<q.length;i++)mv=Math.max(mv,Math.abs(q[i]-S.prev[i]));S.still=mv/(t-S.pt)<.05?S.still+t-S.pt:0;}if(!S.prev||t!==S.pt){S.prev=q.slice();S.pt=t;}
    const still=S.still>.4&&!fr.sync,beat=still?Math.floor(t/2):Math.floor(t*cad+(line?fi/Math.max(1,N):0)+1e-3),jump=!S.held||S.take!==f.take||Math.abs((S.at??t)-t)>(still?2.6:.35),key=(still?'r':'')+beat+'|'+[f.look,f.memory?.toFixed(2),f.paint?.toFixed(2),f.take,f.style].join()+JSON.stringify([f.doubt??0,f.outfit??0,f.nib??1])+(fr.sync?t:'')+T.w+(jump?t:'');
    if(S.pending&&!(fr.wait&&!jump)){const s=S.pending.fence?gl.clientWaitSync(S.pending.fence,0,0):gl.WAIT_FAILED;if(s===gl.WAIT_FAILED){if(S.pending.fence)gl.deleteSync(S.pending.fence);S.pending=null;S.key='';}else if(s===gl.ALREADY_SIGNALED||s===gl.CONDITION_SATISFIED){const set=S.set??T.line,r=S.pending.h.rect,t0=now();set.r=r;gl.bindBuffer(gl.PIXEL_PACK_BUFFER,S.pb);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,set.px,0,r[2]*r[3]*4);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);ms.read+=now()-t0;gl.deleteSync(S.pending.fence);const w=S.pending;S.pending=null;put(S,w.h,w.seed,w.f,cad);}}
    // legs that pass each other: one drawing cannot be carried from crossed to apart, so they get a new one sooner
    const gap=q[J.lAnkle*3]-q[J.rAnkle*3],passing=!line&&!fr.stepped&&S.gap!=null&&Math.abs(gap-S.gap)>.05&&Math.min(Math.abs(gap),Math.abs(S.gap),gap*S.gap<0?0:9)<.26&&t-S.at>.03;
    const cameraMoved=S.held&&!same(S.held.cam,{...cam});
    if((key!==S.key||passing||cameraMoved&&f.style!=='line'&&Math.abs(S.held.cam.tan-cam.tan)>1e-4)&&!(f.hold&&S.held)&&!S.pending&&!(fr.wait&&!jump&&(fr.sync&&!fr.soon||opts.sync))){const sb=still||!fr.marks?beat:Math.floor(t*fr.marks+1e-3),seed=(sb%997+997)%997;if(jump||S.take!==f.take)S.drawn=false;S.key=key;S.take=f.take;S.at=t;S.gap=gap;const set=S.set??T.line,h=sit(p,clothed(f),set,wearing(f),fr.sync||jump?null:S);
      if(fr.sync&&!fr.soon||jump&&!fr.async||opts.sync){readNow(set,h.rect);put(S,h,seed,f,cad);}else{S.pb??=gl.createBuffer();gl.bindBuffer(gl.PIXEL_PACK_BUFFER,S.pb);gl.bufferData(gl.PIXEL_PACK_BUFFER,h.rect[2]*h.rect[3]*4,gl.STREAM_READ);/* a new store for every reading, the size of what is read. Chrome keeps a copy of a buffer that is read back, and when the same store is written a second time it throws that copy away and says so on the console ("READ-usage buffer was written, then fenced, but written again"), once for every drawing, until it stops reporting anything for the context. Measured on the M2: no warnings this way, and the reading back 0.85 ms against 1.0 to 1.3 */gl.readPixels(h.rect[0],h.rect[1],h.rect[2],h.rect[3],gl.RGBA,gl.UNSIGNED_BYTE,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);S.pending={fence:gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0),h,seed,f};gl.flush();}}
    stats.marks+=S.marks??0;});
  if(!fr.keep)for(const[id,S]of figs)if(!seenIds.has(id)){drop(S);figs.delete(id);}
  // put it together: the ground, then everyone from the back
  const to={fb:out,w:T.w,h:T.h};gl.disable(gl.BLEND);use(D.page,{uGnd:T.gnd,uView:view,uField:D.field[0],uField2:D.field[1],uBoard:hex(stage.board??'#b7aa92'),uSplit:D.split,uDim:dim,uClear:stage.transparent?1:0,uUnit:T.h/900});draw(to);
  const order=list.map((f,i)=>[f,figs.get(f.id??i)]).filter(([,S])=>S.held).sort((a,b)=>a[1].pose.q[2]-b[1].pose.q[2]);
  for(const[f,S]of order){const on=!fr.stepped&&!f.hold,h=S.held;bones(S.pose.q,cam,FA);bones(h.q,h.cam,HB);let mx=0;for(let i=0;i<NF;i++){for(let k=0;k<4;k++){FV[i*4+k]=on?FA[i*4+k]-HB[i*4+k]:0;mx=Math.max(mx,Math.abs(FV[i*4+k]));}FR[i*2]=FRr[i]/(cam.z*cam.tan);}
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    if(S.line){use(D.mark,{uView:view,uUnit:T.h/900,FA:HB,FV,FR,uCarry:on?1:0,uFade:(f.alpha??1),uDim:dim});gl.bindFramebuffer(gl.FRAMEBUFFER,out);gl.viewport(0,0,T.w,T.h);gl.bindVertexArray(S.rib.v);for(const b of S.rib.batches)gl.drawArrays(gl.TRIANGLE_STRIP,b.at,b.n);}
    else{gl.disable(gl.BLEND);use(D.carry,{FA,FV,FR,uView:view});draw(T.disp);gl.enable(gl.BLEND);const m=Math.max(f.memory??0,...Object.values(f.doubt??{}).map(d=>d.kind==='absent'||d.kind==='contradicted'?0:d.level));use(D.fig,{uFig:S.f0,uGnd:S.n0,uDisp:T.disp,uView:view,FA,FV,uLow:mx>.02&&Math.min(S.pose.q[J.lWrist*3+1],S.pose.q[J.rWrist*3+1])>.45&&m<.12&&!f.echoes?.length?1/(cam.z*cam.tan):0,uNear:S.pose.q[J.lAnkle*3+2]-S.pose.q[J.rAnkle*3+2],uShift:[0,0],uGhost:mx>.06&&m<.12&&!f.echoes?.length?(h.cloth?.34:.20)/(cam.z*cam.tan):0,uAlpha:f.alpha??1,uDim:dim});draw(to);}
    gl.disable(gl.BLEND);}
  gl.bindVertexArray(null);stats.figures=N;return stats;}
if(own){canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;});canvas.addEventListener('webglcontextrestored',()=>{lost=false;D=null;T=null;figs.clear();});}
return{gl,stats,setStage,setCamera:c=>Object.assign(cam,c),render,figures:figs,camera:cam,
 setQuality,card,get quality(){return QL;},get guideRows(){return GH;},
 // the canvas size this quality wants for a window of w by h CSS pixels: about two pixels to one, up to its limit
 best(w,h){const o=QUALITY[QL],k=Math.min(2,o.rows/h,o.cols/w);return[Math.max(2,Math.round(w*k)),Math.max(2,Math.round(h*k))];},
 resize(w,h){if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}},
 dispose(){for(const f of figs.values())drop(f);figs.clear();if(T){for(const k in T)if(T[k]&&T[k].tex&&k!=='g'&&k!=='m')free(T[k]);freeSet(T.line);if(T.echo)freeSet(T.echo);}if(D){for(const k in D)if(D[k]&&D[k].p)gl.deleteProgram(D[k].p);gl.deleteVertexArray(D.cv);gl.deleteBuffer(D.cb);}T=null;D=null;}};
}
