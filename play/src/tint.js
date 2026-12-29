// The room's light put on somebody by the graphics card. among() in world.js used to do this with three passes between two 2D
// canvases, which a browser draws slowly once a WebGL picture is in them: 60 ms a frame in the shop on a fast laptop, a fifth of a
// second in Chrome. This is the same arithmetic in one pass, to the same size, so the picture is the one it was.
//   1. lightened with the room's ink: their black is that brown-black
//   2. multiplied by the wash, the uneven colour of the paper, which starts at their feet
//   3. multiplied by the room's light
// Each is laid on through the figure's own shape, as a 2D canvas does it (the colour cut to her shape, then blended and drawn
// over), which is why a soft edge comes out a little firmer each time. Colours are premultiplied throughout, as they are there.
const VS = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`, FS = `#version 300 es
precision highp float; uniform sampler2D uFig, uWash; uniform vec4 uBox; uniform vec3 uWashAt, uInk, uLight; uniform vec2 uWashSize; uniform float uTop, uWashA, uMuch; out vec4 o;
vec3 q(vec3 v) { return floor(v * 255. + .5) / 255.; } float q(float v) { return floor(v * 255. + .5) / 255.; } // a canvas keeps each colour in 256 steps, after every pass: so does this
void main() {
  vec2 p = vec2(gl_FragCoord.x, uTop - gl_FragCoord.y), uv = (p - uBox.xy) / uBox.zw; // pixels from the top left, as a 2D canvas counts them
  vec4 d = texture(uFig, uv) * step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.), w = texture(uWash, (p - uWashAt.xy) / (uWashAt.z * uWashSize));
  vec3 c = q(d.rgb), s = q(uInk * q(d.a)); float a = q(d.a), sa = a; c = q(s + c - min(s * a, c * sa)); a = q(sa + a - sa * a); // lighten
  s = q(w.rgb * a) * uWashA; sa = q(w.a * a) * uWashA; c = q(s * (1. - a) + c * (1. - sa) + s * c); a = q(sa + a - sa * a); // multiply
  s = q(uLight * a) * uMuch; sa = a * uMuch; c = q(s * (1. - a) + c * (1. - sa) + s * c); a = q(sa + a - sa * a); // multiply
  o = vec4(c, a);
}`;
const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
export class Tint {
  constructor() {
    const c = this.c = document.createElement('canvas'); c.width = c.height = 16; const gl = this.gl = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('no WebGL2 for the light');
    const sh = (kind, src) => { const s = gl.createShader(kind); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }, P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P));
    gl.useProgram(P); this.u = {}; for (const n of ['uFig', 'uWash', 'uBox', 'uWashAt', 'uWashSize', 'uTop', 'uInk', 'uLight', 'uWashA', 'uMuch']) this.u[n] = gl.getUniformLocation(P, n); gl.uniform1i(this.u.uFig, 0); gl.uniform1i(this.u.uWash, 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const tex = (unit, wrap) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }; tex(0, gl.CLAMP_TO_EDGE); tex(1, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  }
  ok() { return !this.gl.isContextLost(); }
  // fig: the canvas her picture is on. W, H: the size of the picture wanted, in pixels. box: where hers lies in it, [x, y, w, h] from the top left.
  // o: { ink, light, much, wash (an image, or nothing), washA, washAt: [x, y, pixels to one of the wash's own] }. The picture is in the top left corner of the canvas this returns
  draw(fig, W, H, box, o) {
    const gl = this.gl, c = this.c, u = this.u; const cw = Math.max(256, Math.ceil(W / 256) * 256), ch = Math.max(256, Math.ceil(H / 256) * 256); if (c.width < W || c.height < H || c.width * c.height > W * H * 4 && (c.width !== cw || c.height !== ch)) { c.width = cw; c.height = ch; } // it is kept a little large: while the view closes in it would otherwise be made anew every frame
    gl.clear(gl.COLOR_BUFFER_BIT); gl.viewport(0, c.height - H, W, H); gl.uniform1f(u.uTop, c.height); gl.uniform4f(u.uBox, ...box); // cleared whole: a bigger picture from before, left beside this one, shows as a line along its edge when it is laid in between pixels
    gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fig);
    if (this.wash !== o.wash) { this.wash = o.wash; gl.activeTexture(gl.TEXTURE1); if (o.wash) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, o.wash); gl.uniform2f(u.uWashSize, o.wash?.naturalWidth || 1, o.wash?.naturalHeight || 1); }
    gl.uniform3f(u.uWashAt, ...o.washAt); gl.uniform1f(u.uWashA, o.wash ? o.washA : 0); gl.uniform3f(u.uInk, ...rgb(o.ink)); gl.uniform3f(u.uLight, ...rgb(o.light)); gl.uniform1f(u.uMuch, o.much);
    gl.drawArrays(gl.TRIANGLES, 0, 3); return c;
  }
}
