# 沿途小记 · Travel itinerary

沿途小记 is a buildless web app for one personal trip. It opens with a three-day New York City itinerary for December 25–27, 2026. The itinerary links to official hours and service information. Its suggested times are flexible.

Today shows the current or upcoming stop, time left, and what comes next. Days shows the planned hours and a first action for each stop. Full stop guides include offline directions, preparation, numbered steps, and alternatives. Every day has a main and indoor route through the evening. Search indexes both routes. The Plan checklist is saved on the device.

On phones the main views and search stay at the bottom, inside the screen’s safe area. Use the time-of-day shortcuts to jump down the schedule. Stop guides and search open in a sheet with a persistent close control. Share opens the system share sheet when available and falls back to copying a day link. Map links use Apple Maps on iPhone and iPad and Google Maps elsewhere, with any maps explicitly set in a trip file taking precedence for places.

## Run

Open `index.html` for a quick look. For reliable saving and the installable offline app, run this command from the project folder:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://localhost:8080/. To use the app on a phone, use HTTPS static hosting. In iPhone Safari, use **Share → Add to Home Screen** and keep **Open as Web App** enabled if that option is shown. Open the installed app online and wait for **Offline copy ready** before using it offline. Maps and official venue links open external apps or sites.

While online, the app checks for updates when it opens, when it returns to the foreground, and periodically while in use. It reloads the current page once the new offline copy is ready and any open dialog is closed.

## Make it yours

Use **Trip file → Open JSON file** or edit the itinerary in the JSON editor. **Save trip** applies it. **Export current trip** saves a backup. **Copy trip JSON** copies the same full saved itinerary so you can paste it into a chat or another app. If clipboard access is unavailable, select and copy the displayed JSON. To replace a saved itinerary with the built-in plan, choose **Load NYC plan in editor**, then **Save trip**. The app keeps imported itineraries and active alternatives on the device. A copied day link contains the selected day ID and view. A second device also needs the same imported trip file. Clearing browser data can remove your local copy.

`trip.sample.json` is a template and regression fixture for imported trips. Use a unique lowercase ID for each day and each stop within a route. Dates use YYYY-MM-DD. Day and stop zones use names such as America/New_York. Times use YYYY-MM-DDTHH:mm with an explicit offset. For cross-zone transport add `endZone`. A flexible stop can omit `start`. Add a day’s `indoor` route with a `note` and a list of `stops`. A legacy `fallback` can still replace a single stop. A stop can hold a `guide` with hours, cost, entrance, optional `prepare` and `backup` instructions, steps, and dated source links. Use `leg` for an estimated time and instructions from the preceding stop. If a walk ends at a different location, set `endAddress` so the next directions start there.

## Verify and maintain

Run `node smoke.cjs` with Node 20 or newer. The test covers input validation, calendar-day selection, DST, travel across time zones, deep links, alternate plans, map providers, schedule jump points, and simulated service-worker caching. Check the phone and desktop layouts in Chromium and WebKit, including both motion preferences, keyboard focus, offline use and automatic updates while editing a trip.

`index.html` loads the UI, trip data, and model from `assets/`. `sw.js` and `manifest.webmanifest` provide offline loading and install metadata. Bump the cache version and the asset version queries in both `index.html` and `sw.js` for a new release. The worker controls only the app's exact URL routes and required assets.

## Photo credits

The trip includes resized WebP copies of these photographs. The app caches the files locally for offline viewing.

- Grand Central Main Concourse by D. Benjamin Miller. [Original photograph](https://commons.wikimedia.org/wiki/File:Main_Concourse,_Grand_Central_Terminal,_August_30,_2024_-_001.jpg) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- Temple of Dendur by 颐园居. [Original photograph](https://commons.wikimedia.org/wiki/File:Dendur_Temple_in_Metropolitan_Museum_of_Art_20240523.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Brooklyn Bridge by Jakub Hałun. [Original photograph](https://commons.wikimedia.org/wiki/File:Brooklyn_Bridge,_view_from_Brooklyn_Bridge_Park,_New_York_City,_20231002_0909_1574.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- The Oculus by Elijah Lubetkin. [Original photograph](https://commons.wikimedia.org/wiki/File:Oculus_World_Trade_Center-New_York_City.jpg) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
