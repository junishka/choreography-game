// Faces drawn as the bodies are drawn (the developer, 31 December: "Yes, imperfection as artistic hallmark"). Who somebody is comes from their portrait: their hair, the colour of their skin, how old they are, and the one or two things they are known by across a room. How it is drawn comes from the game: the few strokes of the same pen and the flat washes that a hand has, and nothing in it that is finer or lighter than their hands are.
// A line wobbles, and two eyes are not quite a pair: they are meant to.
import { SLIM } from './shape.js';
import { NARROW } from './piet.js';
import { ABOUT, BIG as LARGE, SPARE } from './two.js';
import { rgb } from './light.js';
// The colours of a skin and of hair, where they are not those of before: in the order of OF (4 skin, 5 hair, 8 what is grey in it). The skin is that of the hands as well
const hex3 = p => p.map(rgb);
export const TONES = {
  piet: { 4: { c: hex3(['#8b5b48', '#d9ab8f', '#ecccb4']), bare: .18, keep: .65, grey: .75, up: 1.27 }, 5: { c: hex3(['#40261a', '#8a5638', '#bf8c62']), bare: .16, grey: .7, up: 1.14 } },
  noor: { 4: { c: hex3(['#643a29', '#a9724f', '#c69069']), bare: .16, keep: .65, grey: .75, up: 1.30 }, 5: { c: hex3(['#191515', '#3a322f', '#7f766e']), bare: .12, grey: .5, up: 1.08 } },
  berit: { 4: { c: hex3(['#8a5c48', '#d6a98b', '#ebcbb1']), bare: .18, keep: .65, grey: .75, up: 1.27 } },
  bruno: { 4: { c: hex3(['#8d5d44', '#d8ab8a', '#edcdb0']), bare: .18, keep: .65, grey: .75, up: 1.28 }, 5: { c: hex3(['#1c1511', '#3d2e25', '#80684f']), bare: .12, grey: .6, up: 1.10 } },
  pell: { 4: { c: hex3(['#8a5f4c', '#d8b59b', '#efd8c4']), bare: .20, keep: .60, grey: .75, up: 1.27 } } };
const glsl = String.raw, f = v => Number(v).toFixed(5);
// pl: which of them. 0 Berit, 1 Noor, 2 Piet, 3 Bruno, 4 Pell
export const DRAWN_INK = glsl`
float go_(vec2 p, vec2 a, vec2 c, vec2 b, float w){ vec2 d=b-a; float t=clamp(dot(p-a,d)/dot(d,d),0.,1.); return pen(arc(p,a,c,b),w*(.38+.62*sqrt(4.*t*(1.-t)))); } // one stroke with one bend in it, that starts thin and ends thin
void plain(inout int of, inout float mark, inout float tint, inout vec2 flesh){ vec3 r=vR; int pl=uWho<2?uWho:(uDress&7)-1; float I=float(pl), m=float((uDress>>3)&31)/31., shut=uEyes.z;
  if(pl==0) r.x/=${f(SLIM)}; if(pl==2) r.x/=${f(NARROW)}; if(pl==3) r=(r-vec3(${ABOUT.map(f).join()}))/${f(LARGE)}+vec3(${ABOUT.map(f).join()}); if(pl==4) r.x/=${f(SPARE)};
  /* far off a line of the eye would be less than a dot of the page and go: from a head of some sixty dots down Berit's and Noor's hold, about a dot and a half from the side, less from in front, where the eye would close */ float D=pl<2?uFar:0., far=smoothstep(.0038,.0066,D), side=smoothstep(.80,.97,abs(uFrame[0].z)), s=r.x>0.?1.:-1., pro=smoothstep(.55,.92,abs(uFrame[0].z)); r.xy+=vec2(vn(r.xy*62.+I*5.),vn(r.yx*57.+9.+I*3.))*.0009; vec2 q=vec2(abs(r.x),r.y), p=r.xy; // nobody's hand is a ruler
  if(r.z<=.030){ if(q.x>.064){ vec2 e=vec2(r.z,r.y+(pl==2?.001:.005)); mark=max(mark,.62*go_(e,vec2(-.0080,.0125),vec2(-.0330,.0200),vec2(-.0165,-.0165),.0012)); mark=max(mark,.50*go_(e,vec2(-.0085,.0010),vec2(-.0190,.0030),vec2(-.0140,-.0090),.0010)); } return; } // an ear is a hook and a smaller one in it
  // brows
  vec2 A=vec2(.0086,.0226), C=vec2(.0305,.0326), B=vec2(.0532,.0204); float w=.0031, k=.95; if(pl==1){ A=vec2(.0085,.0236); C=vec2(.0300,.0352); B=vec2(.0535,.0212); w=.0038; k=.95; } if(pl==2){ A=vec2(.0106,.0340); C=vec2(.0310,.0392); B=vec2(.0568,.0172); w=.0036; k=.30; } if(pl==3){ A=vec2(.0138,.0302); C=vec2(.0310,.0372); B=vec2(.0482,.0284); w=.0019; k=.86; } if(pl==4){ A=vec2(.0110,.0268); C=vec2(.0330,.0378); B=vec2(.0530,.0212); w=.0019; k=.70; }
  vec2 e=q+(s<0.?vec2(-.0007,.0011):vec2(0.)); { float l=go_(e,A,C,B,w); if(pl==1&&s>0.) l*=smoothstep(.0008,.0022,abs(q.x-.0392+.35*(q.y-.029))); if(pl==2&&l>.35) of=5; mark=max(mark,k*l); } // Noor's is cut in two by an old scar; Piet's are as brown as his hair
  // eyes: the lid, and one dark dot under it
  { vec2 a=vec2(.0176,.0090), c=mix(vec2(.0290,.0244),vec2(.0315,.0030),shut), b=vec2(.0484,.0084); if(pl<2) b=vec2(.0502,.0100); if(pl==0) c=mix(vec2(.0286,.0222),vec2(.0315,.0030),shut); if(pl==2) c=mix(vec2(.0290,.0272),vec2(.0315,.0030),shut); if(pl==4) c=mix(vec2(.0290,.0226),vec2(.0315,.0030),shut); if(pl==3) c=mix(vec2(.0300,.0290),vec2(.0315,.0020),shut); { float w0=pl==3?.0019:pl==0?.0024:.0018, w1=max(w0,D*far*mix(.48,pl==1?.95:.80,side)); if(pl==1) b+=vec2(.0050,-.0012)*far*side; mark=max(mark,go_(e+vec2(0.,(w1-w0)*.7*side),a,c,b,w1)); } float up=mix(mix(a.y,c.y,clamp((e.x-a.x)/(c.x-a.x),0.,1.)),mix(c.y,b.y,clamp((e.x-c.x)/(b.x-c.x),0.,1.)),clamp((e.x-a.x)/(b.x-a.x),0.,1.));
    vec2 E=vec2(.0318,pl==3?.0112:.0116)+vec2(uEyes.x*.0032*s,uEyes.y*.0018), i=e-E; i.x=mix(i.x,(.0793-r.z)*1.35,smoothstep(.95,.995,abs(uFrame[0].z))); float R=pl==3?.0068:pl==1?.0044:.0048; R=max(R,D*far*mix(.80,.90,side)); float li=length(i); if(shut<.6&&e.y<up+.0004){ if(pl==2||pl==4){ if(li<R+.0004){ of=10; mark=max(.55*pen(abs(li-R),.0008),.95*pen(li,.0022)); } } else mark=max(mark,.93*pen(li,R-.0006)); } } // from the side it lies at the front of the eye
  if(pl!=3) mark=max(mark,.40*(1.-.8*pro)*fine(arc(e,vec2(.0245,.0050),vec2(.0360,.0018),vec2(.0462,.0066)),.0008));
  // the nose: one side of it, and the hook under it; from the side its wing
  if(pl==3) mark=max(mark,.72*go_(p,vec2(-.0062,-.0246),vec2(.0008,-.0312),vec2(.0074,-.0252),.0013)); else { float d=pl==2?-.0024:0.; mark=max(mark,.82*go_(p,vec2(-.0112,-.0282+d),vec2(.0004,-.0398+d),vec2(.0118,-.0290+d),.0015)*(1.-.6*pro)); mark=max(mark,.48*go_(p,vec2(.0114,-.0290+d),vec2(.0050,-.0150),vec2(.0074,.0060),.0011)*(1.-pro)); } mark=max(mark,pro*.66*go_(q,vec2(.0165,pl==3?-.0180:-.0215),vec2(.0225,pl==3?-.0220:-.0275),vec2(.0130,pl==3?-.0262:-.0335),.0012));
  // the mouth: one line, a shorter one under it, and a little red that does not quite keep to them
  { float W=mix(pl==3?.0215:.0236,.0175,m), y=pl==2?-.0562:pl==3?-.0506:pl==4?-.0556:-.0538; vec2 a=vec2(-W,y), c=vec2(.0010,y), b=vec2(W+.0010,y); if(pl==0){ a.y-=.0004; c.y-=.0026; b.y+=.0022; } if(pl==1){ c.y+=.0010; b.y-=.0004; } if(pl==2){ a.y-=.0012; c.y+=.0022; } if(pl==3){ a.y+=.0014; c.y-=.0050; b.y+=.0020; } if(pl==4){ a.y-=.0008; c.y+=.0008; b.y-=.0012; }
    float low=.0135*m*sqrt(max(0.,1.-pow(q.x/W,2.))), x=clamp((p.x-a.x)/(b.x-a.x),0.,1.), up=mix(mix(a.y,c.y,x),mix(c.y,b.y,x),x); mark=max(mark,go_(p,a,c,b,pl==4?.0014:.0017)); if(m>.04&&p.y<up&&p.y>up-low) mark=max(mark,.94); if(mark<.3&&of==4&&length((p-vec2(.0014,y-.0046-low))/vec2(W*.78,.0046))<1.) tint=.5; mark=max(mark,.46*go_(p+vec2(0.,low),vec2(-.0085,y-.0112),vec2(.0008,y-.0138),vec2(.0094,y-.0106),.0011)); }
  // what the years have left: two or three strokes for each of them, and none for Bruno
  if(pl==1||pl==2||pl==4){ mark=max(mark,(pl==1?.40:.58)*go_(q,vec2(.0205,-.0218),vec2(.0330,-.0370),vec2(.0318,-.0560),.0011)); mark=max(mark,.46*fine(arc(q,vec2(.0530,.0088),vec2(.0580,.0086),vec2(.0625,.0118)),.0009)); mark=max(mark,.40*go_(p,vec2(-.0270,.0520),vec2(-.0010,.0572),vec2(.0230,.0512),.0010)); }
  if(pl==2||pl==4){ mark=max(mark,.40*go_(p,vec2(-.0180,.0436),vec2(.0040,.0474),vec2(.0290,.0428),.0010)); mark=max(mark,.42*(1.-.8*pro)*go_(e,vec2(.0205,.0008),vec2(.0320,-.0090),vec2(.0440,.0002),.0010)); } if(pl==4) mark=max(mark,.44*go_(p,vec2(.0440,-.0260),vec2(.0490,-.0480),vec2(.0400,-.0700),.0011)); if(pl==0) mark=max(mark,.30*go_(p,vec2(-.0208,-.0225),vec2(-.0310,-.0340),vec2(-.0312,-.0490),.0010));
  // one wash of red on each cheek, laid down with one touch and not twice in the same place
  float red=length((q-vec2(.0425+.0020*s,-.0165+.0012*s))/(pl==3?vec2(.0195,.0150):vec2(.0200,.0135)))+.16*vn(p*90.+I); flesh=vec2(0.,(pl==3?.50:pl==4?.30:.36)*smoothstep(1.15,.62,red)); }
`;
