// The modelled figure drawn: WebGL2 by hand, on a transparent canvas of its own that is laid into the picture like today's.
//   1  her shadow map: what the light can see of her
//   2  what lies where: for every dot which stuff it is, which way it faces, how far off it is, and any mark that is drawn on the thing itself (a brow, a pocket, a strand of hair)
//   3  the light on her, simplified: smoothed over a brush's width, so that the edge between two washes is one shape and not a map of every crease
//   4  where the pen goes: edges of parts and of folds, each with a weight (heavier on the side away from the light, never even)
//   5  the washes: at most three flat colours of each stuff with a brushed edge between them, the paper's tooth, the pen over it, and the brushed shadow on the stones
import { G } from './shape.js';
import { NAMES } from './skeleton.js';
import { ACROSS, DOWN, SHUT, SLIT, N as ROUND } from './coat.js';
import { OF, V_LOW, V_TOP, V_WIDE } from './model.js';
import { HEAD, NOISE, PEN, WASH, LAY, AFTER } from './look.js';

const NB = NAMES.length, glsl = String.raw, f = v => { const s = String(v); return /[.e]/.test(s) ? s : s + '.'; };
const VS = HEAD + glsl`
layout(std140) uniform Pose { vec4 A[${G.count}]; vec4 B[${G.count}]; vec4 C[${G.count}]; vec4 M[${NB * 3}]; };
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aI; layout(location=3) in vec4 aW; layout(location=4) in vec4 aS; layout(location=5) in vec3 aA;
uniform int uKind, uPass, uPart; uniform float uLift; uniform ivec2 uGa; uniform ivec4 uGb; uniform vec3 uK; uniform vec4 uCam, uView, uSun[3]; uniform vec3 uFrame[4], uAt, uArmU[2]; uniform vec2 uBend; uniform sampler2D uSheet;
out vec3 vP, vN, vR, vA; out vec2 vU;
#ifdef LOOK
layout(std140) uniform Hands { vec4 H[96]; }; uniform vec3 uLag[4], uHead; uniform float uCover[16], uShell, uHand, uToe[2], uQuick[5]; out float vO, vQ; float skin_(vec3 p); vec4 slope_(vec3 p, float e){ vec2 q=vec2(e,-e); float a=skin_(p+q.xyy),b=skin_(p+q.yyx),c=skin_(p+q.yxy),d=skin_(p+q.xxx); return vec4((q.xyy*a+q.yyx*b+q.yxy*c+q.xxx*d)/(4.*e*e),(a+b+c+d)*.25); }
float near_(vec3 p){ float m=length(p-uHead)-.088; for(int i=0;i<${G.count};i++){ vec4 a=A[i],b=B[i],c=C[i]; vec3 v=p-a.xyz; v+=c.xyz*(dot(v,c.xyz)*c.w); vec3 d=b.xyz-a.xyz; float h=clamp(dot(v,d)/max(dot(d,d),1e-9),0.,1.); m=min(m,length(v-d*h)-mix(a.w,b.w,h)); } return m; } // how far off the nearest of her is
#endif
float sd(vec3 p, int s, int e, float k){ float q=0.; for(int i=s;i<e;i++){ vec4 a=A[i],b=B[i],c=C[i]; vec3 v=p-a.xyz; v+=c.xyz*(dot(v,c.xyz)*c.w); vec3 d=b.xyz-a.xyz; float h=clamp(dot(v,d)/max(dot(d,d),1e-9),0.,1.); q+=exp(-(length(v-d*h)-mix(a.w,b.w,h))/k); } return -k*log(q+1e-30); }
float field(vec3 p){ float a=sd(p,uGa.x,uGa.y,uK.x); if(uGb.y==0) return a; ivec2 r=aP.x>0.?uGb.xy:uGb.zw; float b=sd(p,r.x,r.y,uK.y), u=-uK.z*log(exp(-a/uK.z)+exp(-b/uK.z)+1e-30); return mix(aS.y>.5?b:a,u,aS.x); }
vec4 slope(vec3 p, float e){ vec2 q=vec2(e,-e); float a=field(p+q.xyy),b=field(p+q.yyx),c=field(p+q.yxy),d=field(p+q.xxx); return vec4((q.xyy*a+q.yyx*b+q.yxy*c+q.xxx*d)/(4.*e*e),(a+b+c+d)*.25); } // which way is out, and, from the same four samples, how far
float legs(vec3 p){ return min(sd(p,${G.lLeg[0]},${G.lLeg[1]},.016),sd(p,${G.rLeg[0]},${G.rLeg[1]},.016)); }
#ifdef LOOK
float skin_(vec3 p){ return -.030*log(exp(-sd(p,uGa.x,uGa.y,uK.x)/.030)+exp(-(legs(p)-.012)/.030)+1e-30); } // what the top of the hanging part lies on: her hips and the thighs, run together
#endif
float bend(){ return aP.x>0.?uBend.x:uBend.y; }
float folds(float t, float a){ // a sleeve: folds that run in to the crook of the elbow, and the slack of the cloth all along
  float b=bend(), x=t/.058, y=a*.72, r=length(vec2(x,y)), star=cos(5.*atan(y,x+.001)+.6)*r*exp(-r*r*.75);
  return aA.z*(.0085*b*star+.0016*sin(t*78.+2.1*sin(a+1.)+1.2*sin(2.*a))*smoothstep(-.24,-.10,t)*(1.-.4*b)); }
vec4 cub(float t){ float s=1.-t; return vec4(s*s*s,3.*t*t*t-6.*t*t+4.,3.*s*s*s-6.*s*s+4.,t*t*t)/6.; }
vec4 dcub(float t){ float s=1.-t; return vec4(-s*s,3.*t*t-4.*t,-3.*s*s+4.*s,t*t)*.5; }
vec3 pt(int i, int j){ ivec2 hi=ivec2(${ACROSS - 1},${DOWN - 1}), q=ivec2(i,j), c=clamp(q,ivec2(0),hi); vec3 p=texelFetch(uSheet,c,0).xyz; if(q==c) return p; ivec2 m=2*c-q; return 2.*p-texelFetch(uSheet,clamp(m,ivec2(0),hi),0).xyz; }
void main(){
  vec3 p, n; vR=aP; vA=vec3(0); vU=vec2(0);
  if(uKind==2){ vec2 g=vec2(min(aP.x,${f(ACROSS - 1)}-1e-3),min(aP.y,${f(DOWN - 1)}-1e-3)); ivec2 i=ivec2(g); vec2 t=g-vec2(i); vec4 a=cub(t.x),b=cub(t.y),da=dcub(t.x),db=dcub(t.y); p=vec3(0); vec3 du=vec3(0),dv=vec3(0); for(int y=0;y<4;y++) for(int x=0;x<4;x++){ vec3 q=pt(i.x+x-1,i.y+y-1); p+=q*a[x]*b[y]; du+=q*da[x]*b[y]; dv+=q*a[x]*db[y]; } p-=uAt; n=normalize(cross(dv,du));
#ifdef LOOK
    if(uShell>.5&&aP.y<5.){ float w=1.-smoothstep(.6,5.,aP.y); vec4 g=mix(slope(p,.003),slope_(p,.004),smoothstep(0.,1.2,aP.y)); p-=g.xyz*clamp(g.w-.0006*aP.y*aP.y,-.05,.05)*w/max(dot(g.xyz,g.xyz),.2); n=normalize(mix(n,normalize(g.xyz),w)); } // it leaves the waist as one cloth with what is above
#endif
    { float d=legs(p)-.0075; if(d<0.){ vec2 q=vec2(.003,-.003); vec3 g=normalize(q.xyy*legs(p+q.xyy)+q.yyx*legs(p+q.yyx)+q.yxy*legs(p+q.yxy)+q.xxx*legs(p+q.xxx)); p+=g*min(-d,.030); } }
#ifdef LOOK
    if(uShell>.5){ p-=n*.0062*aP.z*smoothstep(0.,2.,aP.y); if(aP.z>.5) n=-n; }
#endif
    vU=vec2(length(du),length(dv)); }
  else if(uKind==0){ vec3 aP=aP, aN=aN;
#ifdef LOOK
    if(uHand>.5){ vec4 r0=vec4(0),r1=vec4(0),r2=vec4(0); for(int j=0;j<4;j++){ int b=int(aI[j]+.5)*3; r0+=H[b]*aW[j]; r1+=H[b+1]*aW[j]; r2+=H[b+2]*aW[j]; } vec4 q=vec4(aP,1); aP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); aN=normalize(vec3(dot(r0.xyz,aN),dot(r1.xyz,aN),dot(r2.xyz,aN))); }
    if(uPart>=12){ float w=smoothstep(.118,.168,aP.z), t=(uPart==12?uToe[0]:uToe[1])*w, c=cos(t), s=sin(t); vec2 q=aP.zy-vec2(.143,-.006); aP.zy=vec2(.143,-.006)+vec2(q.x*c-q.y*s,q.x*s+q.y*c); aN.zy=vec2(aN.z*c-aN.y*s,aN.z*s+aN.y*c); } // she stands on the ball of her foot and the toes stay down
    if(uPart==5){ float t=clamp((.112-aP.y)/.17,0.,1.), a=atan(aP.x,aP.z+.012); vec4 w=pow(max(vec4(cos(a),sin(a),-cos(a),-sin(a)),0.),vec4(1.5)); w/=w.x+w.y+w.z+w.w; vec3 o=uLag[0]*w.x+uLag[1]*w.y+uLag[2]*w.z+uLag[3]*w.w, c=normalize(vec3(aP.x,0.,aP.z+.012)); o-=c*min(dot(o,c),0.)*.75; aP+=o*t*t; } // the locks swing out from her head and along it, and only a little into it
#endif
    p=uFrame[0]*aP.x+uFrame[1]*aP.y+uFrame[2]*aP.z+uFrame[3]; n=normalize(uFrame[0]*aN.x+uFrame[1]*aN.y+uFrame[2]*aN.z); if(uPass==0||uPass==1){} }
  else { vec4 r0=vec4(0),r1=vec4(0),r2=vec4(0); for(int j=0;j<4;j++){ int b=int(aI[j]+.5)*3; r0+=M[b]*aW[j]; r1+=M[b+1]*aW[j]; r2+=M[b+2]*aW[j]; } vec4 q=vec4(aP,1); p=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); n=normalize(vec3(dot(r0.xyz,aN),dot(r1.xyz,aN),dot(r2.xyz,aN)));
    if(aS.w>.001){ vec3 o=p; vec4 g; for(int k=0;k<(uPass==1?1:3);k++){ g=slope(p,k<2?.002:.0032); p-=g.xyz*clamp((g.w-aS.z)/max(dot(g.xyz,g.xyz),.05),-.035,.035); } p=mix(o,p,aS.w); n=normalize(mix(n,normalize(g.xyz),aS.w)); }
    vA=aA; if(aA.z>.01){ vec3 u=aP.x>0.?uArmU[0]:uArmU[1]; u=normalize(vec3(dot(r0.xyz,u),dot(r1.xyz,u),dot(r2.xyz,u))); float w=folds(aA.x,aA.y), wt=(folds(aA.x+.002,aA.y)-w)/.002, wa=(folds(aA.x,aA.y+.05)-w)/(.05*.042); vec3 tb=normalize(cross(u,n))*(aP.x>0.?1.:-1.); p+=n*w; n=normalize(n+u*wt-tb*wa); } }
  vP=p; vN=n;
#ifdef LOOK
  if(uPart==4&&uPass==0){ vec3 h=normalize(aP-vec3(0.,-.014,-.032)); vN=normalize(mix(n,normalize(uFrame[0]*h.x+uFrame[1]*h.y+uFrame[2]*h.z),.62)); } // a painter lays one wash over a face, and the features are the pen's: the light sees her head as nearly an egg
  vQ=uPart==6?uQuick[0]:uPart==7?uQuick[1]:uKind==2?uQuick[2]*smoothstep(7.,19.,aP.y):(uPart==10||uPart==12)?uQuick[3]:(uPart==11||uPart==13)?uQuick[4]:uPart==1?aA.z*smoothstep(-.10,.16,aA.x)*(aP.x>0.?uQuick[0]:uQuick[1]):0.;
  if(uPass==0){ vec3 q=uKind==2&&aP.z>.5?-n:n; if(uKind==2) q=aP.z>.5?n:n; vO=1.-clamp(near_(p+q*.075)/.075,0.,1.); vO*=vO; if(uPart>=8&&uPart<=11){ float t=clamp((.93-aP.y)/.847,0.,1.)*7.; int i=int(min(t,6.99)), b=(uPart==8||uPart==10)?0:8; vO=max(vO,.62*mix(uCover[b+i],uCover[b+min(i+1,7)],t-float(i))); } if(uPart==4) vO=max(vO,.55*smoothstep(.016,.040,aP.y)*step(0.,aP.z)); if(uKind==2) vO=max(vO,aP.z>.5?.55:0.); }
#endif
  if(uPass==1){ vec3 q=vec3(dot(p,uSun[0].xyz),dot(p,uSun[1].xyz),dot(p,uSun[2].xyz))+vec3(uSun[0].w,uSun[1].w,uSun[2].w); gl_Position=vec4(q.xy,-q.z,1.); }
  else { float w=uCam.z-p.z; float lift=uPart==2?.010:uLift; /* the collar lies on the coat, and the coat on its own lining */ gl_Position=vec4((p.x-uCam.x)/(uCam.w*uView.x),((p.y-uCam.y)-uView.y*w)/uCam.w,((w-lift)*13.-60.)/7.,w); } // from 3 m to 10 m off
}`;
const FS_NONE = HEAD + `uniform int uPart; in vec3 vR; void main(){ if(uPart==0) discard; }`;
const FS = HEAD + NOISE + glsl`
in vec3 vP, vN, vR, vA; in vec2 vU;
#ifdef LOOK
in float vO, vQ; uniform float uShell, uAlive; uniform vec3 uEyes; layout(location=3) out vec4 o3;
#endif
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2;
uniform int uPart, uKind, uOf, uBack; uniform vec4 uCam, uSun[3]; uniform highp sampler2DShadow uMap; uniform float uFine;
#ifdef LOOK
#define LI (.42+.36*uAlive)
#else
#define LI .42
#endif
float seg(vec2 p, vec2 a, vec2 b){ vec2 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.)); }
float DOT; // how much of her one dot covers here, in metres
float pen(float d, float w){ float a=DOT; w=max(w,a*.55); return 1.-smoothstep(w-a*.6,w+a*.6,d); }
float open_(float y){ return mix(-.012,${f(V_WIDE)},(y-${f(V_LOW)})/(${f(V_TOP - V_LOW)})); }
void main(){ DOT=max(.55*(length(dFdx(vP))+length(dFdy(vP))),1e-6); if(DOT>.006) DOT=.006;
  bool front=gl_FrontFacing; float heavy=0.;
#ifdef LOOK
  if(uKind==2&&uShell>.5) front=vR.z<.995;
#endif
  int of=front?uOf:uBack; vec3 n=normalize(vN), v=normalize(vec3(uCam.xy,uCam.z)-vP); 
#ifdef LOOK
  if(uKind==2&&uShell>.5){} else
#endif
  if(uPart==2? dot(n,v)<0. : !front) n=-n; float mark=0., tint=0.; vec2 b=vec2(vR.x+vR.z*.7,vR.y); vec3 r=vR;
  if(uPart==1&&uKind==1){ // the coat above the waist
#ifdef LOOK
    if(uShell>.5&&!front&&(vA.z>.02&&vA.x<.20)) discard; // where a sleeve is folded into itself at the arm or the elbow, its inside is not to be seen: these were the black specks
    b.x=mod(atan(r.x,r.z)-.20,6.28319)*.1961; // round her at the waist, as it is below it, so that the brush does not start again there
#endif

    if(r.z>0.&&vA.z<.5&&r.y>${f(V_LOW - .012)}&&abs(r.x)<open_(r.y)) discard; if(vA.z>.5) b=vec2(vA.y*.042,vA.x); if(vA.x>.236&&vA.z>.5) discard;
    if(front&&r.z>0.&&vA.z<.4){ mark=max(mark,step(r.y,${f(V_LOW)})*pen(abs(r.x-.0205),.0021)); for(int i=0;i<2;i++){ float d=length(r.xy-vec2(-.004,1.186-.066*float(i))); mark=max(mark,pen(d,.0085)*.9); } } }
  else if(uKind==2){ float du=vU.x, dv=vU.y, x=min(r.x,${f(ROUND)}-r.x)*du, y=r.y*dv; b=vec2(r.x*.022,1.09-r.y*.0286);

    if(front){ if(r.y<${f(SHUT)}) mark=max(mark,pen(x,.0021)); for(int i=0;i<3;i++){ vec2 q=vec2((${f(ROUND)}-r.x)*du-.024,y-.027-.080*float(i)); mark=max(mark,pen(length(q),.0085)*.9); }
      float k=r.x<${f(ROUND / 2)}?r.x-8.6:${f(ROUND)}-r.x-9.6; vec2 q=vec2(k*du,y); vec2 e=normalize(vec2(.150,.062)); vec2 c=q-vec2(0,.150); vec2 l=vec2(dot(c,e),dot(c,vec2(-e.y,e.x))); float in_=smoothstep(.0785,.0765,abs(l.x)); mark=max(mark,in_*max(pen(abs(l.y+.013),.0017),pen(abs(l.y-.013),.0026))); mark=max(mark,smoothstep(.0145,.0125,abs(l.y))*pen(abs(abs(l.x)-.0765),.0017));
#ifdef LOOK
      if(uShell>.5){ float up=(${f(DOWN - 1)}-r.y)*dv, st=step(.32,fract(r.x*1.5)); mark=max(mark,.42*pen(abs(up-.024),.0008)*smoothstep(-.35,.1,vn(vec2(r.x*.5,3.)))); if(r.y>${f(SHUT)}) mark=max(mark,.40*pen(abs(x-.017),.0008)); heavy=max(heavy,smoothstep(.02,.004,up)); } // the hem is turned up and sewn, and so are the two fronts
#endif
      } }
  else if(uPart==2){ b=vec2(r.x*.8+r.z*.6,r.y); }
  else if(uPart==3){ float e=1.352+abs(r.x)*1.52-r.y; if(e>0.&&r.y<1.475){ of=${OF.tunic}; mark=max(mark,pen(abs(e-.016),.0013)*.8); } else of=${OF.skin}; mark=max(mark,step(r.y,1.475)*pen(abs(e),.0022)); }
  else if(uPart==4){ // her face: a few strokes of a finer pen, put on the skin
    vec2 q=vec2(abs(r.x),r.y); float s=r.x>0.?1.:-1.; if(r.z>.034&&vN.z>-9.){ float w=1.;
      float br=min(seg(q,vec2(.0135,.0268),vec2(.0310,.0315)),seg(q,vec2(.0310,.0315),vec2(.0500,.0240))); mark=max(mark,pen(br,mix(.0026,.0013,smoothstep(.02,.05,q.x))));
      
#ifdef LOOK
      float shut=uAlive*uEyes.z; vec2 lq=q+vec2(0.,(.0125-abs(q.x-.032)*.35)*shut); vec2 look=uAlive*vec2(uEyes.x*.0042,uEyes.y*.0026);
#else
      float shut=0.; vec2 lq=q, look=vec2(0);
#endif
      float lid=min(min(seg(lq,vec2(.0172,.0022),vec2(.0230,.0104)),seg(lq,vec2(.0230,.0104),vec2(.0325,.0126))),min(seg(lq,vec2(.0325,.0126),vec2(.0420,.0072)),seg(lq,vec2(.0420,.0072),vec2(.0468,.0036)))); mark=max(mark,pen(lid,.0013));
      vec2 ey=q-vec2(.0308,.0052); float alm=max(length(ey-vec2(0,-.0085))-.0163,length(ey-vec2(0,.0100))-.0172); 
#ifdef LOOK
      alm=max(alm,ey.y-(.0072-.0150*shut)-(1.-uAlive));
#endif
      if(alm<0.) tint=.25; mark=max(mark,(1.-smoothstep(-.0002,.0008,alm))*(1.-smoothstep(.0053-DOT*.45,.0053+DOT*.45,length(ey-vec2((-.0006+look.x)*s,.0012+look.y))))*.94); mark=max(mark,.45*pen(seg(q,vec2(.0240,-.0034),vec2(.0385,-.0028)),.0005));
      mark=max(mark,.8*pen(seg(q,vec2(.0050,-.0262),vec2(.0092,-.0248)),.0017)); mark=max(mark,.75*pen(seg(q,vec2(.0165,-.0165),vec2(.0172,-.0235)),.0008));
      vec2 m=r.xy; float mo=min(seg(m,vec2(-.0215,-.0485),vec2(-.003,-.0474)),min(seg(m,vec2(-.003,-.0474),vec2(.0190,-.0482)),seg(m,vec2(.0190,-.0482),vec2(.0240,-.0462)))); mark=max(mark,pen(mo,.0013)); float lip=length((m-vec2(0,-.0485))*vec2(.46,1.))-.0098; if(lip<0.&&r.z>.06) tint=.5; mark=max(mark,.6*pen(seg(q,vec2(.0,-.0615),vec2(.0075,-.0608)),.0009));
      mark=max(mark,.22*pen(seg(q,vec2(.0245,-.030),vec2(.0290,-.0410)),.0005)); } }
  else if(uPart==5){ vec2 q=r.xz-vec2(.022,-.040); float up=atan(q.x,q.y), rr=length(vec3(q,(r.y-.118)*.8)); for(int i=0;i<2;i++){ float k=i==0?10.:17., s=up*k+vn(vec2(up*3.+float(i)*9.,rr*22.))*.55, id=floor(s), d=abs(fract(s)-.5)/k*max(rr,.02), on=smoothstep(.05,.45,vn(vec2(id*3.7+float(i)*31.,rr*26.+id))); 
#ifdef LOOK
      on*=1.-uAlive*(i==0?.45:.75);
#endif
      mark=max(mark,on*pen(d,i==0?.0013:.0009)); } float li=vn(vec2(up*7.,rr*5.+3.))+.45*vn(vec2(up*31.,rr*9.)); if(rr>.045&&rr<.135&&li>LI) tint=.75; b=vec2(up*.05,rr); }
  else if(uPart==12||uPart==13){ if(r.y<-.0135+.0118) tint=1.; mark=max(mark,.8*pen(abs(r.y+.0135-.0122),.0011)); }
  else if(uPart==6||uPart==7){ b=r.yx; }
  vec3 s=vP+n*.009; vec3 q=vec3(dot(s,uSun[0].xyz),dot(s,uSun[1].xyz),dot(s,uSun[2].xyz))+vec3(uSun[0].w,uSun[1].w,uSun[2].w); q=vec3(q.xy,-q.z)*.5+.5; float lit=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) lit+=texture(uMap,vec3(q.xy+vec2(x,y)*.0016,q.z-.0022)); lit/=9.;
  o0=vec4(float(of)/15.,float(uPart)/15.,mark,tint); o1=vec4(n,-vP.z); /* how far behind the spot she stands on: from the eye it would be too coarse a number for the creases between her fingers */ o2=vec4(b,lit,uKind==2?smoothstep(2.6,1.2,vR.y):uPart==1?smoothstep(1.135,1.115,vR.y)*step(vA.z,.4):0.);
#ifdef LOOK
  if(uPart==12||uPart==13) heavy=max(heavy,smoothstep(.006,-.008,r.y));  float join=0.; if(uShell>.5&&uKind==1&&uPart==1){ join=smoothstep(.02,.2,vA.z)*(1.-smoothstep(.80,.98,vA.z)); o2.w=join; } if(uShell>.5&&uKind==2) o2.w=.8*(1.-smoothstep(3.,7.,r.y)); if(uPart==2) join=.5;
  o3=vec4(vO,heavy,join,vQ);
#endif
}`;
const QUAD = HEAD + `void main(){ gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }`;
// the light, smoothed within one stuff
const FS_TONE = HEAD + glsl`
uniform sampler2D u0, u1, u2; uniform int uFirst; uniform vec3 uKey, uSky; uniform vec2 uGo, uSides; out vec4 o; float brow(vec3 n){ return max(dot(n,vec3(-.86,.34,-.38))*uSides.x,dot(n,vec3(.86,.34,-.38))*uSides.y); } // the edges that a lamp behind her catches, to the left and to the right
void main(){ ivec2 p=ivec2(gl_FragCoord.xy), hi=textureSize(u0,0)-1; vec4 a=texelFetch(u0,p,0); if(a.r==0.){ o=vec4(0); return; } float w0=texelFetch(u1,p,0).w; vec4 s=vec4(0); float w=0.;
  for(int i=-5;i<=5;i++){ ivec2 q=clamp(p+ivec2(round(uGo*float(i)/5.)),ivec2(0),hi); vec4 b=texelFetch(u0,q,0), c=texelFetch(u1,q,0); if(b.r!=a.r||abs(c.w-w0)>.045) continue; float g=exp(-float(i*i)/9.); vec4 v=uFirst==1?vec4(dot(c.xyz,uKey),texelFetch(u2,q,0).z,dot(c.xyz,uSky),brow(c.xyz)):texelFetch(u2,q,0); s+=v*g; w+=g; } o=s/w;
  if(uFirst==1&&o.w>.05){ float free=1., d=texelFetch(u1,p,0).x<0.?-1.:1.; for(int i=0;i<5;i++){ float r=(i==0?1.1:i==1?2.2:i==2?3.8:i==3?6.:9.)*uGo.x; ivec2 q=p+ivec2(round(vec2(d,.30)*r)); if(q.x<0||q.y<0||q.x>hi.x||q.y>hi.y) break; vec4 b=texelFetch(u0,q,0); if(b.r>0.&&texelFetch(u1,q,0).w<w0+.03) free-=i<1?.35:.5; } float wide=0.; for(int i=0;i<3;i++){ ivec2 q=clamp(p+ivec2(round(vec2(d,.10*float(i-1))*uGo.x*(1.9+.55*float(i)))),ivec2(0),hi); if(texelFetch(u0,q,0).r>0.&&abs(texelFetch(u1,q,0).w-w0)<.07) wide+=.333; } o.w*=max(free,0.)*mix(1.,.60,wide); } }`; // an arm between it and the lamp takes the edge away
// where the pen goes, and how heavily: half its width, in dots
const FS_EDGE = HEAD + NOISE + glsl`
uniform sampler2D u0, u1, u2; uniform vec3 uKey; uniform vec4 uCam; uniform float uDot, uPen; out vec4 o;
float valley(ivec2 p, vec4 a, vec4 A, int s, float lo, float hi_){ ivec2 hi=textureSize(u0,0)-1; float v=0.; for(int i=0;i<2;i++){ ivec2 d=i==0?ivec2(s,0):ivec2(0,s), q=clamp(p+d,ivec2(0),hi), r=clamp(p-d,ivec2(0),hi); if(texelFetch(u0,q,0).g!=a.g||texelFetch(u0,r,0).g!=a.g) continue; vec4 Q=texelFetch(u1,q,0), R=texelFetch(u1,r,0); if(abs(Q.w-A.w)+abs(R.w-A.w)>.05) continue; v=max(v,i==0?R.x-Q.x:R.y-Q.y); } return smoothstep(lo,hi_,v); } // where two forms meet in a crease
float m0(float w){ return uDot*(w+uCam.z); }
void main(){ ivec2 p=ivec2(gl_FragCoord.xy), hi=textureSize(u0,0)-1; vec4 a=texelFetch(u0,p,0), A=texelFetch(u1,p,0); float w=0.;
  for(int i=0;i<4;i++){ ivec2 d=i==0?ivec2(1,0):i==1?ivec2(-1,0):i==2?ivec2(0,1):ivec2(0,-1), q=clamp(p+d,ivec2(0),hi); vec4 b=texelFetch(u0,q,0), B=texelFetch(u1,q,0); if(a.r==0.&&b.r==0.) continue; float e=0.; bool mine=b.r==0.||a.r!=0.&&A.w<=B.w;
    if(a.r==0.||b.r==0.) e=1.; else { float dz=abs(A.w-B.w), m=uDot*(A.w+uCam.z); vec3 n=mine?A.xyz:B.xyz; float s=abs(dot(n.xy,vec2(d)))/max(abs(n.z),.12)*m; float hand=(a.g>.37&&a.g<.49)?1.:0.; if(a.g!=b.g) e=.50+.34*smoothstep(.004,.05,dz); else if(dz>mix(.009,.0030,hand)+mix(2.4,1.3,hand)*s) e=mix(.46+.42*smoothstep(.010,.10,dz),.40,hand); else if(a.r!=b.r) e=0.; }
    if(e==0.) continue; { int g=int((mine?a.g:b.g)*15.+.5); e*=g==6||g==7?.66:g==4?.72:g==5?.88:1.; } /* the smaller the form the finer the pen */ vec3 n=mine?A.xyz:B.xyz; vec2 k=texelFetch(u2,mine?p:q,0).xy; float away=mix(1.30,.72,smoothstep(-.55,.75,dot(n,uKey))), un=1.+.34*vn(k*17.+3.)+.16*vn(k*61.); w=max(w,e*away*un*uPen/(m0(mine?A.w:B.w))); }
  if(a.r>0.){ int part=int(a.g*15.+.5); float M=1./(uDot*(A.w+uCam.z)); bool hand=part==6||part==7, cloth=part==1||part==8||part==9; if(hand||cloth||part==4){ float k=valley(p,a,A,max(1,int(M*(hand?.0022:cloth?.0060:.0026)+.5)),hand?.62:cloth?.62:.80,hand?1.15:cloth?1.05:1.35); { vec4 c=texelFetch(u2,p,0); k*=1.-c.w; } if(k>.02){ vec2 b=texelFetch(u2,p,0).xy; w=max(w,k*(hand?.36:cloth?.52:.15)*(1.+.4*vn(b*23.))*uPen*M); } } }
  o=vec4(min(w,8.)/8.,0.,0.,1.); }`;
const FS_PEN = HEAD + NOISE + glsl`
uniform sampler2D u0, u1; uniform float uWob; uniform vec2 uStay; uniform int uR; out vec4 o;
void main(){ vec2 c=gl_FragCoord.xy; vec2 q=(c-uStay)/uWob; vec2 wob=vec2(vn(q*.055),vn(q*.055+31.))*uWob*.62; ivec2 p=ivec2(c+wob), hi=textureSize(u0,0)-1; float m=-9.; for(int y=-uR;y<=uR;y++) for(int x=-uR;x<=uR;x++){ float w=texelFetch(u0,clamp(p+ivec2(x,y),ivec2(0),hi),0).r*8.; if(w>0.) m=max(m,w-max(0.,length(vec2(x,y))-.5)); } float k=smoothstep(-.55,.65,m); vec4 a=texelFetch(u1,clamp(ivec2(c),ivec2(0),hi),0); o=vec4(max(k,a.b),a.r>0.?1.:0.,0.,1.); }`;
const FS_WASH = HEAD + NOISE + glsl`
uniform sampler2D u0, u1, u2, uTone, uInk, uBrush, uPaper; uniform highp sampler2DShadow uMap; uniform vec3 uLit[9], uShade[9], uCast[9], uPenInk, uGround; uniform vec4 uCam, uView, uSun[3]; uniform vec2 uStay, uSize; uniform float uDot, uM, uFloor; uniform vec3 uFeet[4]; out vec4 o;
void main(){ ivec2 p=ivec2(gl_FragCoord.xy), hi=textureSize(u0,0)-1; vec2 c=gl_FragCoord.xy, pa=(c-uStay)/uM; // pa: metres on the paper, which does not move with her
  float ink=0., cov=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec4 t=texelFetch(uInk,clamp(p+ivec2(x,y),ivec2(0),hi),0); float w=(x==0?.5:.25)*(y==0?.5:.25); ink+=t.r*w; cov+=t.g*w; }
  vec4 grain=texture(uPaper,pa*vec2(1.9,1.9)); vec4 a=texelFetch(u0,p,0); if(a.r==0.) for(int i=0;i<4&&a.r==0.;i++){ ivec2 d=i==0?ivec2(1,0):i==1?ivec2(-1,0):i==2?ivec2(0,1):ivec2(0,-1); a=texelFetch(u0,clamp(p+d,ivec2(0),hi),0); if(a.r>0.) p=clamp(p+d,ivec2(0),hi); }
  vec3 col=vec3(0); float al=0.;
  if(a.r>0.){ int m=int(a.r*15.+.5); vec4 T=texelFetch(uTone,p,0); vec2 b=texelFetch(u2,p,0).xy; vec4 s=texture(uBrush,b*vec2(5.5,2.2)), s2=texture(uBrush,b*vec2(1.4,.9)+.37);
    float skin=m==4?1.:0., soft=.030, n=((s.r-.5)*.46+(s2.g-.5)*.34)*(1.-.45*skin), L=T.x, th=m==4?-.02:m==5?.12:.10, k=smoothstep(-soft,soft,L-th+n), sh=smoothstep(.44,.56,T.y+(s.r-.5)*.34+(s2.g-.5)*.22);
    vec3 lit=uLit[m], shd=uShade[m], cst=uCast[m]; col=mix(shd,mix(cst,lit,sh),k); float deep=smoothstep(-soft,soft,-.46-L+n*.8); col=mix(col,cst,deep*(1.-k));
    float rim=exp(-pow((L-th+n)/.055,2.))*.10+exp(-pow((T.y-.5+(s.r-.5)*.34)/.09,2.))*.08*k; col*=1.-rim; // where a wash stops, its colour gathers
    int t=int(a.a*4.+.5); if(m==4){ if(t==1) col=mix(col,vec3(.60,.55,.50),.72); if(t==2) col=mix(col,col*vec3(.86,.66,.64),.42); } if(m==5&&t==3) col=mix(col,uLit[8],.55*k); if(m==7&&t==4) col*=.72;
    col*=1.+(s2.b-.5)*.16+(s.g-.5)*.06; // the wash has not dried evenly
    float tooth=smoothstep(.60,.86,grain.r+.10*k); float pale=dot(col,vec3(.3,.6,.1)); col=mix(col,mix(col,uGround,.5),tooth*.26*smoothstep(.10,.40,pale)); al=cov; }
  // on the stones: one flat brushed shape, away from the light, and what the wet stones give back of her
  float sha=0.; if(al<1.){ vec2 q=c/uSize*2.-1.; float d=q.y*uCam.w+uView.y; if(d<-.02){ float w=-uCam.y/d; vec3 g=vec3(uCam.x+q.x*uCam.w*uView.x*w,0.,uCam.z-w); vec4 s=texture(uBrush,vec2(g.x*1.1,g.z*2.6)+uStay*.0), t=texture(uBrush,g.xz*.45+.2); g.xz+=vec2(s.g-.5,t.g-.5)*.045; float v=0.; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec3 h=g+vec3(float(x)*.017,0,float(y)*.024); vec3 e=vec3(dot(h,uSun[0].xyz),dot(h,uSun[1].xyz),dot(h,uSun[2].xyz))+vec3(uSun[0].w,uSun[1].w,uSun[2].w); e=vec3(e.xy,-e.z)*.5+.5; v+=max(abs(e.x-.5),abs(e.y-.5))>.495?1.:texture(uMap,vec3(e.xy,min(e.z-.002,.999))); } v=1.-v/25.; float far=length(g.xz*vec2(1.,1.)); v=smoothstep(.40,.60,v+(s.r-.5)*.55-smoothstep(.35,1.25,far)*.34); float under_=0.; for(int i=0;i<4;i+=2){ vec2 a=uFeet[i].xz, e=uFeet[i+1].xz-a, r=(g.xz-a); float k=clamp(dot(r,e)/max(dot(e,e),1e-6),0.,1.), hi=mix(uFeet[i].y,uFeet[i+1].y,k); under_=max(under_,smoothstep(.55,.40,length(r-e*k)/(.085+hi*.5)+(s.r-.5)*.35)*smoothstep(.16,.02,hi)); } v=max(v,under_*1.25); sha=v*uFloor*(.86+.28*(t.b-.5))*(1.-.35*smoothstep(.62,.86,grain.r)); } }
  vec3 under=vec3(.085,.082,.095); float A0=al+sha*(1.-al); vec3 C0=col*al+under*sha*(1.-al);
  float pn=ink*(.96-.16*smoothstep(.62,.84,grain.r)-.10*grain.g); o=vec4(uPenInk*pn+C0*(1.-pn),pn+A0*(1.-pn)); }`;

export class Ink {
  constructor(model, rest) {
    const cv = this.canvas = document.createElement('canvas'), gl = this.gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('no WebGL2'); if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('no float pictures on this card');
    this.timer = gl.getExtension('EXT_disjoint_timer_query_webgl2'); this.queries = []; this.model = model; this.rest = rest;
    const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) + '\n' + s.split('\n').map((l, i) => (i + 1) + ' ' + l.slice(0, 160)).join('\n').slice(0, 6000)); return o; };
    const prog = (v, fr) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fr)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i), n = a.name.replace('[0]', ''); u[n] = { at: gl.getUniformLocation(p, a.name), t: a.type }; } const b = gl.getUniformBlockIndex(p, 'Pose'); if (b !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, b, 0); const c = gl.getUniformBlockIndex(p, 'Hands'); if (c !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, c, 1); return { p, u }; };
    this.P = { figure: prog(VS, FS), shadow: prog(VS, FS_NONE), tone: prog(QUAD, FS_TONE), edge: prog(QUAD, FS_EDGE), pen: prog(QUAD, FS_PEN), wash: prog(QUAD, FS_WASH) };
    const as = t => t.replace('precision highp sampler2D;\n', 'precision highp sampler2D;\n#define LOOK\n'); Object.assign(this.P, { figure2: prog(as(VS), as(FS)), shadow2: prog(as(VS), FS_NONE), edge2: prog(QUAD, PEN), wash2: prog(QUAD, WASH), lay: prog(QUAD, LAY), after: prog(QUAD, AFTER) }); this.hbo = gl.createBuffer(); gl.bindBuffer(gl.UNIFORM_BUFFER, this.hbo); gl.bufferData(gl.UNIFORM_BUFFER, 96 * 16, gl.DYNAMIC_DRAW); gl.bindBufferBase(gl.UNIFORM_BUFFER, 1, this.hbo);
    this.pose = new Float32Array((G.count * 3 + NB * 3) * 4); this.ubo = gl.createBuffer(); gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferData(gl.UNIFORM_BUFFER, this.pose.byteLength, gl.DYNAMIC_DRAW); gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, this.ubo);
    this.parts = model.parts.map(p => { const v = gl.createVertexArray(); gl.bindVertexArray(v); const at = (i, d, n, t = gl.FLOAT) => { if (!d) return; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, false, 0, 0); }; at(0, p.P, 3); at(1, p.N, 3); at(2, p.I, 4, gl.UNSIGNED_BYTE); at(3, p.W, 4); at(4, p.S, 4); at(5, p.A, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, p.T, gl.STATIC_DRAW); return { ...p, v, n: p.T.length }; });
    this.quad = gl.createVertexArray(); gl.bindVertexArray(null);
    const tex = (w, h, i, fm, t, d, o = {}) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, i, w, h, 0, fm, t, d); for (const [k, q] of [[gl.TEXTURE_MIN_FILTER, o.min || gl.NEAREST], [gl.TEXTURE_MAG_FILTER, o.mag || gl.NEAREST], [gl.TEXTURE_WRAP_S, o.wrap || gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, o.wrap || gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, q); if (o.mip) gl.generateMipmap(gl.TEXTURE_2D); if (o.cmp) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); } return x; }; this.tex = tex;
    this.sheet = tex(ACROSS, DOWN, gl.RGBA32F, gl.RGBA, gl.FLOAT, null); this.sheetData = new Float32Array(ACROSS * DOWN * 4);
    const Q = this.MAP = 1024; this.map = tex(Q, Q, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null, { min: gl.LINEAR, mag: gl.LINEAR, cmp: true }); this.mapF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.mapF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.map, 0); gl.drawBuffers([gl.NONE]);
    const rep = { min: gl.LINEAR_MIPMAP_LINEAR, mag: gl.LINEAR, wrap: gl.REPEAT, mip: true }; this.brush = tex(512, 512, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, brushes(512), rep); this.paper = tex(512, 512, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, papers(512), rep);
    this.arm = ['l', 'r'].map(s => rest[s + 'Up'].U);
  }
  size(w, h) {
    if (this.w === w && this.h === h) return; const gl = this.gl, F = this.F; if (F) for (const k in F) { gl.deleteFramebuffer(F[k].f); F[k].t.forEach(t => gl.deleteTexture(t)); } if (this.z) gl.deleteRenderbuffer(this.z); this.w = this.canvas.width = w; this.h = this.canvas.height = h;
    const make = (list, z) => { const f = gl.createFramebuffer(), t = list.map(k => k === 8 ? this.tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, null) : this.tex(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, null)); gl.bindFramebuffer(gl.FRAMEBUFFER, f); t.forEach((x, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0)); gl.drawBuffers(t.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); if (z) gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('a picture that cannot be drawn on'); return { f, t }; };
    this.z = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.z); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); this.F = { what: make([8, 16, 16], this.z), more: make([8, 16, 16, 8], this.z), t1: make([16]), t2: make([16]), edge: make([8]), pen: make([8]), laid: make([8]), gone: make([8]), gone2: make([8]) }; this.gone = null;
  }
  use(P, v) { const gl = this.gl; gl.useProgram(P.p); let unit = 0; for (const k in v) { const u = P.u[k]; if (!u) continue; const x = v[k]; switch (u.t) { case gl.FLOAT: if (x.length) gl.uniform1fv(u.at, x); else gl.uniform1f(u.at, x); break; case gl.INT: gl.uniform1i(u.at, x); break; case gl.FLOAT_VEC2: gl.uniform2fv(u.at, x); break; case gl.FLOAT_VEC3: gl.uniform3fv(u.at, x); break; case gl.FLOAT_VEC4: gl.uniform4fv(u.at, x); break; case gl.INT_VEC2: gl.uniform2iv(u.at, x); break; case gl.INT_VEC4: gl.uniform4iv(u.at, x); break; default: gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u.at, unit++); } } }
  body(P, R, pass, L = {}) {
    const gl = this.gl; for (const p of this.parts) { if (p.when && !(p.when === 'first' ? !L[p.name === 'hair' ? 'alive' : 'coat'] : L[p.when])) continue; if (P.u.uShell) gl.uniform1f(P.u.uShell.at, L.coat && p.part === 1 ? 1 : 0); if (P.u.uHead) gl.uniform3fv(P.u.uHead.at, p.part === 4 || p.part === 5 ? [0, 99, 0] : this.headAt); if (P.u.uHand) gl.uniform1f(P.u.uHand.at, L.alive && (p.part === 6 || p.part === 7) ? 1 : 0); if (p.shell && P.u.uGa) { gl.uniform2iv(P.u.uGa.at, G.torso); gl.uniform4iv(P.u.uGb.at, [0, 0, 0, 0]); gl.uniform3f(P.u.uK.at, .020, 1, 1); } gl.uniform1i(P.u.uKind.at, p.kind); if (P.u.uPart) gl.uniform1i(P.u.uPart.at, p.part); if (P.u.uOf) { gl.uniform1i(P.u.uOf.at, p.of); gl.uniform1i(P.u.uBack.at, p.back); }
      if (p.kind === 1) { gl.uniform2iv(P.u.uGa.at, p.groups.a); gl.uniform4iv(P.u.uGb.at, p.groups.l ? [...p.groups.l, ...p.groups.r] : [0, 0, 0, 0]); gl.uniform3f(P.u.uK.at, p.groups.ka, p.groups.kb || 1, p.groups.kj || 1); } else if (p.kind === 0) { const f = R[NAMES[p.bone]]; gl.uniform3fv(P.u.uFrame.at, [...f.L, ...f.U, ...f.F, ...f.o]); }
      if (p.two || pass) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE); gl.bindVertexArray(p.v); const go = () => gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_INT, 0), lift = v => P.u.uLift && gl.uniform1f(P.u.uLift.at, v); if (p.shell && !pass) { gl.enable(gl.CULL_FACE); lift(.004); go(); } else if (p.kind === 2 && !pass) { /* its two sides one after the other: where it folds through itself the outside wins */ gl.enable(gl.CULL_FACE); lift(.009); go(); gl.cullFace(gl.FRONT); lift(-.012); go(); gl.cullFace(gl.BACK); } else { lift(0); go(); } } gl.disable(gl.CULL_FACE); }
  // R: her frames, about the spot she stands on. d: the pieces on them. o: { bones, sheet (points of the coat, in the scene), at (the spot, in the scene), cam, key, colours, pen, floor, stay }
  draw(R, d, o) {
    const gl = this.gl, { w, h } = this, q = this.pose, n = G.count; let query = null; if (this.timer && this.queries.length < 6 && !o.untimed) { query = gl.createQuery(); gl.beginQuery(this.timer.TIME_ELAPSED_EXT, query); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { q[i * 4 + j] = d[i * 12 + j]; q[(n + i) * 4 + j] = d[i * 12 + 4 + j]; q[(n * 2 + i) * 4 + j] = d[i * 12 + 8 + j]; } q.set(o.bones, n * 12); gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, q);
    for (let i = 0, s = this.sheetData, x = o.sheet; i < ACROSS * DOWN; i++) { s[i * 4] = x[i * 3]; s[i * 4 + 1] = x[i * 3 + 1]; s[i * 4 + 2] = x[i * 3 + 2]; } gl.bindTexture(gl.TEXTURE_2D, this.sheet); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, ACROSS, DOWN, gl.RGBA, gl.FLOAT, this.sheetData);
    const cam = [o.cam.x, o.cam.y, o.cam.z, o.cam.tan], view = [w / h, o.cam.shift, 0, 0], K = o.key, X = nor(cro([0, 1, 0], K)), Y = cro(K, X), c = R.pelvis.o, r = 1.32, sun = [X, Y, K].flatMap(a => [a[0] / r, a[1] / r, a[2] / r, -(a[0] * c[0] + a[1] * c[1] + a[2] * c[2]) / r]), bend = ['l', 'r'].map(s => { const a = R[s + 'Up'].U, b = R[s + 'Fore'].U; return Math.min(1, Math.max(0, (1 - (a[0] * b[0] + a[1] * b[1] + a[2] * b[2])) * .75)); });
    // everything is done only where she is, and where her shadow is
    const L = o.look || {}, any = L.light || L.water || L.pen || L.coat || L.alive || L.stones || L.rain || L.after || L.foot, seen = [1e9, 1e9, -1e9, -1e9], low = [1e9, 1e9, -1e9, -1e9], see = (b, x, y, z) => { const e = o.cam.z - z, u = ((x - o.cam.x) / (e * o.cam.tan * w / h) * .5 + .5) * w, v = (((y - o.cam.y) / e - o.cam.shift) / o.cam.tan * .5 + .5) * h; if (u < b[0]) b[0] = u; if (v < b[1]) b[1] = v; if (u > b[2]) b[2] = u; if (v > b[3]) b[3] = v; }, both = (x, y, z) => { see(seen, x, y, z); const t = y / K[1]; see(low, x - K[0] * t, 0, z - K[2] * t); };
    for (let i = 0; i < n; i++) { both(d[i * 12], d[i * 12 + 1], d[i * 12 + 2]); both(d[i * 12 + 4], d[i * 12 + 5], d[i * 12 + 6]); } for (const s of ['l', 'r']) { const f = R[s + 'Hand']; both(f.o[0] - f.U[0] * .2, f.o[1] - f.U[1] * .2, f.o[2] - f.U[2] * .2); both(...R[s + 'Foot'].o); both(...R.toe[s]); } { const f = R.head; both(f.o[0] + f.U[0] * .2, f.o[1] + f.U[1] * .2, f.o[2] + f.U[2] * .2); both(...f.o); } for (let i = 0; i < ACROSS * DOWN; i += 5) both(o.sheet[i * 3] - o.at[0], o.sheet[i * 3 + 1], o.sheet[i * 3 + 2] - o.at[2]);
    const box = (b, e) => { const x = Math.max(0, Math.floor(b[0] - e)), y = Math.max(0, Math.floor(b[1] - e)); return [x, y, Math.max(1, Math.min(w, Math.ceil(b[2] + e)) - x), Math.max(1, Math.min(h, Math.ceil(b[3] + e)) - y)]; }, edge_ = .11 / (2 * o.cam.tan / h * o.cam.z), her = box(seen, edge_), all = box([Math.min(seen[0], low[0]), Math.min(seen[1], low[1]), Math.max(seen[2], low[2]), Math.max(seen[3], low[3])], edge_), feet = ['l', 'r'].flatMap(s => { const a = R[s + 'Foot'].o, b = R.toe[s]; return [a[0], Math.max(0, a[1] - .06), a[2], b[0], Math.max(0, b[1] - .02), b[2]]; });
    if (L.stones) low[1] = Math.min(low[1], seen[1] - .8 * h / (2 * o.cam.tan * o.cam.z)); let more = {}; if (any) { const V = o.alive, hd = R.head, cover = []; if (V) { const u = V.fingers; gl.bindBuffer(gl.UNIFORM_BUFFER, this.hbo); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, u); }
      for (const s of ['l', 'r']) for (let i = 0; i < 8; i++) { const t = i / 7 * .847, a = t < .401 ? [R[s + 'Thigh'].o, R.knee[s], t / .401] : [R.knee[s], R.ankle[s], (t - .401) / .446], c = [0, 1, 2].map(d => a[0][d] + (a[1][d] - a[0][d]) * a[2] + o.at[d]); let n = 0; for (let k = 0; k < ACROSS * DOWN; k++) { const x = o.sheet[k * 3] - c[0], y = o.sheet[k * 3 + 1] - c[1], z = o.sheet[k * 3 + 2] - c[2], q = x * x + y * y + z * z; if (q < .0324) n += 1 - q / .0324; } cover.push(Math.min(1, n / 44)); } // how much of the coat is round each part of each leg
      more = { uLag: V ? V.lag : new Float32Array(12), uEyes: V ? V.eyes : [0, 0, 0], uAlive: L.alive ? 1 : 0, uToe: o.toe || [0, 0], uQuick: o.quick || [0, 0, 0, 0, 0], uHead: this.headAt = hd.o.map((v, d) => v + hd.U[d] * .022 - hd.F[d] * .006), uCover: cover }; }
    const same = { ...more, uCam: cam, uView: view, uSun: sun, uAt: o.at, uArmU: this.arm.flat(), uBend: bend }, F = this.F, dot_ = 2 * o.cam.tan / h; /* metres to a dot, at a metre off */ gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.clearDepth(1);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.mapF); gl.viewport(0, 0, this.MAP, this.MAP); gl.clear(gl.DEPTH_BUFFER_BIT); { const S = any ? this.P.shadow2 : this.P.shadow; this.use(S, { ...same, uPass: 1, uSheet: this.sheet }); this.body(S, R, 1, L); }
    const W = any ? F.more : F.what, fig = any ? this.P.figure2 : this.P.figure; gl.bindFramebuffer(gl.FRAMEBUFFER, W.f); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this.use(fig, { ...same, uPass: 0, uSheet: this.sheet, uMap: this.map }); this.body(fig, R, 0, L); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(this.quad);
    const to = f => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.scissor(...(f ? her : all)); }, go = () => gl.drawArrays(gl.TRIANGLES, 0, 3), [u0, u1, u2, u3] = W.t, sky = o.sky || K, m = 1 / (dot_ * o.cam.z), wide = .020 * m; // m: dots to the metre where she stands
    to(F.t1.f); this.use(this.P.tone, { u0, u1, u2, uFirst: 1, uKey: K, uSky: sky, uSides: o.sides || [0, 0], uGo: [wide, 0] }); go(); to(F.t2.f); this.use(this.P.tone, { u0, u1, u2: F.t1.t[0], uFirst: 0, uKey: K, uSky: sky, uSides: o.sides || [0, 0], uGo: [0, wide] }); go();
    const pen = o.pen ?? (L.pen ? .0029 : .0037); to(F.edge.f); if (L.pen) this.use(this.P.edge2, { u0, u1, u2, u3, uTone: F.t2.t[0], uKey: K, uSky: sky, uCam: cam, uDot: dot_, uPen: pen, uLight: L.light ? 1 : 0 }); else this.use(this.P.edge, { u0, u1, u2, uKey: K, uCam: cam, uDot: dot_, uPen: pen }); go(); to(F.pen.f); this.use(this.P.pen, { u0: F.edge.t[0], u1: u0, uWob: L.boil ? Math.max(.6, m * (L.pen ? .0030 : .0042)) : L.pen ? 1e-3 : Math.max(1, m * .0042), uStay: L.boil ? [(o.beat * 137.3) % 971, (o.beat * 71.9) % 877] : [0, 0], uR: Math.min(6, Math.ceil(pen * m * 1.7 + .5)) }); go();
    const washed = L.light || L.water || L.stones || L.rain || L.after; to(washed ? F.laid.f : null); if (washed) { gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.scissor(...all); } const C = o.colours; if (L.after) { /* what she left behind a moment ago, carried over from the last picture and paler every time */ const a = this.gone, dt = a ? o.now - a.t : 9, on = dt >= 0 && dt < .25, t = F.gone; F.gone = F.gone2; F.gone2 = t; to(F.gone.f); gl.disable(gl.SCISSOR_TEST); this.use(this.P.after, { u0, u3, uWas: F.gone2.t[0], uOpen: C.open, uGround: C.ground, uShift: on ? [o.stay[0] - a.stay[0], o.stay[1] - a.stay[1]] : [0, 0], uLess: on ? dt / .2 : 9 }); go(); this.gone = { t: o.now, stay: o.stay }; gl.bindFramebuffer(gl.FRAMEBUFFER, washed ? F.laid.f : null); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); } else this.gone = null; this.use(washed ? this.P.wash2 : this.P.wash, { ...(washed && { u3, uLamp: C.lamp, uOpen: C.open, uCool: C.cool, uDeep: C.deep, uUnder: C.under, uGone: F.gone.t[0], uAfter: L.after ? 1 : 0, uRain: L.rain ? o.rain ?? 0 : 0, uDamp: L.rain ? o.damp ?? 0 : 0, uTime: o.now ?? 0, uAt: o.at, uSlip: [.0046 * m, -.0026 * m], uLight: L.light ? 1 : 0, uWater: L.water ? 1 : 0, uStones: L.stones ? 1 : 0, uS: o.s ?? 1, uWet: o.wet ?? 0, uFront: o.front ?? 99 }), u0, u1, u2, uTone: F.t2.t[0], uInk: F.pen.t[0], uBrush: this.brush, uPaper: this.paper, uMap: this.map, uLit: C.lit, uShade: C.shade, uCast: C.cast, uPenInk: C.ink, uGround: C.ground, uCam: cam, uView: view, uSun: sun, uStay: o.stay, uSize: [w, h], uDot: dot_, uM: m, uFloor: o.floor ?? .5, uFeet: feet }); go(); if (washed) { to(null); if (L.after) gl.scissor(0, 0, w, h); this.use(this.P.lay, { uWash: F.laid.t[0], uInk: F.pen.t[0], uPaper: this.paper, uPenInk: C.ink, uStay: o.stay, uM: m }); go(); } gl.disable(gl.SCISSOR_TEST); gl.bindVertexArray(null); this.box = { her, all };
    if (query) { gl.endQuery(this.timer.TIME_ELAPSED_EXT); this.queries.push(query); }
  }
  timed(each) { const gl = this.gl; while (this.queries.length && gl.getQueryParameter(this.queries[0], gl.QUERY_RESULT_AVAILABLE)) { const q = this.queries.shift(); each(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(q); } }
}
const cro = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nor = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
// what a brush leaves, and what paper is like: made here, no picture is loaded for it. Both can be laid edge to edge
function field(n, cx, cy, seed) { const g = new Float32Array(cx * cy); let s = seed * 2654435761 >>> 0 || 1; for (let i = 0; i < g.length; i++) { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; g[i] = s / 4294967296; } return (x, y) => { const u = x / n * cx, v = y / n * cy, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b), at = (i, j) => g[(j % cy) * cx + i % cx]; return (at(i, j) * (1 - p) + at(i + 1, j) * p) * (1 - q) + (at(i, j + 1) * (1 - p) + at(i + 1, j + 1) * p) * q; }; }
function brushes(n) { const d = new Uint8Array(n * n * 4), a = field(n, 90, 9, 1), a2 = field(n, 200, 20, 2), b = field(n, 9, 9, 3), b2 = field(n, 27, 27, 4), c = field(n, 6, 5, 5), c2 = field(n, 17, 15, 6), e = field(n, 256, 256, 7); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4; d[i] = 255 * (a(x, y) * .62 + a2(x, y) * .38); d[i + 1] = 255 * (b(x, y) * .65 + b2(x, y) * .35); d[i + 2] = 255 * (c(x, y) * .6 + c2(x, y) * .4); d[i + 3] = 255 * e(x, y); } return d; }
function papers(n) { const d = new Uint8Array(n * n * 4), a = field(n, 170, 210, 11), a2 = field(n, 256, 256, 12), b = field(n, 60, 24, 13), c = field(n, 24, 60, 14); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4; d[i] = 255 * Math.min(1, a(x, y) * .48 + a2(x, y) * .32 + b(x, y) * .20); d[i + 1] = 255 * b(x, y); d[i + 2] = 255 * c(x, y); d[i + 3] = 255; } return d; }
