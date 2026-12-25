
const assert=require("node:assert/strict");
const vm=require("node:vm");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const read=name=>readFileSync(join(__dirname,name),"utf8");
const index=read("index.html");
const core=read("assets/model.js");
const input={index,core,worker:read("sw.js"),manifest:read("manifest.webmanifest"),sample:JSON.parse(read("trip.sample.json"))};
const tests=[];
function check(name,fn){ tests.push([name,fn]); }
const ctx=vm.createContext({TextEncoder,URL,URLSearchParams});
const api=vm.runInContext(input.core+"\n({validateTrip,parseTrip,localDate,chooseDay,getRoute,timeline,nextStop,summary,asTime,mapLink,directionsLink,searchStops,scheduleWindow,schedulePeriods})",ctx);
const clone=()=>JSON.parse(JSON.stringify(input.sample));
const sample=api.parseTrip(JSON.stringify(input.sample));
const tripScript=read("assets/trip-nyc.js");
const nyc=api.parseTrip(vm.runInNewContext(tripScript+"\nJSON.stringify(defaultTrip)"));
const photos=vm.runInNewContext(tripScript+"\nitineraryPhotos");
const april=Date.parse("2027-04-10T09:10Z");
check("before, inside and after a trip choose sensible calendar days",()=>{
 assert.equal(api.chooseDay(sample,Date.parse("2027-03-20T00:00Z")).id,"south-bank");
 assert.equal(api.chooseDay(sample,april).id,"gallery-day");
 assert.equal(api.chooseDay(sample,Date.parse("2027-04-22T00:00Z")).id,"fly-home");
 assert.equal(api.localDate(Date.parse("2027-04-09T23:15Z"),"Europe/London"),"2027-04-10");
});
check("day deep link accepts known IDs and safely handles unknown IDs",()=>{
 assert.equal(api.getRoute(new URLSearchParams("tab=days&day=fly-home"),sample,april).dayId,"fly-home");
 assert.equal(api.getRoute(new URLSearchParams("tab=bad&day=bad"),sample,april).dayId,null);
 assert.equal(api.getRoute(new URLSearchParams("tab=bad&day=bad"),sample,april).tab,"today");
});
check("NYC starts on Christmas Day in New York time and advances to the next local date",()=>{
 assert.deepEqual(Array.from(nyc.days,day=>day.date),["2026-12-25","2026-12-26","2026-12-27"]);
 assert.equal(api.chooseDay(nyc,Date.parse("2026-12-25T03:00Z")).id,"christmas-midtown");
 assert.equal(api.chooseDay(nyc,Date.parse("2026-12-26T04:59Z")).id,"christmas-midtown");
 assert.equal(api.chooseDay(nyc,Date.parse("2026-12-26T05:00Z")).id,"met-and-central-park");
 assert.equal(api.getRoute(new URLSearchParams("tab=days&day=harbor-and-dumbo"),nyc,Date.parse("2026-12-25T15:00Z")).dayId,"harbor-and-dumbo");
 for(const day of nyc.days) {
   assert.ok(day.links.length>0);
   assert.ok(day.indoor.stops.length>=3);
   for(const route of [api.timeline(day,false),api.timeline(day,false,true)]) {
     let previousEnd=0;
     for(const [index,stop] of route.entries()) {
       assert.ok(stop.guide.links.length>0);
       assert.ok(stop.guide.steps.length>=3);
       assert.equal(stop.guide.checked,"2026-12-24");
       assert.equal(api.localDate(Date.parse(stop.start),day.zone),day.date);
       assert.ok(index===0 || stop.leg.note);
       assert.ok(Date.parse(stop.start)>=previousEnd);
       previousEnd=Date.parse(stop.end);
     }
   }
 }
});
check("both routes on every NYC day have plans through 8–9 p.m. and Today advances into dinner",()=>{
 for(const day of nyc.days) {
   for(const indoor of [false,true]) {
     const stops=api.timeline(day,false,indoor);
     const evening=api.summary(day,stops,Date.parse(day.date+"T19:30-05:00"));
     assert.equal(evening.label,"In progress");
     assert.match(evening.stop.title,/dinner/i);
     assert.match(stops.at(-1).end,/T20:\d\d-05:00$/);
     assert.match(api.scheduleWindow(day,stops),/8:\d\d\sPM\sEST$/);
   }
 }
 const flight=sample.days[2];
 assert.match(api.scheduleWindow(flight,api.timeline(flight,false)),/11:45\sAM\sGMT\+1.*2:45\sPM\sEDT/);
});
check("DST gaps are rejected and both instances of repeated wall time are accepted",()=>{
 const v=clone();
 v.days[0].stops[0].zone="America/New_York";
 v.days[0].stops[0].end=undefined;
 v.days[0].stops[0].start="2027-03-14T02:30-05:00";
 assert.throws(()=>api.validateTrip(v),/offset/);
 for(const offset of ["-04:00","-05:00"]){
   v.days[0].stops[0].start="2027-11-07T01:30"+offset;
   api.validateTrip(v);
 }
});
check("flight displays departure and arrival in their separate time zones",()=>{
 const flight=sample.days[2].stops[0];
 assert.match(api.asTime(flight.start,sample.days[2].zone),/11:45/);
 assert.match(api.asTime(flight.end,flight.endZone),/2:45/);
 assert.equal(Date.parse(flight.end)-Date.parse(flight.start),8*3600000);
});
check("import rejects invalid dates, links, duplicate IDs and missing fallback targets",()=>{
 for(const [transform,regex] of [
  [v=>v.days[0].date="2027-02-30",/offset/],
  [v=>v.days[0].stops[0].map="javascript:alert(1)",/HTTPS/],
  [v=>v.days[0].stops[0].source="https://me:pwd@example.com",/HTTPS/],
  [v=>v.days[1].id=v.days[0].id,/unique/],
  [v=>v.days[1].fallback.replaces="other",/existing stop/],
  [v=>v.days[1].stops[1].leaveBy="2027-04-10T11:30+01:00",/at or before/],
  [v=>v.days[0].zone="Mars/Olympus",/time zone/]
 ]) { const v=clone();transform(v);assert.throws(()=>api.validateTrip(v),regex); }
 assert.throws(()=>api.parseTrip("{oops"),/not valid JSON/);
 assert.throws(()=>api.parseTrip(" ".repeat(270000)),/maximum/);
});
check("fallback swaps in an untimed stop without mutating source or preserving obsolete booking details",()=>{
 const day=sample.days[1];
 const previous=api.timeline(day,false).find(x=>x.id==="gallery");
 const replacement=api.timeline(day,true).find(x=>x.id==="gallery");
 assert.equal(previous.kind,"fixed");
 assert.equal(replacement.kind,"flexible");
 assert.equal(replacement.leaveBy,undefined);
 assert.equal(api.timeline(day,false).find(x=>x.id==="gallery").title,"National Gallery");
 assert.equal(api.summary(day,api.timeline(day,false),april).stop.id,"gallery");
});
check("a complete indoor route deep-links independently and preserves the regular route",()=>{
 const day=nyc.days[0];
 const stops=api.timeline(day,false,true);
 assert.deepEqual(Array.from(stops,stop=>stop.id),["grand-central","bar-rocco","radio-city","boqueria-times-square"]);
 assert.equal(api.timeline(day,false)[2].title,"Bryant Park Holiday Shops");
 const state=api.getRoute(new URLSearchParams("tab=days&day=christmas-midtown&route=indoor"),nyc,april);
 assert.equal(state.route,"indoor");
 assert.equal(api.getRoute(new URLSearchParams("tab=plan"),nyc,april).tab,"plan");
 const invalid=JSON.parse(JSON.stringify(nyc));
 invalid.days[0].links[0].url="javascript:alert(1)";
 assert.throws(()=>api.validateTrip(invalid),/HTTPS/);
 invalid.days[0].links=undefined;
 invalid.days[0].indoor.stops[1].end="2026-12-25T11:00-05:00";
 assert.throws(()=>api.validateTrip(invalid),/after the start/);
});
check("guide search finds entrance details and transfer links start at a walking stop’s far end",()=>{
 const stepFree=api.searchStops(nyc,"step-free 81st");
 assert.ok(stepFree.some(match=>match.stop.id==="the-met"));
 const museum=api.searchStops(nyc,"9/11 timed");
 assert.ok(museum.some(match=>match.route==="indoor" && match.stop.id==="memorial-museum"));
 assert.ok(api.searchStops(nyc,"Madame Tussauds").some(match=>match.route==="indoor" && match.stop.id==="radio-city"));
 const [bridge,market]=nyc.days[2].stops.filter(stop=>["brooklyn-bridge","time-out-market"].includes(stop.id));
 const directions=new URL(api.directionsLink(bridge,market));
 assert.equal(directions.searchParams.get("origin"),bridge.endAddress);
 assert.equal(directions.searchParams.get("destination"),market.address);
 assert.equal(directions.searchParams.get("travelmode"),"walking");
 assert.equal(nyc.checks.length,6);
});
check("map links encode non-ASCII addresses and map-provider overrides survive import",()=>{
 const address="St Martin’s Place & London";
 const url=new URL(api.mapLink({address}));
 assert.equal(url.searchParams.get("api"),"1");
 assert.equal(url.searchParams.get("query"),address);
 assert.equal(api.mapLink({address,map:"https://maps.apple.com/?q=London"}),"https://maps.apple.com/?q=London");
});
check("Apple Maps uses the actual end of the previous walk and honors explicit map links",()=>{
 const [bridge,market]=nyc.days[2].stops.filter(stop=>["brooklyn-bridge","time-out-market"].includes(stop.id));
 const url=new URL(api.directionsLink(bridge,market,"apple"));
 assert.equal(url.origin+url.pathname,"https://maps.apple.com/directions");
 assert.equal(url.searchParams.get("source"),bridge.endAddress);
 assert.equal(url.searchParams.get("destination"),market.address);
 assert.equal(url.searchParams.get("mode"),"walking");
 assert.equal(new URL(api.mapLink(market,"apple")).searchParams.get("query"),market.address);
 assert.equal(api.mapLink({map:"https://example.com/place"},"apple"),"https://example.com/place");
});
check("schedule jump points include evening stops and preserve the order of untimed and midnight entries",()=>{
 const day=nyc.days[0];
 const items=api.timeline(day,false);
 const periods=api.schedulePeriods(day,items);
 assert.deepEqual(Array.from(periods,period=>period.title),["Morning","Afternoon","Evening"]);
 assert.equal(items[periods[2].index].id,"fifth-avenue-lights");
 const late=[...items,{start:"2026-12-26T00:30-05:00"},{title:"Any time"}];
 assert.deepEqual(Array.from(api.schedulePeriods(day,late),period=>period.title),["Morning","Afternoon","Evening","Sat, Dec 26","Flexible"]);
});
check("each NYC route references a credited local photo without accepting remote image URLs",()=>{
 for(const day of nyc.days) for(const stops of [day.stops,day.indoor.stops]) {
  const ids=stops.flatMap(stop=>stop.guide?.photo ? [stop.guide.photo] : []);
  assert.ok(ids.length);
  for(const id of ids) {
   assert.ok(Object.hasOwn(photos,id));
   assert.match(photos[id].path,/^\.\/assets\/photos\/[a-z-]+\.webp$/);
   assert.ok(photos[id].alt && photos[id].credit && photos[id].license);
  }
 }
 const altered=JSON.parse(JSON.stringify(nyc));
 altered.days[0].stops[0].guide.photo="https://example.test/remote.webp";
 assert.throws(()=>api.validateTrip(altered),/guide.photo/);
});
function worker(missing="") {
 const events=new Map();
 const cache=new Map();
 const state={claimed:false,skippedWaiting:false,offline:false,fetches:0,deleted:[]};
 const root="https://example.test/daymark/";
 const assets={"index.html":input.index,"manifest.webmanifest":input.manifest,"icon-180.png":"icon180","icon-192.png":"icon192","icon-512.png":"icon512"};
 for(const name of ["daymark.css","trip-nyc.js","model.js","app.js"]) assets["assets/"+name]=read("assets/"+name);
 for(const {path} of Object.values(photos)) assets[path.slice(2)]=readFileSync(join(__dirname,path));
 const fetch=async req=>{
  state.fetches++;
  if(state.offline) throw Error("offline");
  const path=new URL(req.url).pathname.slice(new URL(root).pathname.length);
  if(missing===path || !(path in assets)) throw Error("missing "+path);
  return new Response(assets[path]);
 };
 const scope=new URL(root);
 const caches={open:async()=>({
   async addAll(reqs){const responses=await Promise.all(reqs.map(fetch));reqs.forEach((r,i)=>cache.set(r.url,responses[i]));},
   async match(req){return cache.get(req.url ?? req.href)?.clone();}
 }),keys:async()=>["daymark-pwa:/daymark/:v8","daymark-pwa:/daymark/:v7","other"],delete:async name=>{state.deleted.push(name);}};
 const self={registration:{scope:root},clients:{claim:async()=>{state.claimed=true;}},skipWaiting:async()=>{state.skippedWaiting=true;},addEventListener:(name,cb)=>events.set(name,cb)};
 vm.runInNewContext(input.worker,{self,caches,URL,Request,fetch});
 async function fire(type,options={}){
   const promises=[];
   let result;
   events.get(type)({...options,waitUntil:p=>promises.push(p),respondWith:p=>{result=p;}});
   await Promise.all(promises);
   return result;
 }
 const get=(href,mode="navigate")=>fire("fetch",{request:{url:new URL(href,scope).href,method:"GET",mode}});
 return {state,fire,get};
}
check("service worker installs atomically and restores a query deep link without network",async()=>{
 const bad=worker("icon-192.png");
 await assert.rejects(bad.fire("install"),/missing/);
 assert.equal(bad.state.skippedWaiting,false);
 const w=worker();
 await w.fire("install");
 assert.ok(w.state.skippedWaiting);
 await w.fire("activate");
 assert.ok(w.state.claimed);
 assert.deepEqual(w.state.deleted,["daymark-pwa:/daymark/:v7"]);
 w.state.offline=true;
 const before=w.state.fetches;
 assert.equal(await (await w.get("?tab=days&day=harbor-and-dumbo")).text(),input.index);
 assert.equal(await (await w.get("icon-192.png","no-cors")).text(),"icon192");
 assert.equal(await (await w.get("icon-180.png","no-cors")).text(),"icon180");
 for(const name of ["daymark.css","trip-nyc.js","model.js","app.js"]){
  assert.equal(await (await w.get("assets/"+name+"?v=8","same-origin")).text(),read("assets/"+name));
 }
 for(const {path} of Object.values(photos)){
  const image=await (await w.get(path,"no-cors")).arrayBuffer();
  assert.deepEqual(Buffer.from(image),readFileSync(join(__dirname,path)));
 }
 assert.equal(w.state.fetches,before);
 assert.equal(await w.get("/other/"),undefined);
 assert.equal(await w.get("https://www.google.com/"),undefined);
});
(async()=>{
 let passed=0;
 for(const [name,fn] of tests){
  try{await fn();console.log("PASS "+name);passed++;}
  catch(e){console.error("FAIL "+name+"\n"+e.stack);process.exitCode=1;}
 }
 console.log(passed+"/"+tests.length+" checks passed");
})().catch(error=>{console.error(error);process.exitCode=1;});
