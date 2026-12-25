const files=[
  "./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png",
  "./assets/daymark.css?v=8","./assets/trip-nyc.js?v=8","./assets/model.js?v=8","./assets/app.js?v=8",
  "./assets/photos/grand-central.webp","./assets/photos/temple-of-dendur.webp",
  "./assets/photos/brooklyn-bridge.webp","./assets/photos/oculus.webp"
];
const scope=new URL(self.registration.scope);
const cachePrefix="daymark-pwa:"+scope.pathname+":";
const cacheName=cachePrefix+"v8";
const shell=new URL("index.html",scope);
const assetUrls=new Set(files.map(file=>new URL(file,scope).href));

self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll(files.map(file=>new Request(new URL(file,scope),{cache:"reload"})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith(cachePrefix) && name!==cacheName).map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch",event=>{
  if (event.request.method!=="GET") return;
  const url=new URL(event.request.url);
  if (url.origin!==scope.origin) return;
  const route=event.request.mode==="navigate" && [scope.pathname,shell.pathname].includes(url.pathname);
  if (!route && !assetUrls.has(url.href)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    return await cache.match(route ? shell : event.request) ?? fetch(event.request);
  })());
});
