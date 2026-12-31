---
title: My doorbell, UniFi Protect, and three wrong answers
description: I've been getting a Reolink Wi-Fi doorbell to record properly in UniFi Protect since September. Here's what I blamed, what the measurements said, and what I run now.
started: 2026-09-07
published: 2026-12-30
---

I have a Reolink D340W doorbell and I record my cameras in UniFi Protect. Protect can take third-party cameras over ONVIF, but my recordings had gaps and the live view lagged. I started on it in early September and I was still changing things in December.

What I ended up with is a small Rust service that sits between the two. [go2rtc](https://github.com/AlexxIT/go2rtc) pulls the video from the doorbell, and my service presents it to Protect as an ordinary ONVIF camera with its own address, audio, and motion and doorbell events. Claude Code wrote most of it. Along the way I had the cause wrong more than once.

## Wrong answer one: it's only the frame rate

The first real problem was a setting. The doorbell was sending 15 frames a second at 4,096 kbps, and my setup was telling Protect to expect 20 at 6,144. Correcting those numbers stopped the big gaps, and I wrote down that the network was not the problem.

Then Protect kept showing "Stream Recovery" markers, stutter and smeared frames.

So we built a benchmark. It switched between camera settings in five-minute windows, so every setting got a share of the good and bad Wi-Fi. More than 190 windows later, the bit rate was clearly what mattered:

| Bit rate, 15 fps over TCP | Frozen, day | Frozen, night |
|---|---|---|
| 1,536 kbps | 0.2 s/min | 3.2 s/min |
| 2,048 kbps | 0.7 s/min | 0.8 s/min |
| 3,072 kbps | 4.3 s/min | 5.2 s/min |
| 4,096 kbps | 6 to 19 s/min, day and night together | |

The doorbell's Wi-Fi couldn't reliably carry what I was asking of it. I turned it down to 2,048. UDP never froze, but every lost packet smeared the picture until the next keyframe.

The same setting that froze 0.7 seconds a minute one morning froze 3 to 4 that afternoon. A single test before and after a change would have told me nothing.

## Wrong answer two: the missing capability flag

Protect was pulling video from my service but never asked it for events. For 24 hours the subscription count sat at zero. I found that one of my replies, `GetServices`, didn't mention that events were supported. I fixed that and restarted, and Protect subscribed. I wrote it down as the fix.

In October I ran my service side by side with [Tony's ONVIF-RTSP Server](https://github.com/BigTonyTones/Tonys-Onvf-RTSP-Server), which does the same job. Tony's never sends that information, and Protect subscribed to it anyway. The packet captures showed why: Protect asks for the service list with `IncludeCapability=false`. It was telling me not to send the thing I thought it needed. The restart is what got it to subscribe.

## Wrong answer three: mine must be better

That side-by-side test came out a tie. On a clean link both recorded 100% at 15 frames a second.

- **Mine** used far less memory, about 52 MB with its detector against 283 MB, and returned snapshots in 0.5 seconds instead of 2.9.
- **Tony's** delivered events to Protect in about 0.1 seconds against my 2.7. It also came back better after being off for a few minutes. Protect got stuck reconnecting every ten seconds in 7 of 13 tries with mine, and 2 of 16 with Tony's.

That last one had already bitten me. After a reboot on October 10, my doorbell was recording about a quarter of the time for more than 30 hours before I caught it. I've since changed the service to recover from that and to answer event requests faster.

If you just want a third-party camera in Protect, start with Tony's. It's maintained, it handles many cameras and it has a web page to set it up.

## The night it took the computer down

On December 19 go2rtc stopped producing still images from the doorbell's low-resolution stream. My detector asked for one, gave up after five seconds, and asked again five seconds later. It did that for 18 hours.

go2rtc never noticed that anyone had hung up, so about 6,450 requests sat there waiting for a frame. Around 2 AM something released them all at once and each one started its own copy of ffmpeg. That ate 62 GB of memory in under a minute, killed my desktop session, and the machine had to be hard reset.

I still don't know what set it off. These are the fixes:

- **Put a ceiling on the container.** go2rtc now gets 1 GB of memory and 512 processes. It can still fall over, but it can't take the computer with it.
- **Give every wait a deadline.** go2rtc 1.10 already fixed part of this. My patch limits how many snapshots run at once and stops ffmpeg when the caller leaves. I [reported what's left](https://github.com/AlexxIT/go2rtc/issues/2897) to the project.

```yaml
services:
  go2rtc:
    mem_limit: 1g
    memswap_limit: 1g
    pids_limit: 512
```

## What I run now

In November I tried to have the picture quality follow the Wi-Fi up and down. Protect was still dropping 1,000 to 1,800 seconds of every hour. So I quit chasing quality. The doorbell now sends 1,024 kbps, and my service holds the video for eight seconds to ride out the stalls.

When I switched it on, that cut the loss from about 18 seconds a minute to between 2.5 and 5.6. The Wi-Fi was also calmer at the time, so I can't give the buffer all the credit. The picture is softer and the live view runs about eight seconds behind. It still isn't perfect. Getting past that means better Wi-Fi at the door.

[The code is on GitHub](https://github.com/MattWooley/doorbell-onvif-shim). That copy is from October, so it doesn't have the eight-second buffer or the December snapshot fix yet. If you run it, add the memory limit above. All of this is one doorbell and, for the comparison, one version of Protect (7.2.105), so yours may behave differently.
