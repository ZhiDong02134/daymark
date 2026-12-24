# Daymark itinerary

Daymark is a buildless web app for one personal trip. It includes a sample London itinerary.
The example dates, travel times, and bookings are illustrative.

## Run

Unzip the archive. Open `index.html` for a quick look. For reliable saving and the installable offline app, run this command from the extracted folder:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://localhost:8080/. To use Daymark on a phone, use HTTPS static hosting. Open it while connected and wait for **Offline copy ready** before using the browser's Add to Home Screen command. Open the installed app once online, then check it in airplane mode. Maps and official venue links open external apps or sites.

## Make it yours

Use **Trip file → Open JSON file** or edit the sample in the JSON editor. **Save trip** applies it. **Export current trip** saves a backup. The app keeps the itinerary and active alternatives on the device. A copied day link contains the selected day ID and view. A second device also needs the same trip file. Clearing browser data can remove your local copy.

`trip.sample.json` is a template. Use a unique lowercase ID for each day and each stop in a day. Dates use YYYY-MM-DD. Day and stop zones use names such as Europe/London. Times use YYYY-MM-DDTHH:mm with an explicit offset. For cross-zone transport add `endZone`. A flexible stop can omit `start`. A day fallback names the original stop ID in `replaces` and becomes a flexible stop when selected. It does not change external bookings. An optional stop `map` field accepts an HTTPS map-provider link. With an address alone, Daymark uses Google Maps search.

## Verify and maintain

Run `node smoke.cjs` with Node 20 or newer. The test covers input validation, calendar-day selection, DST, travel across time zones, deep links, alternate plans, and simulated service-worker caching.

`index.html` contains the interface, sample, model, and view logic. `sw.js` and `manifest.webmanifest` provide offline loading and install metadata. Bump the cache version in `sw.js` whenever changing any precached file. The worker controls only the app's exact URL routes and required assets.
