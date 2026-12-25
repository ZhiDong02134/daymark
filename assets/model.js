"use strict";
const storeKey = "daymark.trip.v1";
const builtInBackupKey = storeKey + ".built-in-fallbacks";
const builtInPlanKey = storeKey + ".built-in-plan";
const maxBytes = 256 * 1024;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const instantPattern = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})(Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/;
const idPattern = /^[a-z0-9][a-z0-9-]{0,47}$/;
const formatters = new Map();

function dateFormat(zone, style) {
  const key = zone + "|" + style;
  if (!formatters.has(key)) {
    const options = {
      parts: {year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"},
      time: {hour:"numeric",minute:"2-digit",timeZoneName:"short"},
      wall: {hour:"numeric",minute:"2-digit"},
      range: {day:"numeric",month:"short",year:"numeric"},
      date: {weekday:"short",day:"numeric",month:"short",year:"numeric"},
      short: {weekday:"short",day:"numeric",month:"short"}
    };
    formatters.set(key, new Intl.DateTimeFormat("en-US", {timeZone:zone,...options[style]}));
  }
  return formatters.get(key);
}

function localMinute(epoch,zone) {
  const parts = Object.fromEntries(dateFormat(zone,"parts").formatToParts(epoch).map(({type,value})=>[type,value]));
  return parts.year + "-" + parts.month + "-" + parts.day + "T" + parts.hour + ":" + parts.minute;
}

const localDate = (epoch,zone) => localMinute(epoch,zone).slice(0,10);
const asTime = (iso,zone) => dateFormat(zone,"time").format(Date.parse(iso));
const asDay = (date,style="date") => dateFormat("UTC",style).format(Date.parse(date));
const cleanTrip = ({version,title,homeZone,days,checks}) => ({version,title,homeZone,days,checks});

function timeRange(start,startZone,end,endZone) {
  if (!end) return asTime(start,startZone);
  const first=startZone===endZone ? dateFormat(startZone,"wall").format(Date.parse(start)) : asTime(start,startZone);
  return first+" – "+asTime(end,endZone);
}

function assertValue(condition,path,message) {
  if (!condition) throw new Error(path + " — " + message);
}

function checkObject(value,path) {
  assertValue(value && typeof value==="object" && !Array.isArray(value),path,"expected an object");
}

function checkText(value,path,max,optional=false) {
  if (optional && value===undefined) return;
  assertValue(typeof value==="string" && value.trim() && value.length<=max,path,"enter 1–" + max + " characters");
}

function checkId(value,path) {
  assertValue(typeof value==="string" && idPattern.test(value),path,"use lowercase letters, numbers or hyphens");
}

function checkZone(value,path,optional=false) {
  if (optional && value===undefined) return;
  checkText(value,path,100);
  try { dateFormat(value,"parts"); }
  catch { throw new Error(path + " — enter a time zone such as Europe/London"); }
  assertValue(/^[A-Za-z][A-Za-z0-9_+/-]*$/.test(value),path,"use a named time zone");
}

function checkInstant(value,zone,path) {
  const match = typeof value==="string" && instantPattern.exec(value);
  const epoch = match && Date.parse(value);
  assertValue(match && Number.isFinite(epoch),path,"use YYYY-MM-DDTHH:mm with a UTC offset");
  assertValue(localMinute(epoch,zone)===match[1],path,"the time or UTC offset does not match " + zone);
}

function checkLink(value,path,optional=true) {
  if (optional && value===undefined) return;
  checkText(value,path,2048);
  let url;
  try { url=new URL(value); } catch {}
  assertValue(url?.protocol==="https:" && !url.username && !url.password,path,"use an HTTPS link");
}

function checkPlace(place,path) {
  checkText(place.title,path+".title",130);
  checkText(place.address,path+".address",250,true);
  checkText(place.endAddress,path+".endAddress",250,true);
  checkText(place.note,path+".note",500,true);
  checkLink(place.source,path+".source");
  checkLink(place.map,path+".map");
}

function checkReferences(references,path) {
  if (references===undefined) return;
  assertValue(Array.isArray(references) && references.length<=6,path,"use up to six links");
  for (const [index,reference] of references.entries()) {
    const linkPath=path+"["+index+"]";
    checkObject(reference,linkPath);
    checkText(reference.label,linkPath+".label",80);
    checkLink(reference.url,linkPath+".url",false);
  }
}

function checkGuide(guide,path) {
  if (guide===undefined) return;
  checkObject(guide,path);
  for (const field of ["hours","cost","entry","prepare","headsUp","backup"]) checkText(guide[field],path+"."+field,450,true);
  if (guide.photo!==undefined) checkId(guide.photo,path+".photo");
  if (guide.steps!==undefined) {
    assertValue(Array.isArray(guide.steps) && guide.steps.length<=6,path+".steps","use up to six steps");
    guide.steps.forEach((step,index)=>checkText(step,path+".steps["+index+"]",400));
  }
  if (guide.checked!==undefined) {
    assertValue(typeof guide.checked==="string" && datePattern.test(guide.checked),path+".checked","use YYYY-MM-DD");
    checkInstant(guide.checked+"T00:00Z","UTC",path+".checked");
  }
  checkReferences(guide.links,path+".links");
}

function checkStop(stop,day,path) {
  checkObject(stop,path);
  checkId(stop.id,path+".id");
  checkPlace(stop,path);
  checkGuide(stop.guide,path+".guide");
  if (stop.leg!==undefined) {
    checkObject(stop.leg,path+".leg");
    assertValue(["walking","transit","inside"].includes(stop.leg.mode),path+".leg.mode","use walking, transit, or inside");
    checkText(stop.leg.time,path+".leg.time",55);
    checkText(stop.leg.note,path+".leg.note",450);
  }
  assertValue(["fixed","flexible"].includes(stop.kind),path+".kind","use fixed or flexible");
  checkZone(stop.zone,path+".zone",true);
  checkZone(stop.endZone,path+".endZone",true);
  const zone=stop.zone ?? day.zone;
  if (stop.start!==undefined) {
    checkInstant(stop.start,zone,path+".start");
  } else {
    assertValue(stop.kind==="flexible" && stop.end===undefined && stop.endZone===undefined && stop.leaveBy===undefined,path+".start","provide a start time");
  }
  if (stop.end!==undefined) {
    checkInstant(stop.end,stop.endZone ?? zone,path+".end");
    assertValue(Date.parse(stop.end)>Date.parse(stop.start),path+".end","must be after the start");
  } else {
    assertValue(stop.endZone===undefined,path+".endZone","provide an end time");
  }
  if (stop.leaveBy!==undefined) {
    checkInstant(stop.leaveBy,zone,path+".leaveBy");
    assertValue(Date.parse(stop.leaveBy)<=Date.parse(stop.start),path+".leaveBy","must be at or before the start");
  }
}

function fallbackStop({replaces,...details}) {
  return {...details,id:replaces,kind:"flexible",alternate:true};
}

function checkStops(stops,day,path) {
  assertValue(Array.isArray(stops) && stops.length<=60,path,"use a list of up to 60 stops");
  const ids=new Set();
  for (const [index,stop] of stops.entries()) {
    const stopPath=path+"["+index+"]";
    checkStop(stop,day,stopPath);
    assertValue(!ids.has(stop.id),stopPath+".id","stop IDs must be unique within a route");
    ids.add(stop.id);
  }
  return ids;
}

function validateTrip(value) {
  checkObject(value,"Trip");
  assertValue(value.version===1,"version","this app opens version 1 trip files");
  checkText(value.title,"title",100);
  checkZone(value.homeZone,"homeZone",true);
  if (value.checks!==undefined) {
    assertValue(Array.isArray(value.checks) && value.checks.length<=20,"checks","use up to 20 checklist items");
    const ids=new Set();
    for (const [index,check] of value.checks.entries()) {
      const path="checks["+index+"]";
      checkObject(check,path);
      checkId(check.id,path+".id");
      assertValue(!ids.has(check.id),path+".id","checklist IDs must be unique");
      ids.add(check.id);
      checkText(check.title,path+".title",100);
      checkText(check.note,path+".note",500,true);
      checkReferences(check.links,path+".links");
    }
  }
  assertValue(Array.isArray(value.days) && value.days.length>=1 && value.days.length<=90,"days","add 1–90 days");
  const dayIds=new Set();
  let previousDate="";
  for (const [i,day] of value.days.entries()) {
    const path="days["+i+"]";
    checkObject(day,path);
    checkId(day.id,path+".id");
    assertValue(!dayIds.has(day.id),path+".id","day IDs must be unique");
    dayIds.add(day.id);
    assertValue(typeof day.date==="string" && datePattern.test(day.date),path+".date","use YYYY-MM-DD");
    checkInstant(day.date+"T00:00Z","UTC",path+".date");
    assertValue(day.date>previousDate,path+".date","put trip days in chronological order");
    previousDate=day.date;
    checkZone(day.zone,path+".zone");
    checkText(day.place,path+".place",110);
    checkText(day.title,path+".title",130);
    checkText(day.shortTitle,path+".shortTitle",45,true);
    checkText(day.note,path+".note",500,true);
    checkReferences(day.links,path+".links");
    const stopIds=checkStops(day.stops,day,path+".stops");
    if (day.indoor!==undefined) {
      checkObject(day.indoor,path+".indoor");
      checkText(day.indoor.note,path+".indoor.note",500);
      const indoorIds=checkStops(day.indoor.stops,day,path+".indoor.stops");
      assertValue(indoorIds.size>0,path+".indoor.stops","add at least one stop");
    }
    if (day.fallback!==undefined) {
      checkObject(day.fallback,path+".fallback");
      assertValue(stopIds.has(day.fallback.replaces),path+".fallback.replaces","use an existing stop ID");
      checkStop(fallbackStop(day.fallback),day,path+".fallback");
    }
  }
  return cleanTrip(value);
}

function parseTrip(raw) {
  assertValue(new TextEncoder().encode(raw).length<=maxBytes,"Trip","maximum size is 256 KB");
  let value;
  try { value=JSON.parse(raw); } catch { throw new Error("The trip file is not valid JSON."); }
  return validateTrip(value);
}

function chooseDay(trip,now) {
  const current=trip.days.find(day=>day.date===localDate(now,day.zone));
  if (current) return current;
  return trip.days.find(day=>day.date>localDate(now,day.zone)) ?? trip.days.at(-1);
}

function getRoute(params,trip,now) {
  const requestedTab=params.get("tab");
  const tab=["days","plan"].includes(requestedTab) ? requestedTab : "today";
  const id=params.get("day");
  const day=trip.days.find(day=>day.id===id);
  const route=params.get("route");
  return {tab,dayId:day?.id ?? null,route:day?.indoor && ["main","indoor"].includes(route) ? route : null,auto:chooseDay(trip,now).id};
}

function mapLink(stop,provider="google") {
  if (stop.map) return stop.map;
  if (!stop.address) return "";
  if (provider==="apple") {
    const url=new URL("https://maps.apple.com/search");
    url.search=new URLSearchParams({query:stop.address});
    return url.href;
  }
  const url=new URL("https://www.google.com/maps/search/");
  url.search=new URLSearchParams({api:"1",query:stop.address});
  return url.href;
}

function directionsLink(previous,stop,provider="google") {
  const origin=previous?.endAddress ?? previous?.address;
  if (!origin || !stop.address || !stop.leg || stop.leg.mode==="inside" || origin===stop.address) return "";
  if (provider==="apple") {
    const url=new URL("https://maps.apple.com/directions");
    url.search=new URLSearchParams({source:origin,destination:stop.address,mode:stop.leg.mode});
    return url.href;
  }
  const url=new URL("https://www.google.com/maps/dir/");
  url.search=new URLSearchParams({api:"1",origin,destination:stop.address,travelmode:stop.leg.mode});
  return url.href;
}

function timeline(day,backup,indoor=false) {
  const items=(indoor && day.indoor ? day.indoor.stops : day.stops).map(stop=>{
    if (indoor || !backup || day.fallback?.replaces!==stop.id) return stop;
    return fallbackStop(day.fallback);
  });
  const sortTime=stop=>stop.start ? Date.parse(stop.start) : Infinity;
  return items.sort((a,b)=>sortTime(a)-sortTime(b));
}

function scheduleWindow(day,items) {
  const first=items.find(stop=>stop.start);
  if (!first) return "";
  const last=items.reduce((latest,stop)=>Date.parse(stop.end ?? stop.start)>Date.parse(latest.end ?? latest.start) ? stop : latest,first);
  if (first===last && !first.end) return asTime(first.start,first.zone ?? day.zone);
  const zone=last.endZone ?? last.zone ?? day.zone;
  const endDate=localDate(Date.parse(last.end ?? last.start),zone);
  return timeRange(first.start,first.zone ?? day.zone,last.end ?? last.start,zone)+(endDate!==day.date ? " · "+asDay(endDate,"short") : "");
}

function schedulePeriods(day,items) {
  const periods=[];
  for (const [index,stop] of items.entries()) {
    let title="Flexible";
    if (stop.start) {
      const local=localMinute(Date.parse(stop.start),day.zone);
      const date=local.slice(0,10);
      const hour=Number(local.slice(11,13));
      title=date!==day.date ? asDay(date,"short") : hour<12 ? "Morning" : hour<17 ? "Afternoon" : "Evening";
    }
    if (periods.at(-1)?.title!==title) periods.push({title,index});
  }
  return periods;
}

function nextStop(items,now) {
  const fixed=items.filter(stop=>stop.kind==="fixed");
  const inProgress=items.find(stop=>stop.end && Date.parse(stop.start)<=now && now<Date.parse(stop.end));
  const upcomingFixed=fixed.find(stop=>Date.parse(stop.start)>=now);
  const upcoming=items.find(stop=>stop.start && Date.parse(stop.start)>=now);
  if (inProgress) return {label:"In progress",stop:inProgress};
  if (upcomingFixed) return {label:"Next commitment",stop:upcomingFixed};
  if (upcoming) return {label:"Up next",stop:upcoming};
  const flexible=items.find(stop=>!stop.start);
  return flexible ? {label:"Flexible plan",stop:flexible} : {label:"Day complete",stop:null};
}

function searchStops(trip,query,backups=new Set()) {
  const normalize=text=>text.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
  const words=normalize(query.trim()).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const matches=[];
  for (const day of trip.days) {
    const routes=[["main",timeline(day,backups.has(day.id))],["indoor",day.indoor?.stops ?? []]];
    for (const [route,stops] of routes) for (const stop of stops) {
      const {guide,leg}=stop;
      const fields=[day.title,day.place,stop.title,stop.address,stop.note,leg?.note,guide?.entry,guide?.cost,guide?.hours,
        guide?.prepare,guide?.headsUp,guide?.backup,...(guide?.steps ?? [])];
      const searchable=normalize(fields.join(" "));
      if (words.every(word=>searchable.includes(word))) matches.push({day,route,stop});
    }
  }
  return matches;
}

function summary(day,items,now) {
  if (localDate(now,day.zone)<day.date) {
    const fixed=items.find(stop=>stop.kind==="fixed");
    return {label:fixed ? "First commitment" : "Planned day",stop:fixed ?? items[0] ?? null};
  }
  if (localDate(now,day.zone)>day.date) return {label:"Earlier in this trip",stop:null};
  return nextStop(items,now);
}
