# Chapter two's words, mended along Gemini's reading. Each change is the exact line as it was and the line in its place.
# Run: python3 mend.py story/chapter2.ink [--list out.md]. A line that is no longer in the file as it was is reported and left alone.
import sys
E = [
 ("store", "the shirt she never found, if she looked at the poster and the envelope",
  "You take a shirt out to him, and stop. He's dancing the end again, for nobody.",
  "You take a grey shirt from the box, and stop. He's dancing the end again, for nobody."),
 ("store", "a count cut, a dancer cut: said so that it cannot be read as the count",
  "So he bought thirteen, and then he cut somebody.",
  "So he bought for thirteen dancers, and then he cut one."),
 ("studio", "the joke had no ground: nothing had said she was not in Herring",
  "    Casimir: Did you buy a ticket?",
  "    Casimir: You weren't in Herring. Did you buy a ticket?"),
 ("studio", "her hands have just counted his twelve; what he saw in the mirror was twenty years ago",
  "    Berit: Then you know it was thirteen.",
  "    Berit: Then you saw me get to thirteen."),
 ("studio again", "the glass joke for the third time in a row; the walk backwards stays, without the reason",
  "He goes to the door backwards, so as not to turn his back on the mirror.",
  "He goes to the door backwards. He has had practice."),
 ("bench", "three bare questions from Berit in a row become two, and one of them is hers",
  "Berit: Why would I have been nervous?\n\nCasimir: That was me, I'm afraid. I told you there was a famous director in row F, who'd come to look at you.\n\nBerit: When did you tell me that?\n\nCasimir: Just before we started. I meant it as a present. It was too much for you.\n\nBerit: What did I say?",
  "Berit: Nervous of what?\n\nCasimir: That was me, I'm afraid. Just before we started, I told you a famous director was in row F. He'd come to look at you.\n\nCasimir: I meant it as a present. It was too much for you.\n\nBerit: What did I say to my present?"),
 ("bench", "shorter, in the scene that is longest",
  "Berit: Ambrose thinks it was his fault. He thinks the pair of shoes he put out for you was pointing the wrong way.",
  "Berit: Ambrose thinks it was his fault. He thinks he put my shoes out pointing the wrong way."),
 ("bench", "the envelope: how it got here from the shelf, or what it is if she never saw it",
  "Casimir: A year's work abroad. The director gave it to me for you, the morning after. # act: envelope-out\n",
  "Casimir: A year's work abroad. The director gave it to me for you, the morning after. # act: envelope-out\n\n{ c02_saw_envelope:\n    HANDS: Ours. He went back for it.\n- else:\n    It's an envelope, gone yellow and still stuck down. Your name is on it.\n}\n"),
 ("bench", "what his mother noticed, and Sunday is arranged before the aim names it",
  "Casimir: She says she noticed. # pace: walk # aim: Go home, and get some people for Sunday.",
  "Casimir: She says she wondered where it had gone.\n\nBerit: Sunday, at the Weighhouse. Bring a dry shirt. # pace: walk # aim: Go home, and get some people for Sunday."),
 ("stage", "the spine in its own manner, and not explaining Mags's line",
  "    SPINE: That did not settle it.",
  "    SPINE: One had hoped for more."),
 ("stage", "the turn of the chapter gets a moment before Casimir talks over it, and the ear's line has its noun",
  "EAR: I still had it. I couldn't tell you where you were.\n",
  "EAR: I had the count. I couldn't tell you where you were in it.\n\nOskar still has your elbow. You let him keep it for a count. # beat\n"),
 ("stage, remake", "who holds them there",
  "On thirteen they all look back, and nobody lets them stop looking.",
  "On thirteen they all look back, and Casimir doesn't let them stop."),
 ("stage, after", "each ending ran straight into the next errand",
  "Pell: Noor Haddix is next. She drives a crane in the harbour.",
  "Pell: That's two. Noor Haddix is next. She drives a crane in the harbour."),
 ("square", "answers his shop window, and says why they go in among the crowd",
  "Berit: Come on. You're in the middle, with me.",
  "Berit: Then watch them now. In the middle, with me."),
 ("square", "his voice, and it no longer gives the thirteenth count away",
  "Casimir: Backwards, Berit! That's the way back! You run home, and you keep looking at where you've been!",
  "Casimir: Backwards, Berit! That's how the way back goes. You look at where you've been."),
 ("square", "found, not recited",
  "Berit: Whoever's last. That's the thirteenth count. In the dance you all got across, and then you looked back for the one who hadn't.",
  "Berit: Whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't."),
]
p = sys.argv[1]; s = open(p).read(); done = []; missed = []
for where, why, a, b in E:
    if s.count(b) == 1: done.append((where, why, a, b))
    elif s.count(a) == 1: s = s.replace(a, b); done.append((where, why, a, b))
    else: missed.append((where, a))
open(p, 'w').write(s)
print('changed', len(done), 'of', len(E)); [print('  NOT FOUND:', w, '|', a[:70]) for w, a in missed]
if '--list' in sys.argv:
    q = lambda t: '\n'.join('> ' + l for l in t.strip().split('\n') if l.strip() and not l.strip().startswith(('{', '}', '- else')))
    open(sys.argv[sys.argv.index('--list') + 1], 'w').write('\n\n'.join(f"**{i + 1}. {w.capitalize()}: {y}.**\n\nWas:\n\n{q(a)}\n\nNow:\n\n{q(b)}" for i, (w, y, a, b) in enumerate(done)) + '\n')
