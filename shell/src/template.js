export default `<div id="ground" aria-hidden="true"><canvas></canvas></div>
<div id="world" hidden></div>
<div id="desk">
  <main id="book" tabindex="-1"><div id="script" role="log" aria-live="polite"></div>
    <div id="foot">
      <div id="choices" role="group" aria-label="Choices"></div>
      <button id="cue" type="button" aria-label="Next line" hidden></button>
    </div>
    <button id="back" type="button" aria-label="Turn back a page" hidden></button><button id="on" type="button" aria-label="Turn to the next page" hidden></button>
    <svg id="idle" viewBox="0 0 180 90" aria-hidden="true" hidden></svg>
    <div id="turning" hidden></div>
  </main>
</div>
<div id="stage" hidden aria-label="A dance"><p id="counts" aria-hidden="true"></p><p id="stagehint" role="status"></p></div>
<div id="cover" hidden></div>
<nav id="corner"><button id="menubtn" type="button" aria-haspopup="dialog"></button><button id="soundoff" type="button" hidden aria-label="Sound is off. Turn it on"></button></nav>
<p id="notice" role="status" hidden></p>
<dialog id="menu" aria-labelledby="menutitle"><div class="sheet">
  <h2 id="menutitle"></h2>
  <div class="cols"><div>
    <div class="row"><span>Volume</span><div id="volume" class="dial" role="radiogroup" aria-label="Volume"></div></div>
    <div class="row"><span>Sound</span><div id="sound" class="dial" role="radiogroup" aria-label="Sound"></div></div>
    <div class="row"><span>Size</span><div id="size" class="dial" role="radiogroup" aria-label="Text size"></div></div>
    <div class="row"><span>Script</span><div id="type" class="dial" role="radiogroup" aria-label="How the script is set"></div></div>
    <div class="row"><span>Hands</span><div id="deciding" class="dial" role="radiogroup" aria-label="Holding a key, or pressing it"></div></div>
    <div class="row"><span>Counts</span><div id="count" class="dial" role="radiogroup" aria-label="Counts at the foot of a dance"></div></div>
    <div class="row"><span>Moving</span><div id="moving" class="dial" role="radiogroup" aria-label="Movement"></div></div>
    <p id="place"></p>
    <p class="acts"><button type="button" id="take"></button> <button type="button" id="file"></button></p>
    <p id="takemsg" role="status"></p><textarea id="code" readonly rows="2" aria-label="Your place, to copy" hidden></textarea>
    <p class="acts"><button type="button" id="before" aria-expanded="false" aria-controls="return"></button></p>
    <div id="return" hidden><input id="incode" type="text" autocomplete="off" spellcheck="false" aria-label="Paste your place here" placeholder="paste it on this line"> <button type="button" id="openfile"></button><input id="infile" type="file" accept=".txt" hidden></div>
    <p id="loadmsg" role="alert"></p>
    <p class="acts" id="restartbox"></p>
  </div><div id="running"></div></div>
  <p class="acts"><button type="button" id="closemenu"></button></p>
</div></dialog>`;
