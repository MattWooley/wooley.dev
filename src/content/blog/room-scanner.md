---
title: Measuring a room by walking around it
description: An iPhone app and a graphics card at home turn a walk around a room into a floor plan. How accurate it is, and the rooms it gets wrong.
started: 2026-12-27
published: 2026-12-30
---

I wanted to walk around a room with my iPhone and get a floor plan I could trust, with the walls, doors, windows and furniture in the right places. I'd tried Polycam. The phone got hot, I had to wait, and floor plans need the paid plan.

So I'm building my own. The phone records LiDAR depth and photos and sends them to a computer at home while I'm still walking. A graphics card there turns them into a measured plan and then a 3D model. Nothing leaves the house. Coding agents write the code, and I scan rooms and tell them what's wrong.

It's early and it still gets some rooms wrong. Most of this post is about how it gets checked.

<figure>

![A 3D model of a furnished living room, shown from four sides with the near walls removed. The sofa, armchair, coffee table, TV and windows are easy to recognize, and some edges are ragged.](../../assets/blog/room-scanner/good-room.jpg)

<figcaption>One of the computer-made test rooms after the software rebuilt it, seen from four sides. This is one of the good ones.</figcaption>
</figure>

## Deciding what "good" means first

Before any of the room-building code existed, the targets were written down and committed: typical size error of 2 cm or less, 95% of walls found, and so on. That way I couldn't look at the results later and decide they were what I'd wanted all along.

Then it needed rooms with known answers. There were two kinds:

- **Computer-made rooms,** where the exact size is known. The simulated walk includes sensor noise, drift, mirrors and people in a hurry.
- **Apple's public recordings of real homes,** which come with laser scans to compare against.

Some rooms were for practice. Others were held back and only scored. When a held-back round went badly, the fixes were made on practice rooms and a new unseen set was drawn. The third round is the one that counts:

| Third round, unseen rooms | Target | Result |
|---|---|---|
| Computer-made: typical size error | 2 cm | 1.1 cm |
| Computer-made: 95% of sizes within | 5 cm | **14.4 cm, missed** |
| Computer-made: walls found | 95% | 95.2% |
| Computer-made: doors, windows and passages found | 90% | **87.8%, missed** |
| Real homes: typical wall-to-wall error | 2 cm | 1.8 cm |
| Real homes: 95% of distances within | 5 cm | **7.3 cm, missed** |

There were 15 targets in all, and it met 8. A typical room comes out well. The bad ones are bad enough that you couldn't order cabinets from them without checking.

That 7.3 is also on the lucky side. We scored the same set again after a change that only touched furniture, and it came out at 29.6. One room was coming out differently from run to run. That's since been fixed, so the same scan now gives the same room.

## What goes wrong

<figure>

![Six floor plans. The true walls are grey and the software's walls are red. Four show mistakes, such as a missing corner behind a wardrobe and an alcove that is too deep. Two match closely.](../../assets/blog/room-scanner/plans.png)

<figcaption>Grey is the real room. Red is where the software put the walls, and blue is the furniture and windows it found. The first four are the worst of the set, and the last two are good ones.</figcaption>
</figure>

In the two worst rooms, the ceiling was barely filmed. Furniture hides the bottom of a wall, so the line where it meets the ceiling is often the best evidence there is. If you ever scan a room with any app, point the phone up along every wall once.

My own house found problems the test rooms didn't:

- **A living room cut in half.** One side was only filmed looking down, so the software decided it wasn't part of the room and drew a little over half of it. The app now warns you while you're still standing there.
- **A 15-foot window.** The open side between the living room and kitchen came out as one enormous window. None of the made-up rooms had an open side like that, so no score could have caught it.
- **Where the kitchen ends.** In an open floor plan, nothing you can measure says where one room stops. Now I draw a line on the plan.

One check I could do myself was a tape measure. The office ceiling is 8 feet, and the model says 8 feet 0 inches. That's one measurement, so I'm not reading much into it.

## Should you build this?

Probably not. Apple's RoomPlan is built into the iPhone, and plenty of apps use it. Apple reports finding 95% of walls and 90% of doors, which is about where mine is, on different rooms. If you want to know which walls and doors are there, use that.

I wanted centimeters I could check, a phone that doesn't do the heavy lifting, and recordings I keep, so an old scan can be rebuilt when the software gets better. I haven't measured the heat yet, but the phone didn't get noticeably warm on the first scan.

Next is scanning the same rooms with RoomPlan and mine and going around with a tape measure. I'll post whatever that shows.
