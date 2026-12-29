// Ink owns what is said, the choices, and the order of things. This turns lines and tags into events and nothing else.
import { Story } from '../vendor/inkjs/ink.mjs';
export function parseTags(tags) { const o = {}; for (const t of tags || []) { const m = t.match(/^\s*([\w-]+)\s*(?::\s*(.*))?$/); if (!m) continue; if (/^(aim|until|way)$/.test(m[1])) { o[m[1]] = (m[2] || '').trim(); continue; } const [head, ...rest] = (m[2] || '').trim().split(/\s+/); o[m[1]] = head || true; for (const r of rest) { const [k, v] = r.split('='); if (v !== undefined) (o[m[1] + '.'] ||= {})[k] = v; } } return o; }
export function createTale(json, saved, from) { // from: the knot to begin at. Without it, the chapter's own beginning
  const ink = new Story(json); ink.onError = m => console.warn('ink:', m); if (saved) ink.state.LoadJson(saved); else if (from) { ink.Continue(); ink.ChoosePathString(from, false); } // inside the chapter's tunnel, so that it can end as it should
  return {
    ink, get more() { return ink.canContinue; },
    next() { while (ink.canContinue) { const raw = ink.Continue().trim(), tags = parseTags(ink.currentTags); if (!raw && !Object.keys(tags).length) continue; const m = raw.match(/^([A-Z][\w' ]{0,18}):\s+(.*)$/); return { who: m ? m[1] : null, voice: !!m && /^[A-Z]{2,}$/.test(m[1]), text: m ? m[2] : raw, tags }; } return null; },
    choices: () => ink.currentChoices.map((c, i) => { let text = c.text; const tags = parseTags(c.tags); return { i, text: text.trim(), at: tags.at, do: tags.do || 'touch', near: tags.near, away: tags.away, learned: tags.learned, decision: tags.decision, voice: tags.voice, say: tags.say }; }),
    choose: i => ink.ChooseChoiceIndex(i), set(k, v) { try { ink.variablesState[k] = v; } catch (e) { console.warn(e.message); } }, get: k => ink.variablesState[k],
    bark(scene, what, how) { const f = ['c02_', ''].map(c => c + 'bark_' + scene.replace(/-/g, '_')).find(f => ink.HasFunction(f)) || ''; /* a later chapter has its own for a place the first one has too */ if (!ink.HasFunction(f)) return undefined; const r = ink.EvaluateFunction(f, [what, how], true); return (r.output || '').trim(); },
    say(f) { return ink.HasFunction(f) ? (ink.EvaluateFunction(f, [], true).output || '').trim() : ''; },
    save: () => ink.state.ToJson(),
  };
}
