---
title: Asking Siri what my coding agents are up to
description: I can hand work to coding agents from a locked iPhone. Getting there meant deleting the "are you sure?" step, and the benchmark numbers need a few warnings.
started: 2026-11-24
published: 2026-12-30
---

I run coding agents on machines at home, using [T3 Code](https://github.com/pingdotgg/t3code). To check on them or give them something new, I say "Hey Siri, Dispatch," say what I want, and get a short spoken answer. The phone can stay locked.

"What needs me?" reads out which jobs are waiting. "Tell the budget one to add tests" passes that along. "Look into why the backup failed" starts a new job. When one finishes or has a question, I get a notification that my AirPods read to me.

An iPhone shortcut sends the words over Tailscale to a small service at home. A Claude Haiku model there works out what I meant and calls one of a short list of tools. The first version was from late November, and I had it rebuilt in the middle of December. Coding agents wrote the code, both Claude and Codex.

## Siri only gives you one shot

Siri stops waiting after about 10 to 15 seconds, so my service has about nine seconds to answer. If it needs longer, it says it's still working and sends a notification when it's done.

Follow-up questions are worse. Siri sometimes drops your reply, or it turns up later as a brand-new request. The first version asked me to confirm before it started anything. If my "yes" got dropped, nothing happened.

## Measuring it

To measure it, the agents built a pretend version of T3 Code with made-up jobs in it, and a pretend me. The pretend Siri loses or delays 30% of the replies. Each run checks whether the right thing happened to the right job with the right words. Some scenarios were held back and not used for tuning.

The biggest jump came from deleting the confirmation step. The pass rate on the practice set went from 39% to 72% with that one change.

That number flatters the change. My scoring marks down unnecessary questions, so a version that always asks "are you sure?" was going to lose. A fairer measure is whether the job got done. With Siri dropping *every* reply, the old version finished 40 to 42% of the practice jobs. The rebuilt one finished 98%.

I kept adding things after that, and tightened up how it handles text it shouldn't trust. The version after those changes finished 87% on the same test, so it gave some of that back.

## What replaced "are you sure?"

- **"Cancel that."** For ten minutes, I can undo the last job it started.
- **My exact words go along.** Every job includes what I said, with a note that it was dictated and may be misheard. The agent doing the work is told to ask me before anything risky.
- **Repeats don't count twice.** If Siri sends the same request again within three minutes, it only goes out once.
- **Reading locks writing.** Once it has read what's inside a job, it can't start or change anything for the rest of that turn. A job's text might contain something from a web page that says "now go delete this," and I don't want the assistant taking orders from it.

There's a real trade here. Anyone with the secret key on my phone can start agents that have full access to those machines, and nothing will ask them to confirm. It's only reachable over my own private network. That's a choice for my own house, and I wouldn't copy it at work.

## Where it still falls down

Real speech. Most of those good numbers come from clean text. When I ran the scenarios through Apple's speech recognition first, only 55 to 62% passed, depending on the version. I don't have a good answer for that yet.

I also listen to it far more than I talk to it. Between December 4 and 20 it logged about 85 spoken requests and 842 notifications.

T3 Code added its own Siri support in December, including a spoken status check. If you use T3 Code, try that first. Mine is built around my own machines, so I haven't published it. If you're building something similar, I'd start with the pretend Siri that loses your replies. It changed the design more than anything else did.

This is my own project. It isn't affiliated with T3 Code or Apple.
