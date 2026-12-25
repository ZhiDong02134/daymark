# Daymark itinerary

Daymark is a buildless web app for one personal trip. It opens with a three-day New York City itinerary for December 25–27, 2026. The itinerary links to official hours and service information. Its suggested times are flexible.

Today shows the current or upcoming stop, time left, and what comes next. Days shows the planned hours and a first action for each stop. Full stop guides include offline directions, preparation, numbered steps, and alternatives. Every day has a main and indoor route through the evening. Search indexes both routes. The Plan checklist is saved on the device.

## Run

Open `index.html` for a quick look. For reliable saving and the installable offline app, run this command from the project folder:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://localhost:8080/. To use Daymark on a phone, use HTTPS static hosting. Open it while connected and wait for **Offline copy ready** before using the browser's Add to Home Screen command. Open the installed app once online, then check it in airplane mode. Maps and official venue links open external apps or sites.

While online, Daymark checks for updates when it opens, when it returns to the foreground, and periodically while in use. It reloads the current page once the new offline copy is ready and any open dialog is closed.

## Make it yours

Use **Trip file → Open JSON file** or edit the itinerary in the JSON editor. **Save trip** applies it. **Export current trip** saves a backup. To replace a saved itinerary with the built-in plan, choose **Load NYC plan in editor**, then **Save trip**. The app keeps imported itineraries and active alternatives on the device. A copied day link contains the selected day ID and view. A second device also needs the same imported trip file. Clearing browser data can remove your local copy.

`trip.sample.json` is a template and regression fixture for imported trips. Use a unique lowercase ID for each day and each stop within a route. Dates use YYYY-MM-DD. Day and stop zones use names such as America/New_York. Times use YYYY-MM-DDTHH:mm with an explicit offset. For cross-zone transport add `endZone`. A flexible stop can omit `start`. Add a day’s `indoor` route with a `note` and a list of `stops`. A legacy `fallback` can still replace a single stop. A stop can hold a `guide` with hours, cost, entrance, optional `prepare` and `backup` instructions, steps, and dated source links. Use `leg` for an estimated time and instructions from the preceding stop. If a walk ends at a different location, set `endAddress` so the next directions start there.

## Verify and maintain

Run `node smoke.cjs` with Node 20 or newer. The test covers input validation, calendar-day selection, DST, travel across time zones, deep links, alternate plans, and simulated service-worker caching.

`index.html` loads the UI, trip data, and model from `assets/`. `sw.js` and `manifest.webmanifest` provide offline loading and install metadata. Bump the cache version and the asset version queries in both `index.html` and `sw.js` for a new release. The worker controls only the app's exact URL routes and required assets.
