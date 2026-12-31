---
title: Why my fans spun up every time I switched the monitor away
description: With no monitor connected, a few apps on my KDE desktop could keep a CPU core busy drawing for nobody. A small Wayland service fixed it.
started: 2026-10-09
published: 2026-12-30
---

My Linux desktop shares a monitor with another computer through a KVM switch. In October I noticed that when I switched away, the Linux machine's fans would spin up. There was no screen attached and nobody was using it.

KWin, the part of KDE that draws the desktop, was using about 100% of a CPU core. My browser, Claude Desktop and 1Password were using about 35% each.

## Finding the cause

When my KVM switches away, the monitor looks unplugged, and KWin is left with no screens at all. That should be fine. The login screen's copy of KWin had sat for ten hours with no screens and used a minute and a half of CPU.

The timing gave it away. That morning I logged in at 8:31:42, and two seconds later the KVM switched away while my apps were still starting. The spinning began. When the monitor came back at 8:43 it stopped. A minute later the monitor left again, and this time nothing happened.

So it depends on when the apps start. Apps built on Chromium, which includes Electron apps, went into a loop with KWin if they started while there was no screen. If they started with one and lost it later, they were fine.

Two checks backed that up:

- **Pausing the three apps** took KWin from 99% to 0%. Any one of them alone pushed it to about 68%.
- **A brand-new browser profile** started with no screen did it every time, at about 66%. It only happened on native Wayland. Under XWayland it didn't.

1Password did it while starting silently with no window, so it wasn't about drawing anything.

## The fix

You can buy a dummy HDMI plug for this. I did it in software instead.

KWin can already make a virtual screen. It's how KDE's remote desktop tools work. So I have a small Rust program that watches the list of screens. When the last one disappears, it asks KWin for a virtual one. When a real one shows up, it lets the virtual one go. If the program crashes, KWin cleans up after it.

Two details took some finding:

**KWin only offers that feature to programs it knows about.** The program needs a `.desktop` file that names the interface, and `Exec` has to be the full path to the binary. Run `kbuildsycoca6` afterwards so KDE notices it.

```ini
[Desktop Entry]
Type=Application
Name=KWin headless output
Exec=/home/you/.local/bin/kwin-headless-output
NoDisplay=true
X-KDE-Wayland-Interfaces=zkde_screencast_unstable_v1
```

**It has to win the race at login.** The trouble starts when apps launch before there's a screen, so the service has to be ready first. It tells systemd it's ready only once KWin has a screen, and it's ordered ahead of everything that starts apps:

```ini
[Unit]
Before=graphical-session.target xdg-desktop-autostart.target plasma-restoresession.service

[Service]
Type=notify
```

## Did it work?

I tested it with the monitor disconnected:

| Test | KWin's CPU use |
|---|---|
| Service off, browser started with no screen | 66% |
| Service turned on while that browser was still running | 2% |
| New browser started with the service on | 0% |

The virtual screen also goes away when another one appears, and comes back when it leaves. I tested that with a second virtual screen. My notes from that day still list a real flip of the KVM and a login with the KVM switched away as things to check, so take those two as untested.

The proper fix belongs in Chromium or KWin, and mine is a workaround for one desktop. I haven't put the code up. If your machine does the same thing, [email me](mailto:matthew@wooley.dev) and I'll share it. You can check by running `top` over SSH with the monitor switched away.
