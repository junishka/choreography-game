# Hooks for play/src/remembered.js

Copy `remembered.js` to `play/src/`. Then seven insertions; nothing is deleted. Each goes directly after the text quoted, which occurs once in its file. `play/src/main.js` is not touched.

## play/src/world.js

1. After (end of the line)
   `import { Company, REMEMBERED } from './company.js'; // everybody else, the tram, and the places on the stage`
   a new line:
   `import { remember, rememberedView, rememberedAt } from './remembered.js'; // the six who dance on the stage while her hands mark it in the wing`
2. In `update()`, after `this.others(dt); this.companyStep(dt);`
   insert ` remember(this, dt);`
3. In `near()`, after `this.hold_([[b, l, r], ...(this.ambHere ? [[a, l, r]] : [])], h);`
   insert ` { const v = rememberedView(this); if (v) return v; }`
4. In `render()`, after `this.peopleAt(front, g, V, B);`
   insert ` rememberedAt(this, front, g);`
5. In `idle()`, after `|| this.marking) && !this.seated && !this.lying && !this.finale`
   insert `?.me` (so it reads `!this.finale?.me`: her hands go on in this dance and stop in the other)

## play/src/company.js

6. In `danceStage()`, after `danceStage(dt) { const F = this.finale, real = dt;`
   insert ` if (F.kind === 'remembered') return; /* remembered.js keeps its time */`
7. In `stageFloor()`, after `const c = this.company[n]; if (this.finale`
   insert ` && this.finale.kind !== 'remembered'` (the tape crosses stay)

## What it relies on

- `w.marking` on the set `weighhouse-stage` starts it (set by `# dance: inward-marked`, and by a save taken up). There is no hook where the tag is handled.
- `w.busy` is false only on the last line of the chapter (`show()` in main.js). From then on `w.finale` is set, and `watching()`, `skip()`, the M key and the slip do the waiting. If a line is ever added after "One, two, three.", the wait moves to that line by itself. If one of the lines during the dance gets `# auto`, the wait begins at that line instead.
- `w.pinned` holds the arrows while they dance.
