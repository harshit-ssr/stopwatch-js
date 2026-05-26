# ⏱️ Stopwatch

A full-featured stopwatch with Start, Stop, Reset, and Lap functionality — accurate down to milliseconds.

## What It Does

A precise stopwatch that displays time in `HH:MM:SS:ms` format. You can start, stop, and reset the timer. The **Lap** button records the current time, displays it in a lap history list, and automatically restarts the stopwatch for the next lap — just like a real sports stopwatch.

## What I Learned

- **`Date.now()` for Precision Timing** — Using timestamp math (`Date.now() - startTime`) instead of incrementing counters, which gives accurate elapsed time even if the browser lags.
- **`setInterval()` & `clearInterval()`** — Running the display update every 10ms for smooth millisecond display, and stopping it cleanly on pause/reset.
- **Time Formatting** — Converting raw milliseconds into hours, minutes, seconds, and centiseconds using `Math.floor()` and modulo arithmetic.
- **`.padStart()` for Zero-Padding** — Ensuring all time units display as two digits (e.g., `03` instead of `3`).
- **State Management** — Using flags like `isRunning` to prevent multiple intervals from stacking if the user clicks "Start" repeatedly.

## What I Did Differently

- **Lap recording with auto-restart** — The lap button doesn't just snapshot the time — it records the lap, resets the counter, and immediately restarts. This is how real stopwatches work, but most tutorials skip this behavior.
- **Lap history display** — Recorded laps are appended to a visible list, so you can see all your lap times.
- **Millisecond precision** — The update interval is 10ms (not 1000ms), so the display feels smooth and responsive, not chunky like a seconds-only clock.
- **Elapsed time tracking** — Instead of naive `count++` approaches, I used `Date.now()` math which stays accurate even if the browser throttles the interval.

## Tech Stack

- HTML
- CSS
- JavaScript (`Date.now()`, `setInterval`, `clearInterval`, `padStart`, State flags)

## How to Run

Just open `index.html` in any browser. Click **Start** to begin, **Lap** to record a split, **Stop** to pause, and **Reset** to clear everything.
