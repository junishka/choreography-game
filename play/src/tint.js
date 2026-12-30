// The room's light put on somebody by the graphics card. among() in world.js used to do this with three passes between two 2D
// canvases, which a browser draws slowly once a WebGL picture is in them: 60 ms a frame in the shop on a fast laptop, a fifth of a
// second in Chrome. This is the same arithmetic in one pass, to the same size, so the picture is the one it was.
//   1. lightened with the room's ink: their black is that brown-black
//   2. multiplied by the wash, the uneven colour of the paper, which starts at their feet
//   3. multiplied by the room's light
// and then, where the place says where its light comes from (light.js), once more:
//   4. as bright as it is where they stand, with a second wash on the side away from the light and the near edge a little lighter. A pixel is on the shade side when the paper is bare a hand's breadth further from the light:
//      so every arm and leg has its own, and the edge of it wanders as a brush does
//   5. on wet ground, some of them again under their feet: short, dim, and only where the water lies
// Each is laid on through the figure's own shape, as a 2D canvas does it (the colour cut to her shape, then blended and drawn
// over), which is why a soft edge comes out a little firmer each time. Colours are premultiplied throughout, as they are there.
const VS = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`, FS = `#version 300 es
precision highp float; uniform sampler2D uFig, uWash; uniform vec4 uBox; uniform vec3 uWashAt, uInk, uLight; uniform vec2 uWashSize; uniform float uTop, uWashA, uMuch; uniform vec3 uTone, uDark, uLamp; uniform vec2 uToward; uniform float uSide, uM, uFoot, uWet, uBeat; out vec4 o;
vec3 q(vec3 v) { return floor(v * 255. + .5) / 255.; } float q(float v) { return floor(v * 255. + .5) / 255.; } // a canvas keeps each colour in 256 steps, after every pass: so does this
float dot1(vec2 i) { return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); } float N(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(dot1(i), dot1(i + vec2(1., 0.)), f.x), mix(dot1(i + vec2(0., 1.)), dot1(i + 1.), f.x), f.y); }
vec4 fig(vec2 p) { vec2 uv = (p - uBox.xy) / uBox.zw; return texture(uFig, uv) * step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.); } // pixels from the top left, as a 2D canvas counts them
vec4 them(vec2 p) {
  vec4 d = fig(p), w = texture(uWash, (p - uWashAt.xy) / (uWashAt.z * uWashSize));
  vec3 c = q(d.rgb), s = q(uInk * q(d.a)); float a = q(d.a), sa = a; c = q(s + c - min(s * a, c * sa)); a = q(sa + a - sa * a); // lighten
  s = q(w.rgb * a) * uWashA; sa = q(w.a * a) * uWashA; c = q(s * (1. - a) + c * (1. - sa) + s * c); a = q(sa + a - sa * a); // multiply
  s = q(uLight * a) * uMuch; sa = a * uMuch; c = q(s * (1. - a) + c * (1. - sa) + s * c); a = q(sa + a - sa * a); // multiply
  if (uM > 0. && a > 0.) {
    vec2 u = (p - uWashAt.xy) / uM; float n = .65 * N(u * 19.) + .35 * N(u * 58.), wide = (.45 + 1.1 * n) * .058 * uM;
    float shade = .62 * smoothstep(.3, .7, 1. - fig(p - uToward * wide).a) + .38 * smoothstep(.3, .7, 1. - fig(p - uToward * wide * .42).a), near = smoothstep(.3, .7, 1. - fig(p + uToward * wide * .4).a) * (1. - shade);
    c *= uTone * mix(vec3(1.), uDark, shade * uSide); c = min(c * (1. + uLamp * near * uSide * 1.1), vec3(a));
  }
  return vec4(c, a);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uTop - gl_FragCoord.y); o = them(p);
  if (uWet > 0. && p.y > uFoot) { // the water: flat patches, fewer further from the feet, each with its piece of them moved a little to the side
    float down = (p.y - uFoot) / uM, x = (p.x - uWashAt.x) / uM, row = floor(down * 46. + N(vec2(x * 5., 3.)) * 1.6), lies = N(vec2(x * 7. + row * 3.7, row * 1.31)) + .3 * N(vec2(x * 31., row)), k = smoothstep(.36, .46, lies - down * .6) * (1. - smoothstep(.2, .42, down));
    vec2 from = vec2(p.x + (N(vec2(row * .9, uBeat * .37)) - .5) * (.02 + down * .12) * uM, uFoot - (p.y - uFoot) * 2.3); if (k > 0.) { vec4 r = them(from); r.rgb = min(r.rgb * 1.15 + uTone * .05 * r.a, vec3(r.a)); o += r * k * uWet * (1. - o.a); }
  }
}`;
const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
export class Tint {
  constructor() {
    const c = this.c = document.createElement('canvas'); c.width = c.height = 16; const gl = this.gl = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('no WebGL2 for the light');
    const sh = (kind, src) => { const s = gl.createShader(kind); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }, P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P));
    gl.useProgram(P); this.u = {}; for (const n of ['uFig', 'uWash', 'uBox', 'uWashAt', 'uWashSize', 'uTop', 'uInk', 'uLight', 'uWashA', 'uMuch', 'uTone', 'uDark', 'uLamp', 'uToward', 'uSide', 'uM', 'uFoot', 'uWet', 'uBeat']) this.u[n] = gl.getUniformLocation(P, n); gl.uniform1i(this.u.uFig, 0); gl.uniform1i(this.u.uWash, 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const tex = (unit, wrap) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }; tex(0, gl.CLAMP_TO_EDGE); tex(1, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  }
  ok() { return !this.gl.isContextLost(); }
  // fig: the canvas her picture is on. W, H: the size of the picture wanted, in pixels. box: where hers lies in it, [x, y, w, h] from the top left.
  // o: { ink, light, much, wash (an image, or nothing), washA, washAt: [x, y, pixels to one of the wash's own], cast (the light where they stand: light.js, or nothing) }. The picture is in the top left corner of the canvas this returns
  draw(fig, W, H, box, o) {
    const gl = this.gl, c = this.c, u = this.u; const cw = Math.max(256, Math.ceil(W / 256) * 256), ch = Math.max(256, Math.ceil(H / 256) * 256); if (c.width < W || c.height < H || c.width * c.height > W * H * 4 && (c.width !== cw || c.height !== ch)) { c.width = cw; c.height = ch; } // it is kept a little large: while the view closes in it would otherwise be made anew every frame
    gl.clear(gl.COLOR_BUFFER_BIT); gl.viewport(0, c.height - H, W, H); gl.uniform1f(u.uTop, c.height); gl.uniform4f(u.uBox, ...box); // cleared whole: a bigger picture from before, left beside this one, shows as a line along its edge when it is laid in between pixels
    gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fig);
    if (this.wash !== o.wash) { this.wash = o.wash; gl.activeTexture(gl.TEXTURE1); if (o.wash) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, o.wash); gl.uniform2f(u.uWashSize, o.wash?.naturalWidth || 1, o.wash?.naturalHeight || 1); }
    gl.uniform3f(u.uWashAt, ...o.washAt); gl.uniform1f(u.uWashA, o.wash ? o.washA : 0); gl.uniform3f(u.uInk, ...rgb(o.ink)); gl.uniform3f(u.uLight, ...rgb(o.light)); gl.uniform1f(u.uMuch, o.much);
    const L = o.cast; gl.uniform1f(u.uM, L ? L.m : 0); gl.uniform1f(u.uWet, L ? L.wet : 0); if (L) { gl.uniform3f(u.uTone, ...L.tone); gl.uniform3f(u.uDark, ...L.dark); gl.uniform3f(u.uLamp, ...L.lamp); gl.uniform2f(u.uToward, L.toward[0], -L.toward[1]); gl.uniform1f(u.uSide, L.side); gl.uniform1f(u.uFoot, L.foot); gl.uniform1f(u.uBeat, L.beat); }
    gl.drawArrays(gl.TRIANGLES, 0, 3); return c;
  }
}
