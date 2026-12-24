
const assert=require("node:assert/strict");
const vm=require("node:vm");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const read=name=>readFileSync(join(__dirname,name),"utf8");
const index=read("index.html");
const core=index.slice(index.indexOf('const storeKey ='),index.indexOf('const root=document'));
const input={index,core,worker:read("sw.js"),manifest:read("manifest.webmanifest"),sample:JSON.parse(read("trip.sample.json"))};
const tests=[];
function check(name,fn){ tests.push([name,fn]); }
const ctx=vm.createContext({TextEncoder,URL,URLSearchParams});
const api=vm.runInContext(input.core+"\n({validateTrip,parseTrip,localDate,chooseDay,getRoute,timeline,nextStop,summary,asTime,mapLink})",ctx);
const clone=()=>JSON.parse(JSON.stringify(input.sample));
const sample=api.parseTrip(JSON.stringify(input.sample));
const nyc=api.parseTrip(index.match(/const defaultTrip=(\{[\s\S]*?\});\nconst storeKey/)[1]);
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
   let previousEnd=0;
   for(const stop of api.timeline(day,false)) {
     assert.ok(stop.source);
     assert.equal(api.localDate(Date.parse(stop.start),day.zone),day.date);
     assert.ok(Date.parse(stop.start)>=previousEnd);
     previousEnd=Date.parse(stop.end);
   }
 }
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
check("timed fallbacks stay in schedule order and research links require HTTPS",()=>{
 const day=nyc.days[0];
 const stops=api.timeline(day,true);
 assert.equal(stops[2].title,"Indoor Christmas lunch at Bar Rocco");
 assert.equal(stops[2].start,day.fallback.start);
 assert.equal(stops[2].alternate,true);
 assert.equal(api.timeline(day,false)[2].title,"Bryant Park Holiday Shops");
 const invalid=JSON.parse(JSON.stringify(nyc));
 invalid.days[0].links[0].url="javascript:alert(1)";
 assert.throws(()=>api.validateTrip(invalid),/HTTPS/);
 invalid.days[0].links=undefined;
 invalid.days[0].fallback.end="2026-12-25T11:00-05:00";
 assert.throws(()=>api.validateTrip(invalid),/after the start/);
});
check("map links encode non-ASCII addresses and map-provider overrides survive import",()=>{
 const address="St Martin’s Place & London";
 const url=new URL(api.mapLink({address}));
 assert.equal(url.searchParams.get("api"),"1");
 assert.equal(url.searchParams.get("query"),address);
 assert.equal(api.mapLink({address,map:"https://maps.apple.com/?q=London"}),"https://maps.apple.com/?q=London");
});
function worker(missing="") {
 const events=new Map();
 const cache=new Map();
 const state={claimed:false,skippedWaiting:false,offline:false,fetches:0,deleted:[]};
 const root="https://example.test/daymark/";
 const assets={"index.html":input.index,"manifest.webmanifest":input.manifest,"icon-192.png":"icon192","icon-512.png":"icon512"};
 const fetch=async req=>{
  state.fetches++;
  if(state.offline) throw Error("offline");
  const path=new URL(req.url).pathname.split("/").at(-1);
  if(missing===path || !(path in assets)) throw Error("missing "+path);
  return new Response(assets[path]);
 };
 const scope=new URL(root);
 const caches={open:async()=>({
   async addAll(reqs){const responses=await Promise.all(reqs.map(fetch));reqs.forEach((r,i)=>cache.set(r.url,responses[i]));},
   async match(req){return cache.get(req.url ?? req.href)?.clone();}
 }),keys:async()=>["daymark-pwa:/daymark/:v2","daymark-pwa:/daymark/:v1","other"],delete:async name=>{state.deleted.push(name);}};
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
 assert.deepEqual(w.state.deleted,["daymark-pwa:/daymark/:v1"]);
 w.state.offline=true;
 const before=w.state.fetches;
 assert.equal(await (await w.get("?tab=days&day=harbor-and-dumbo")).text(),input.index);
 assert.equal(await (await w.get("icon-192.png","no-cors")).text(),"icon192");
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
