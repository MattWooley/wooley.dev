---
title: Putting a LAN-only Bambu P2S on my lock screen
description: Taking a Bambu printer off the cloud costs you the Handy app. Here's how I got the live view, fault alerts and lock screen progress back with Home Assistant and a small push server, with numbers from four real prints.
started: 2026-12-22
published: 2026-12-23
---

I run my Bambu Lab P2S in LAN Only mode with Developer Mode on, because I don't want a vendor's cloud between me and my printer. That costs you Bambu Handy: no camera on your phone, no progress, no message when a print goes wrong. I was a little envious of everyone who still had it.

So I asked for the Handy experience back, running on my own network. This is how its first four prints went, and what I changed afterwards.

<figure class="shots">

![The printer dashboard on an iPhone. It shows live video of a first layer, 7% done, 1 hour 44 minutes left, and Pause and Stop buttons. The Dynamic Island above it also reads 7%.](../../assets/blog/p2s-lock-screen/printing.png)

![The dashboard's History tab, with a photo of a finished plate, how long it took and how much filament it used.](../../assets/blog/p2s-lock-screen/history.png)

<figcaption>The dashboard during a print, and the photo it keeps of every finished plate. The bolt and percentage in the Dynamic Island are the Live Activity. It has since switched to showing the time left.</figcaption>
</figure>

Claude Code wrote nearly all of it. I said what I wanted, used it on real prints and reported what was off. The first version of the dashboard, the alerts and the lock screen wiring took it about 25 minutes.

## Other people got here first

I went looking before posting this, and the idea isn't new:

- [bambu-gateway](https://github.com/leolobato/bambu-gateway) and its iOS app are the closest to mine. The server talks to the printer over the LAN and sends Live Activity updates through Apple with your own key, which takes a paid Apple Developer account. So does mine.
- [ha-bambu-live-activity](https://github.com/rohanod/ha-bambu-live-activity) and [SteeeveAT's blueprint](https://github.com/SteeeveAT/ha-blueprints) (in German) use the Live Activities built into [Home Assistant's own iOS app](https://companion.home-assistant.io/docs/notifications/live-activities).
- [BamBuddy](https://apps.apple.com/us/app/id6790214398) is an App Store app that works with a self-hosted [Bambuddy](https://github.com/maziggy/bambuddy) server, or directly with the printer in LAN mode. Live Activities are in its paid tier.

If you want this on your phone tonight, start with BamBuddy or one of the Home Assistant ones. Mine makes sense because I already had LiveStatus, a small iOS app and server set up a week earlier to put coding agents and builds on my lock screen. The printer became one more thing that posts to it.

What I can add is how the pieces behave on a real P2S.

## From the nozzle to the lock screen

<ol class="flow">
<li><span class="flow__box"><strong>Bambu P2S</strong><span>LAN Only, Developer Mode and Liveview turned on</span></span></li>
<li><span class="flow__via">MQTT and video over the LAN</span><span class="flow__box"><strong>Home Assistant</strong><span>The ha-bambulab integration, a custom dashboard card and four automations</span></span></li>
<li><span class="flow__via">HTTPS over Tailscale</span><span class="flow__box"><strong>LiveStatus server</strong><span>A small Swift service on a Mac mini</span></span></li>
<li><span class="flow__via">Apple’s push service</span><span class="flow__box"><strong>iPhone</strong><span>Lock screen and Dynamic Island</span></span></li>
</ol>

[ha-bambulab](https://github.com/greghesp/ha-bambulab) does the hard part. It speaks the printer's local protocol and turned my P2S and its AMS into 95 Home Assistant entities. Each time the progress changes, an automation builds a small status and posts it to the server. Trimmed a little, it looks like this:

```yaml
actions:
  - variables:
      body: >
        {{ {
          'id': 'p2s-print',
          'source': 'home',
          'title': states('sensor.p2s_task_name'),
          'state': 'waiting' if is_state('sensor.p2s_print_status', 'pause')
                   else 'running',
          'progress': (states('sensor.p2s_print_progress')
                       | float(0) / 100) | round(2),
          'ends_at': (as_timestamp(now())
                      + states('sensor.p2s_remaining_time')
                        | float(0) * 3600) | int
                     if is_state('sensor.p2s_print_status', 'running')
                     else none,
          'url': 'homeassistant://navigate/p2s-printer/printer'
        } }}
  - action: shell_command.livestatus_update
    data:
      body: "{{ body }}"
```

The first post for an `id` starts a Live Activity on the phone and later ones update it. An `end` call turns it green or red and clears it half an hour later.

One hop isn't local. Live Activity pushes go through Apple, so the print's name, progress, finish time and a small picture of the model do too.

Starting is the awkward bit. Apple hands out one token for starting activities, and [a separate token for each activity](https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications) once it's running. The server sends the start, then waits for the phone to wake up and report the new token back over Tailscale. Until that arrives it can't update anything, so it holds on to the latest status. An early test took 163 seconds. The four prints took one to three seconds each.

## Every percent was a push

Home Assistant's app can show Live Activities by itself, so a separate server needs a reason. Mine is the push limit. Home Assistant allows [500 notifications a day per phone](https://companion.home-assistant.io/docs/notifications/notification-details), each Live Activity update counts as one, and my fault alerts come out of the same 500.

<figure>
<div class="pushes">
<div class="pushes__row"><div class="pushes__label"><strong>A test ring</strong><span>78 min · 69 pushes</span></div><svg viewBox="0 0 105 1" preserveAspectRatio="none" aria-hidden="true"><rect x="13.5" width="53" height="1"/><path d="M0.0 0v1M3.6 0v1M5.9 0v1M7.3 0v1M7.8 0v1M8.0 0v1M8.3 0v1M8.5 0v1M8.8 0v1M9.1 0v1M9.3 0v1M9.7 0v1M9.9 0v1M10.2 0v1M10.5 0v1M10.8 0v1M11.1 0v1M11.4 0v1M11.7 0v1M11.9 0v1M13.5 0v1M25.9 0v1M45.9 0v1M65.9 0v1M66.5 0v1M67.2 0v1M67.5 0v1M67.7 0v1M67.9 0v1M68.2 0v1M68.4 0v1M68.7 0v1M68.9 0v1M69.2 0v1M69.5 0v1M69.7 0v1M70.0 0v1M70.2 0v1M70.5 0v1M70.8 0v1M71.1 0v1M71.4 0v1M71.7 0v1M72.0 0v1M72.3 0v1M72.6 0v1M72.9 0v1M73.1 0v1M73.3 0v1M73.6 0v1M73.8 0v1M74.0 0v1M74.3 0v1M74.5 0v1M74.7 0v1M75.0 0v1M75.2 0v1M75.4 0v1M75.6 0v1M75.8 0v1M76.1 0v1M76.3 0v1M76.5 0v1M76.8 0v1M77.0 0v1M77.2 0v1M77.4 0v1M77.8 0v1M77.8 0v1"/></svg></div>
<div class="pushes__row"><div class="pushes__label"><strong>A ring and a 17 cm bucket</strong><span>102 min · 99 pushes</span></div><svg viewBox="0 0 105 1" preserveAspectRatio="none" aria-hidden="true"><path d="M0.0 0v1M7.5 0v1M8.2 0v1M9.3 0v1M10.6 0v1M11.8 0v1M13.1 0v1M14.2 0v1M14.4 0v1M15.3 0v1M16.4 0v1M17.5 0v1M18.6 0v1M19.7 0v1M21.0 0v1M22.2 0v1M23.4 0v1M24.4 0v1M25.4 0v1M26.3 0v1M27.2 0v1M28.2 0v1M29.1 0v1M30.1 0v1M31.1 0v1M32.1 0v1M33.1 0v1M34.2 0v1M34.5 0v1M35.2 0v1M36.2 0v1M37.2 0v1M38.2 0v1M39.3 0v1M40.2 0v1M41.3 0v1M42.3 0v1M43.3 0v1M44.3 0v1M45.3 0v1M46.3 0v1M47.3 0v1M48.3 0v1M49.4 0v1M50.4 0v1M51.4 0v1M52.4 0v1M53.4 0v1M54.4 0v1M54.5 0v1M55.4 0v1M56.4 0v1M57.5 0v1M58.4 0v1M59.5 0v1M60.5 0v1M61.5 0v1M62.5 0v1M63.5 0v1M64.5 0v1M65.5 0v1M66.5 0v1M67.5 0v1M68.5 0v1M69.5 0v1M70.5 0v1M71.5 0v1M72.5 0v1M73.6 0v1M74.5 0v1M74.6 0v1M75.6 0v1M76.6 0v1M77.6 0v1M78.5 0v1M79.5 0v1M80.6 0v1M81.6 0v1M82.7 0v1M83.7 0v1M84.7 0v1M85.8 0v1M86.8 0v1M87.9 0v1M89.0 0v1M90.0 0v1M91.2 0v1M92.3 0v1M93.3 0v1M94.5 0v1M94.5 0v1M95.6 0v1M96.7 0v1M97.8 0v1M98.9 0v1M100.0 0v1M101.1 0v1M102.0 0v1M102.1 0v1"/></svg></div>
<div class="pushes__row"><div class="pushes__label"><strong>A ring and three small parts</strong><span>73 min · 93 pushes</span></div><svg viewBox="0 0 105 1" preserveAspectRatio="none" aria-hidden="true"><path d="M0.0 0v1M7.4 0v1M8.2 0v1M8.9 0v1M9.8 0v1M10.6 0v1M11.4 0v1M12.2 0v1M13.1 0v1M14.0 0v1M14.8 0v1M15.6 0v1M15.7 0v1M16.4 0v1M17.2 0v1M17.9 0v1M18.7 0v1M19.5 0v1M20.3 0v1M21.1 0v1M21.8 0v1M22.6 0v1M23.3 0v1M24.1 0v1M24.9 0v1M25.8 0v1M26.7 0v1M27.4 0v1M28.2 0v1M28.9 0v1M29.7 0v1M30.4 0v1M31.2 0v1M31.9 0v1M32.6 0v1M33.4 0v1M34.1 0v1M34.9 0v1M35.6 0v1M35.7 0v1M36.3 0v1M37.0 0v1M37.8 0v1M38.5 0v1M39.3 0v1M40.0 0v1M40.8 0v1M41.5 0v1M42.3 0v1M42.9 0v1M43.7 0v1M44.4 0v1M45.2 0v1M45.9 0v1M46.7 0v1M47.5 0v1M48.2 0v1M49.0 0v1M49.8 0v1M50.6 0v1M51.4 0v1M52.2 0v1M53.0 0v1M53.8 0v1M54.5 0v1M55.4 0v1M55.7 0v1M56.2 0v1M56.9 0v1M57.6 0v1M58.3 0v1M59.0 0v1M59.8 0v1M60.5 0v1M61.2 0v1M62.0 0v1M62.7 0v1M63.5 0v1M64.2 0v1M64.8 0v1M65.5 0v1M66.3 0v1M67.0 0v1M67.7 0v1M68.4 0v1M69.1 0v1M69.8 0v1M70.5 0v1M71.2 0v1M71.9 0v1M72.6 0v1M73.2 0v1M73.3 0v1"/></svg></div>
<div class="pushes__row"><div class="pushes__label"><strong>A ring, a hook and three covers</strong><span>40 min · 84 pushes</span></div><svg viewBox="0 0 105 1" preserveAspectRatio="none" aria-hidden="true"><path d="M0.0 0v1M0.0 0v1M3.7 0v1M7.4 0v1M8.1 0v1M8.6 0v1M9.1 0v1M9.5 0v1M10.0 0v1M10.5 0v1M11.0 0v1M11.5 0v1M12.0 0v1M12.6 0v1M13.0 0v1M13.4 0v1M13.9 0v1M14.3 0v1M14.5 0v1M14.8 0v1M15.2 0v1M15.7 0v1M16.1 0v1M16.5 0v1M16.9 0v1M17.4 0v1M17.8 0v1M18.3 0v1M18.9 0v1M19.4 0v1M19.9 0v1M20.4 0v1M20.8 0v1M21.3 0v1M21.6 0v1M22.1 0v1M22.4 0v1M22.9 0v1M23.3 0v1M23.7 0v1M24.1 0v1M24.5 0v1M24.9 0v1M25.3 0v1M25.7 0v1M26.2 0v1M26.6 0v1M27.0 0v1M27.4 0v1M27.8 0v1M28.2 0v1M28.6 0v1M28.9 0v1M29.3 0v1M29.7 0v1M30.1 0v1M30.5 0v1M30.9 0v1M31.3 0v1M31.7 0v1M32.0 0v1M32.4 0v1M32.8 0v1M33.2 0v1M33.6 0v1M34.0 0v1M34.4 0v1M34.5 0v1M34.8 0v1M35.2 0v1M35.6 0v1M36.0 0v1M36.4 0v1M36.8 0v1M37.1 0v1M37.6 0v1M38.0 0v1M38.4 0v1M38.7 0v1M39.1 0v1M39.5 0v1M40.2 0v1M40.3 0v1M40.3 0v1"/></svg></div>
<div class="pushes__axis" aria-hidden="true"><span>0 min</span><span>35</span><span>70</span><span>105</span></div>
</div>
<figcaption>Each line is one push to my phone. The shaded gap in the first print is a 53-minute pause after an AMS fault. The three lines inside it are a 20-minute heartbeat that keeps the activity from going stale.</figcaption>
</figure>

At that rate, a sixth print in one day would hit the limit. There's a smarter fix than running your own server: send the finish time once, let the phone count down by itself, and push again only when the estimate moves. ha-bambu-live-activity does that, and after these four prints I borrowed the idea.

The server now skips an update when the finish time has moved by less than two minutes. After 15 quiet minutes the next one goes through anyway, so the activity doesn't go stale. Replaying these four prints through the new rules gives about 40 pushes instead of 345. My phone has only run it with a made-up status so far. A real print comes next.

## The first real fault

On the first print after all this was set up, the AMS motor overloaded and the printer paused itself on layer 2 of 20. It announced that as three separate events, 67 milliseconds apart from first to last, which could easily have been three notifications.

The alert automation runs in `restart` mode and starts with a five-second delay. Each new event cancels the run before it, so only the last one gets as far as sending anything:

```yaml
mode: restart
triggers:
  - trigger: event
    event_type: bambu_lab_event
    event_data: { type: event_printer_error }
  - trigger: event
    event_type: bambu_lab_event
    event_data: { type: event_print_error }
  - trigger: event
    event_type: bambu_lab_event
    event_data: { type: event_print_paused }
actions:
  - delay: { seconds: 5 }
  # then collect the active errors, take a photo and notify
```

Home Assistant sent one alert, 6.5 seconds after the first event. It had both error messages, a photo of the plate and a button that opens Bambu's wiki page for that error code. The print resumed 53 minutes later and finished.

## The camera froze and my first test missed it

The P2S serves its camera as RTSPS, and Home Assistant shares one copy of that stream with every dashboard. I also have a script that grabs a still straight from the printer. Each time the script disconnected, the printer stopped sending video to everyone, and the dashboard sat there showing an old frame.

My first test said everything was fine because it watched `video.currentTime`, and that clock keeps running on a frozen stream. Counting [decoded frames](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement/getVideoPlaybackQuality) catches it. Boiled down, the check is:

```js
let last = null;

setInterval(() => {
  const frames = video.getVideoPlaybackQuality().totalVideoFrames;
  if (frames !== last?.frames) {
    last = { frames, at: Date.now() };
  } else if (frames > 0 && Date.now() - last.at > 4000) {
    last = null;
    reopenCamera();
  }
}, 1000);
```

Now the card reopens the view after four seconds without a new frame. Photos taken by Home Assistant itself don't cause the freeze. This is one printer on firmware 01.03.00.00, so yours may behave differently.

The camera also answers with a 301 redirect unless the RTSP request names the printer's own address. If you relay the stream through localhost, rewrite the URL in the request.

## If you build something like this

- **Hide the printer from your voice assistant.** As soon as I added it, its fans and chamber light were exposed to Home Assistant's, so "turn off the fans" could have reached a running print.
- **Treat print names as untrusted text.** They come from files you downloaded, and mine end up inside a quoted `curl` argument. Jinja's `tojson` writes an apostrophe as `\u0027`, so a file name can't break out of the quotes.
- **Check that Home Assistant can look up your tailnet names.** Mine couldn't. `curl --resolve` pins the address and keeps HTTPS working.
- **Expect a hop when you tap.** iOS gives the tap to the app that owns the Live Activity. LiveStatus gets it first and passes it on to Home Assistant.
- **Think twice about a start button.** The dashboard can pause, resume and stop, and each one asks you to confirm. It can't start a print, because I look at a photo of the plate before every start.

## What's still missing

I can't pick a model on MakerWorld and print it from my phone. That isn't a limit of LAN mode: bambu-gateway's app opens MakerWorld, and its server slices the model and sends it to the printer over the LAN. I also haven't used the dashboard's pause and stop buttons on a real print yet.

The picture of the model on the lock screen is new too, and it hasn't been through a real print yet. For these four, the dashboard's job card showed a cube because my command-line slicer didn't save a thumbnail. OrcaSlicer needs a display to draw one, so it now runs on a virtual one with `xvfb-run`. Home Assistant passes the picture on to the lock screen, shrunk to under 2 KB because a Live Activity push can't be bigger than 4 KB.

LiveStatus and the dashboard card aren't public. They're built around my phone and my network. If you'd use either one, [email me](mailto:matthew@wooley.dev) and tell me what you're running.
