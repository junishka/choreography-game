const NAME = /^(\p{Lu}[\p{L}\p{M}'’.\-]*(?: (?:\p{Lu}[\p{L}\p{M}'’.\-]*|de|der|van|von|la|le|of|the))*)\s*:\s+(\S.*)$/su;

// -> { k: 'n' | 's' | 'v', who?, t }
export function parseLine(text) {
  const m = NAME.exec(text);
  if (!m || m[1].length > 34) return { k: 'n', t: text };
  const who = m[1];
  const caps = who === who.toUpperCase() && (who.match(/\p{L}/gu) || []).length > 1;
  return { k: caps ? 'v' : 's', who, t: m[2] };
}

export function parseTag(raw) {
  const i = raw.indexOf(':');
  if (i < 0) return { name: raw.trim().toLowerCase(), value: '' };
  return { name: raw.slice(0, i).trim().toLowerCase(), value: raw.slice(i + 1).trim() };
}

export function parseDance(value) {
  const [id, ...rest] = value.split(/\s+/);
  const out = { id };
  for (const r of rest) { const [k, v] = r.split('='); if (k === 'at') out.at = v; else if (v && Number.isFinite(+v)) out[k] = +v; }
  out.memory = Math.min(1, Math.max(0, out.memory ?? 0.3));
  return out;
}

// "some-id k=v k2=3" -> { id, k: 'v', k2: 3 }
export function parseArgs(value) {
  const out = {}, words = value.split(/\s+/).filter(Boolean); if (words[0] && !words[0].includes('=')) out.id = words.shift();
  for (const w of words) { const i = w.indexOf('='); if (i > 0) { const v = w.slice(i + 1); out[w.slice(0, i)] = v !== '' && Number.isFinite(+v) ? +v : v; } }
  return out;
}

export const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export const readable = id => { const s = id.replace(/[-_]+/g, ' ').trim(); return s.charAt(0).toUpperCase() + s.slice(1); };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const curl = s => s.replace(/(^|[\s(\[\u2014\u2013*_])"/g, '$1\u201c').replace(/"/g, '\u201d')
  .replace(/(^|[\s(\[\u2014\u2013*_\u201c])'(?=\S)(?!\d\ds|em\b|til\b|tis\b|twas\b)/g, '$1\u2018').replace(/'/g, '\u2019').replace(/\.\.\./g, '\u2026');
export const html = s => esc(curl(s))
  .replace(/&lt;(\/?)(i|em|b|strong)&gt;/g, '<$1$2>')
  .replace(/(^|[^\w*])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>')
  .replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g, '$1<em>$2</em>');
