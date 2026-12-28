import { createShell } from './shell.js';
window.shell = createShell({ mount: document.body, story: window.MARKING_STORY, score: window.MarkingScore, scoreVoices: window.MarkingScoreVoices, rendererUrl: window.MARKING_RENDERER });
