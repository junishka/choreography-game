# Chapter two's words, mended after Gemini's reading

The developer, on hearing Gemini's review (`words-review-gemini.md`): "Let's work on them". Sixteen lines of `story/chapter2.ink` are changed, on the Mac, on 30 December. No tag, variable, choice or id is changed; two tags (`pace: walk` and the aim after the telephone) moved one line down with the last line of the bench.

**To put them into another copy of the script:** `python3 design/chapter2/words-mends.py story/chapter2.ink`. It changes each line that is still there as it was, leaves alone and names each one that is not, and can be run twice.

**What was taken from the review and what was not.**
- Taken: the four slips of continuity (the shirt, the envelope twice, Sunday), the ticket joke's missing ground, the mother's line, the turn talked over, the spine out of its manner, Berit's bare questions on the bench, the glass joke's third telling, "nobody lets them stop", each ending running into Pell, and the three lines on the square.
- Not taken: cutting the first line of the chapter and the line that says what the ear is (the chapters are played days apart); "I thought that it might be for me" (it is the joke); Pell's "If you looked frightened, she'll know" (chapter three's first question is "Was I frightened that night?"); "I'd have had to find the other sock"; "I'm letting you know that I know"; taking the envelope with her from the store (he takes it out himself on the bench).
- A whole path reads about 20 words longer. The bench is one line shorter in its questions and one line longer at the envelope.

**Checked.** It compiles with no messages; 1,000 random paths as before; the built game played by keyboard from the bench to the end (open the letter, restore): three rounds, three dances, `walked by itself []`, `errors []`. **Not run:** the studio, store and square in the built game; the other two endings in the built game. **`words.md` is not made again:** it still shows the lines as they were.

## Each line, as it was and as it is

**1. Store: the shirt she never found, if she looked at the poster and the envelope.**

Was:

> You take a shirt out to him, and stop. He's dancing the end again, for nobody.

Now:

> You take a grey shirt from the box, and stop. He's dancing the end again, for nobody.

**2. Store: a count cut, a dancer cut: said so that it cannot be read as the count.**

Was:

> So he bought thirteen, and then he cut somebody.

Now:

> So he bought for thirteen dancers, and then he cut one.

**3. Studio: the joke had no ground: nothing had said she was not in Herring.**

Was:

> Casimir: Did you buy a ticket?

Now:

> Casimir: You weren't in Herring. Did you buy a ticket?

**4. Studio: her hands have just counted his twelve; what he saw in the mirror was twenty years ago.**

Was:

> Berit: Then you know it was thirteen.

Now:

> Berit: Then you saw me get to thirteen.

**5. Studio again: the glass joke for the third time in a row; the walk backwards stays, without the reason.**

Was:

> He goes to the door backwards, so as not to turn his back on the mirror.

Now:

> He goes to the door backwards. He has had practice.

**6. Bench: three bare questions from Berit in a row become two, and one of them is hers.**

Was:

> Berit: Why would I have been nervous?
> Casimir: That was me, I'm afraid. I told you there was a famous director in row F, who'd come to look at you.
> Berit: When did you tell me that?
> Casimir: Just before we started. I meant it as a present. It was too much for you.
> Berit: What did I say?

Now:

> Berit: Nervous of what?
> Casimir: That was me, I'm afraid. Just before we started, I told you a famous director was in row F. He'd come to look at you.
> Casimir: I meant it as a present. It was too much for you.
> Berit: What did I say to my present?

**7. Bench: shorter, in the scene that is longest.**

Was:

> Berit: Ambrose thinks it was his fault. He thinks the pair of shoes he put out for you was pointing the wrong way.

Now:

> Berit: Ambrose thinks it was his fault. He thinks he put my shoes out pointing the wrong way.

**8. Bench: the envelope: how it got here from the shelf, or what it is if she never saw it.**

Was:

> Casimir: A year's work abroad. The director gave it to me for you, the morning after. # act: envelope-out

Now:

> Casimir: A year's work abroad. The director gave it to me for you, the morning after. # act: envelope-out
>     HANDS: Ours. He went back for it.
>     It's an envelope, gone yellow and still stuck down. Your name is on it.

**9. Bench: what his mother noticed, and Sunday is arranged before the aim names it.**

Was:

> Casimir: She says she noticed. # pace: walk # aim: Go home, and get some people for Sunday.

Now:

> Casimir: She says she wondered where it had gone.
> Berit: Sunday, at the Weighhouse. Bring a dry shirt. # pace: walk # aim: Go home, and get some people for Sunday.

**10. Stage: the spine in its own manner, and not explaining Mags's line.**

Was:

> SPINE: That did not settle it.

Now:

> SPINE: One had hoped for more.

**11. Stage: the turn of the chapter gets a moment before Casimir talks over it, and the ear's line has its noun.**

Was:

> EAR: I still had it. I couldn't tell you where you were.

Now:

> EAR: I had the count. I couldn't tell you where you were in it.
> Oskar still has your elbow. You let him keep it for a count. # beat

**12. Stage, remake: who holds them there.**

Was:

> On thirteen they all look back, and nobody lets them stop looking.

Now:

> On thirteen they all look back, and Casimir doesn't let them stop.

**13. Stage, after: each ending ran straight into the next errand.**

Was:

> Pell: Noor Haddix is next. She drives a crane in the harbour.

Now:

> Pell: That's two. Noor Haddix is next. She drives a crane in the harbour.

**14. Square: answers his shop window, and says why they go in among the crowd.**

Was:

> Berit: Come on. You're in the middle, with me.

Now:

> Berit: Then watch them now. In the middle, with me.

**15. Square: his voice, and it no longer gives the thirteenth count away.**

Was:

> Casimir: Backwards, Berit! That's the way back! You run home, and you keep looking at where you've been!

Now:

> Casimir: Backwards, Berit! That's how the way back goes. You look at where you've been.

**16. Square: found, not recited.**

Was:

> Berit: Whoever's last. That's the thirteenth count. In the dance you all got across, and then you looked back for the one who hadn't.

Now:

> Berit: Whoever's last. That's your thirteenth count, Casimir. You all got across, and then you looked back for the one who hadn't.
