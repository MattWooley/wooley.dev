---
title: A toothpaste squeezer you can use with one hand
description: Most tube squeezers need one hand for the tube and another for the key. I'm working on a 3D-printed one you pinch, and I'm on the third version.
started: 2026-12-26
published: 2026-12-30
---

Getting the last of the toothpaste out is a two-handed job. You hold the tube with one hand and roll, press or turn a key with the other. I've been thinking about what that's like if you only have one hand to work with, and trying to make something for it on my 3D printer.

I started by printing a squeezer from MakerWorld. Then I asked Claude Code to design one with a ratchet, and the first idea it came back with had a knob you twist. That's the same problem again, because something has to hold the tube while you twist. So I gave it one rule: it has to work with one hand.

<figure>

![A computer rendering of the squeezer on a toothpaste tube. The flat end of the tube goes into a slot in an upright cylinder, and two paddles stick out of the other side like an open book.](../../assets/blog/one-handed-squeezer/on-a-tube.png)

<figcaption>The third version on a tube. This is a rendering, and the colors are only there to tell the parts apart. The real one is all grey.</figcaption>
</figure>

## How it works

You hold it like a spring hand gripper.

1. **Push the flat end of the tube into the slot.** The opening is flared, so you can find it by feel.
2. **Pinch the two paddles together.** That turns a bar inside, which rolls up the tube and pushes the paste out. A full pinch is designed to be two clicks, and a half pinch one.
3. **Let go.** The paddles spring open and a ratchet keeps the tube from unrolling.

The ratchet is what makes it work with one hand. You never have to hold your progress, so you can let go, put it down, pick up the brush and come back.

<figure>
<video controls muted playsinline preload="none" poster="/blog/one-handed-squeezer/use.jpg" width="720" height="900" style="width: 100%; height: auto" aria-label="Animation of the squeezer in use, described in the steps above and in the caption"><source src="/blog/one-handed-squeezer/use.mp4" type="video/mp4"></video>
<figcaption>How it's meant to move, with a cutaway underneath. It has no sound. The last part shows the hook that keeps it shut in a bag.</figcaption>
</figure>

I asked for that animation because I couldn't follow the written explanation. It's made from the same part files that go to the printer.

## Three versions so far

<figure>

![Two renderings side by side. The first version is large and beige. The third is much smaller, with curved paddles and an orange hook on top.](../../assets/blog/one-handed-squeezer/first-and-third.png)

<figcaption>The first version on the left and the third on the right.</figcaption>
</figure>

| Version | Print time | Plastic | What was wrong |
|---|---|---|---|
| First | 3 hours | 107 g | Big, and the small release tab felt flimsy |
| Second | 2 h 18 min | 74 g | It only clicked now and then |
| Third | 2 h 34 min | 87 g | Just printed |

**The second one** was much smaller, with paddles shaped for a palm and fingers, and a hook to hold it shut for travel. It also barely worked. A cut that made room for the ratchet wheel had shaved the tooth off the part that pushes it. The computer checks had passed because they looked at the drawing of that part and never at the finished shape.

There was a second problem behind that one. The ring around the wheel was open on one side, and under load it would have spread apart and let the teeth slip.

**The third one** has its tooth back, a band that closes the ring, and 27 teeth instead of 24. The checks now look at the finished parts. It came off the printer on December 29. I'll add how it holds up here.

## The parts that still need two hands

It isn't fully one-handed yet, and I don't want to say it is.

- **Changing the tube.** You hold a small tab to free the ratchet while you pull the old tube out. With one hand, you'd have to brace it against something.
- **Putting it together.** It comes off the printer in pieces that have to be slid and snapped into place. That only happens once, and someone else could do it.
- **The cap.** This does nothing for a screw cap. A flip-top tube makes more sense with it.

There's also grip strength. Pinching takes some, and how much is comfortable will be different for everybody. I haven't measured it.

## If this would help you

I've only made it for one tube size so far, about 1¾ inches wide when it's flat. The files aren't public yet, because I want to know it works first.

If you do things one-handed, all the time or just while something heals, I'd like to hear what I've got wrong, and what else around the house is a pain. [Email me](mailto:matthew@wooley.dev).
