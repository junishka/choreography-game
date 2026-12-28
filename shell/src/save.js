let KEY = 'marking.save.v1', PREFS = 'marking.prefs.v1';
export const setKey = k => { KEY = k + '.save.v1'; PREFS = k + '.prefs.v1'; };
let memorySave = null, memoryPrefs = null;
export let storageWorks = true;

const put = (k, v) => { try { localStorage.setItem(k, v); storageWorks = true; } catch { storageWorks = false; } };
const take = k => { try { return localStorage.getItem(k); } catch { storageWorks = false; return null; } };
const parse = s => { try { return s ? JSON.parse(s) : null; } catch { return null; } };

export const writeSave = s => { memorySave = JSON.stringify(s); put(KEY, memorySave); };
export const readSave = () => parse(take(KEY)) || parse(memorySave);
export const setAside = () => { const s = take(KEY); if (s) put(KEY + '.unreadable', s); };
export const clearSave = () => { memorySave = null; try { localStorage.removeItem(KEY); } catch { storageWorks = false; } };
export const writePrefs = p => { memoryPrefs = p; put(PREFS, JSON.stringify(p)); };
export const readPrefs = () => parse(take(PREFS)) || memoryPrefs || {};

// Save code: MARKING1.<z|p>.<story version>.<checksum>.<base64url>. z is deflate-raw, p is plain (old browsers).
const KEEP = 60; // transcript lines carried in a code; the story state is always complete
const sum = b => { let h = 2166136261; for (const c of b) { h ^= c; h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const b64 = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pipe = async (bytes, t) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(t)).arrayBuffer());

export async function encode(save) {
  const raw = new TextEncoder().encode(JSON.stringify({ ...save, log: save.log.slice(-KEEP) }));
  let kind = 'p', bytes = raw;
  if (typeof CompressionStream === 'function') { try { bytes = await pipe(raw, new CompressionStream('deflate-raw')); kind = 'z'; } catch { /* plain */ } }
  return `MARKING1.${kind}.${save.sv || '0'}.${sum(bytes)}.${b64(bytes)}`;
}
export async function decode(code, version) {
  const m = /^MARKING1\.([zp])\.(\w+)\.(\w+)\.([\w-]+)$/.exec(code.replace(/\s+/g, ''));
  if (!m) throw new Error('This is not a Marking save code. It should begin with MARKING1.');
  if (version && m[2] !== version) throw new Error('This code was made with an earlier version of the script, and that place no longer exists here.');
  let bytes; try { bytes = unb64(m[4]); } catch { bytes = new Uint8Array(); }
  if (sum(bytes) !== m[3]) throw new Error('Part of this code is missing or changed. Copy the whole of it and try again.');
  if (m[1] === 'z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
  return JSON.parse(new TextDecoder().decode(bytes));
}
