# Daymark itinerary

Daymark is a buildless web app for one personal trip. It opens with a three-day New York City itinerary for December 25–27, 2026. The itinerary links to official hours and service information. Its suggested times are flexible.

## Run

Open `index.html` for a quick look. For reliable saving and the installable offline app, run this command from the project folder:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://localhost:8080/. To use Daymark on a phone, use HTTPS static hosting. Open it while connected and wait for **Offline copy ready** before using the browser's Add to Home Screen command. Open the installed app once online, then check it in airplane mode. Maps and official venue links open external apps or sites.

## Make it yours

Use **Trip file → Open JSON file** or edit the itinerary in the JSON editor. **Save trip** applies it. **Export current trip** saves a backup. To replace a saved itinerary with the built-in plan, choose **Load NYC plan in editor**, then **Save trip**. The app keeps imported itineraries and active alternatives on the device. A copied day link contains the selected day ID and view. A second device also needs the same imported trip file. Clearing browser data can remove your local copy.

`trip.sample.json` is a template and regression fixture for imported trips. Use a unique lowercase ID for each day and each stop in a day. Dates use YYYY-MM-DD. Day and stop zones use names such as America/New_York. Times use YYYY-MM-DDTHH:mm with an explicit offset. For cross-zone transport add `endZone`. A flexible stop can omit `start`. A day can include a `note` and up to four `links` with `label` and `url` fields. A day fallback names the original stop ID in `replaces` and becomes a flexible stop when selected. Give it its own times to place it on the schedule. It does not change external bookings. An optional stop `map` field accepts an HTTPS map-provider link. With an address alone, Daymark uses Google Maps search.

## Verify and maintain

Run `node smoke.cjs` with Node 20 or newer. The test covers input validation, calendar-day selection, DST, travel across time zones, deep links, alternate plans, and simulated service-worker caching.

`index.html` contains the interface, built-in itinerary, model, and view logic. `sw.js` and `manifest.webmanifest` provide offline loading and install metadata. Bump the cache version in `sw.js` whenever changing any precached file. The worker controls only the app's exact URL routes and required assets.
