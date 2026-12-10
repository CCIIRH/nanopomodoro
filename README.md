# NanoPomodoro

A pomodoro timer that sequences a DNA strand through a nanopore while you focus.

- **Focus**: a motor protein ratchets ssDNA through the pore, the raw current trace
  shows k-mer–dependent blockade levels, and basecalls stream out below.
- **Breaks**: the pore is empty and ions flow freely (open-pore current, ~215 pA).
- Plain static HTML/CSS/JS — no build step, no dependencies.

## The timer keeps running

The timer stores the session's *end time* in `localStorage` rather than counting down in memory.
Navigating away, reloading, or closing the tab doesn't stop it — when you come back, the remaining
time is recomputed from the clock. If a session ended while you were away, the page advances to
the next one and tells you. Several open tabs stay in sync.

Keys: `Space` start/pause · `R` reset · `S` skip · `Space`/`Esc` stop the alarm. Settings
(durations, long-break interval, auto-start, sound, notification, keep screen on) are under
**Settings**. Sound and notification can be toggled independently; the notification is a normal OS
notification from your browser (a Windows toast on Windows), so the browser needs notification
permission for the site.

## The alarm

When a session ends the chime repeats until you press **Stop alarm** (or `Space`/`Esc`, any timer
button, or click the notification). The notification also stays up until dismissed. Use **Settings →
Test alarm** to check the volume.

On phones:

- Browsers freeze a page once the screen turns off or you switch apps, so nothing can ring then.
  While the timer runs the page keeps the screen on (Screen Wake Lock; can be turned off in
  Settings) — leave it open in front.
- The alarm is an `<audio>` element, so on iPhone it also plays with the silent switch on. Tap
  **Start** (or anywhere on the page after a reload) so the browser allows it to play later.
- Android vibrates while the alarm rings.
- Notifications go through a service worker (`sw.js`), which Android Chrome requires. On iPhone and
  iPad notifications only work once the page is added to the Home Screen and opened from there.

## Deploy to GitHub Pages

```bash
gh repo create nanopore-pomodoro --public --source . --push
gh api -X POST repos/{owner}/nanopore-pomodoro/pages -f 'source[branch]=main' -f 'source[path]=/'
```

Or in the GitHub UI: **Settings → Pages → Deploy from a branch → `main` / root**.
The site appears at https://cciirh.github.io/nanopomodoro/.
