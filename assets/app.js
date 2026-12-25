"use strict";
(()=>{
const root=document.getElementById("daymark");
const byId=name=>root.querySelector("#dm-"+name);
const view=byId("view");
const editor=byId("editor");
const dialog=byId("dialog");
const standalone=window.parent===window;
const canRoute=standalone && /^(https?:|file:)$/.test(location.protocol);
let trip=validateTrip(defaultTrip);
let builtIn=true;
let tab="today";
let dayId=null;
let routeOverride=null;
let backups=new Set();
let indoorDays=new Set();
let completedChecks=new Set();
let addressText="";
let sessionOnlyTrip=false;
const htmlEscape=text=>String(text ?? "").replace(/[&<>"']/g,ch=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
})[ch]);

function routeParams() {
  return canRoute ? new URLSearchParams(location.search) : new URLSearchParams();
}

function readRoute() {
  const state=getRoute(routeParams(),trip,Date.now());
  ({tab,dayId}=state);
  routeOverride=state.route;
}

function updateRoute(action="pushState") {
  if (!canRoute) return;
  const url=new URL(location.href);
  url.searchParams.set("tab",tab);
  if (dayId) url.searchParams.set("day",dayId);
  else url.searchParams.delete("day");
  if (dayId && routeOverride) url.searchParams.set("route",routeOverride);
  else url.searchParams.delete("route");
  if (url.href!==location.href) {
    try { history[action](null,"",url); } catch {}
  }
}

function notify(message) {
  const output=byId("notice");
  output.hidden=!message;
  output.textContent=message;
}

function showFileMessage(message,error=false) {
  const output=byId("file-message");
  output.textContent=message;
  output.classList.toggle("dm-file-error",error);
}

function remember() {
  if (!standalone) return false;
  try {
    const plan={backups:[...backups],indoorDays:[...indoorDays],completedChecks:[...completedChecks]};
    if (builtIn) localStorage.setItem(builtInPlanKey,JSON.stringify(plan));
    else localStorage.setItem(storeKey,JSON.stringify({trip,...plan}));
    return true;
  } catch { return false; }
}

function restore() {
  if (!standalone) return;
  try {
    const stored=localStorage.getItem(storeKey);
    let plan;
    if (stored) {
      plan=JSON.parse(stored);
      trip=parseTrip(JSON.stringify(plan.trip));
      builtIn=false;
    } else {
      const legacy={backups:JSON.parse(localStorage.getItem(builtInBackupKey) ?? "[]")};
      plan=JSON.parse(localStorage.getItem(builtInPlanKey) ?? "null") ?? legacy;
    }
    const restoreIds=(values,eligible)=>new Set(Array.isArray(values) ? values.filter(id=>eligible.some(item=>item.id===id)) : []);
    backups=restoreIds(plan.backups,trip.days.filter(day=>day.fallback));
    indoorDays=restoreIds(plan.indoorDays,trip.days.filter(day=>day.indoor));
    completedChecks=restoreIds(plan.completedChecks,trip.checks ?? []);
  } catch { notify("The saved trip could not be opened. Import a backup from Trip file."); }
}

function button(label,action,value="",kind="quiet",attrs="") {
  return '<button type="button" class="dm-button dm-'+kind+'" data-dm="'+action+'" data-value="'+htmlEscape(value)+'" '+attrs+'>'+htmlEscape(label)+'</button>';
}

function link(url,label) {
  return '<a class="dm-button dm-quiet" href="'+htmlEscape(url)+'" target="_blank" rel="noopener noreferrer">'+htmlEscape(label)+'</a>';
}

function referenceLinks(sources) {
  return sources?.length ? '<div class="dm-actions">'+sources.map(({url,label})=>link(url,label)).join("")+'</div>' : "";
}

function dayGuidance(day) {
  if (!day.note && !day.links?.length) return "";
  const note=day.note ? '<p>'+htmlEscape(day.note)+'</p>' : "";
  return '<section class="dm-day-note" aria-label="Day notes">'+note+referenceLinks(day.links)+'</section>';
}

function isIndoor(day) {
  if (!day.indoor) return false;
  return day.id===dayId && routeOverride ? routeOverride==="indoor" : indoorDays.has(day.id);
}

function currentStops(day) {
  return timeline(day,backups.has(day.id),isIndoor(day));
}

function routeSwitcher(day) {
  if (!day.indoor) return "";
  const inside=isIndoor(day);
  const main=button("Main route","route","main","quiet",'aria-pressed="'+!inside+'"');
  const indoor=button("Indoor route","route","indoor","quiet",'aria-pressed="'+inside+'"');
  const note=inside ? '<p class="dm-sub">'+htmlEscape(day.indoor.note)+'</p>' : "";
  return '<section class="dm-route" aria-label="Route options"><div class="dm-actions">'+main+indoor+'</div>'+note+'</section>';
}

function placeActions(stop,key) {
  const map=mapLink(stop);
  const items=[
    stop.address ? button("Show address","address",key) : "",
    map ? link(map,"Open map") : "",
    stop.source && !stop.guide?.links?.length ? link(stop.source,"Official info") : ""
  ];
  return items.some(Boolean) ? '<div class="dm-actions">'+items.join("")+'</div>' : "";
}

function schedule(day,items,now) {
  if (!items.length) return '<section class="dm-timeline"><h2>Schedule</h2><p>No stops planned for this day.</p></section>';
  const active=summary(day,items,now);
  const rows=items.map((stop,index)=>{
    const zone=stop.zone ?? day.zone;
    const start=stop.start ? asTime(stop.start,zone) : "Any time";
    const endZone=stop.endZone ?? zone;
    const end=stop.end ? '<p class="dm-time">Until '+htmlEscape(asTime(stop.end,endZone))+
      (localDate(Date.parse(stop.end),endZone)!==localDate(Date.parse(stop.start),zone) ? " · "+htmlEscape(asDay(localDate(Date.parse(stop.end),endZone),"short")) : "")+"</p>" : "";
    const current=active.label==="In progress" && active.stop===stop;
    const badge=current ? "Now" : stop.alternate ? "Fallback" : stop.kind==="fixed" ? "Fixed time" : "";
    const details=stop.guide || stop.note || stop.source || stop.address || stop.map;
    const previous=items[index-1];
    const directions=directionsLink(previous,stop);
    const modes={walking:"Walk",transit:"Transit",inside:"On site"};
    const leg=stop.leg ? '<div class="dm-leg">'+
      '<p class="dm-meta">'+modes[stop.leg.mode]+' · '+htmlEscape(stop.leg.time)+'</p>'+
      '<p class="dm-sub">'+htmlEscape(stop.leg.note)+'</p>'+
      (directions ? link(directions,"Directions from previous stop") : "")+'</div>' : "";
    const firstStep=stop.guide?.steps?.[0];
    return '<li class="'+(current ? "dm-current-stop" : "")+'">'+leg+'<div class="dm-stop-row"><div><p class="dm-time">'+htmlEscape(start)+'</p>'+end+
      '</div><div><div class="dm-stop-head"><h3>'+htmlEscape(stop.title)+'</h3>'+(badge ? '<span class="dm-badge">'+badge+'</span>' : "")+'</div>'+
      (stop.address ? '<p class="dm-sub">'+htmlEscape(stop.address)+'</p>' : "")+
      (firstStep ? '<p class="dm-first-step"><strong>Start here.</strong> '+htmlEscape(firstStep)+'</p>' : "")+
      (details ? '<div class="dm-actions">'+button("Stop guide","guide",stop.id,"quiet",'aria-haspopup="dialog"')+'</div>' : "")+'</div></div></li>';
  });
  return '<section class="dm-timeline" aria-label="Schedule"><h2>Schedule</h2><ol>'+rows.join("")+'</ol></section>';
}

function fallback(day,on) {
  if (!day.fallback) return "";
  const replaced=day.stops.find(stop=>stop.id===day.fallback.replaces);
  const choice=day.fallback;
  return '<aside class="dm-card '+(on ? "dm-active" : "")+'" aria-label="Fallback plan"><p class="dm-meta">'+
    (on ? "Fallback in use" : "Fallback plan")+'</p><h3>'+htmlEscape(choice.title)+'</h3>'+
    '<p class="dm-sub">Alternative to '+htmlEscape(replaced.title)+'</p>'+
    (choice.note ? '<p>'+htmlEscape(choice.note)+'</p>' : "")+
    '<div class="dm-actions">'+button(on ? "Restore original" : "Use fallback","fallback",day.id,on ? "quiet" : "primary")+'</div>'+
    (on && replaced.kind==="fixed" ? '<p class="dm-sub">Any original reservation still needs to be changed with the venue.</p>' : "")+
    placeActions(choice,".fallback")+'</aside>';
}

function today(day,items,now) {
  const result=summary(day,items,now);
  const stop=result.stop;
  const zone=stop?.zone ?? day.zone;
  const title=stop ? stop.title : day.title;
  const time=stop?.start ? asTime(stop.start,zone)+(stop.end ? " to "+asTime(stop.end,stop.endZone ?? zone) : "") : "";
  const deadline=stop?.leaveBy ? asTime(stop.leaveBy,zone) : "";
  const clock=localDate(now,day.zone)===day.date
    ? "Local time · "+dateFormat(day.zone,"time").format(now)+
      (trip.homeZone && trip.homeZone!==day.zone ? " · Home "+dateFormat(trip.homeZone,"time").format(now) : "")
    : "";
  const running=result.label==="In progress" && stop?.end;
  const progress=running ? '<div class="dm-progress"><progress max="'+(Date.parse(stop.end)-Date.parse(stop.start))+'" value="'+
    (now-Date.parse(stop.start))+'" aria-label="Scheduled stop progress"></progress><span>'+Math.ceil((Date.parse(stop.end)-now)/60000)+' min left</span></div>' : "";
  const following=stop ? items.slice(items.indexOf(stop)+1).find(item=>item.start && Date.parse(item.start)>=now) : null;
  const tomorrow=result.label==="Day complete" ? trip.days[trip.days.indexOf(day)+1] : null;
  const next=following ? '<p class="dm-next">Next '+htmlEscape(asTime(following.start,following.zone ?? day.zone))+' · '+htmlEscape(following.title)+'</p>' :
    tomorrow ? '<p class="dm-next">Tomorrow · '+htmlEscape(tomorrow.title)+'</p>' : "";
  return '<section class="dm-main-card" aria-label="'+htmlEscape(result.label)+'"><p class="dm-meta">'+htmlEscape(result.label)+'</p>'+
    '<h2>'+htmlEscape(title)+'</h2>'+
    (time ? '<p class="dm-time">'+htmlEscape(time)+'</p>' : "")+
    (deadline ? '<p class="dm-leave">Leave by '+htmlEscape(deadline)+
      (Date.parse(stop.leaveBy)<now && now<Date.parse(stop.start) ? " · time passed" : "")+'</p>' : "")+
    progress+(clock ? '<p class="dm-clock">'+htmlEscape(clock)+'</p>' : "")+
    next+(stop ? '<div class="dm-actions">'+button("Stop guide","guide",stop.id,"primary",'aria-haspopup="dialog"')+
      (stop.address ? button("Show address","address",stop.id) : "")+'</div>' : "")+
    (stop?.note ? '<p class="dm-today-note">'+htmlEscape(stop.note)+'</p>' : "")+'</section>';
}

function dayRail(current,now) {
  const days=trip.days.map((day,index)=>{
    const currentDay=day.id===current.id;
    const date=day.date===localDate(now,day.zone) ? "Today" : asDay(day.date,"short");
    return '<button type="button" class="dm-day-chip" data-dm="day" data-value="'+htmlEscape(day.id)+'"'+
      (currentDay ? ' aria-current="date"' : "")+'><span class="dm-meta">Day '+(index+1)+' · '+htmlEscape(date)+'</span><strong>'+htmlEscape(day.title)+'</strong></button>';
  });
  return '<nav class="dm-day-rail" aria-label="Jump to day">'+days.join("")+'</nav>';
}

function planView() {
  if (!trip.checks?.length) return '<section class="dm-card"><h2>Before you go</h2><p>This trip has no checklist.</p></section>';
  const checks=trip.checks.map(check=>{
    const done=completedChecks.has(check.id);
    return '<li><div><h3>'+htmlEscape(check.title)+'</h3>'+(check.note ? '<p class="dm-sub">'+htmlEscape(check.note)+'</p>' : "")+
      referenceLinks(check.links)+'</div>'+button(done ? "Done" : "Mark done","check",check.id,done ? "primary" : "quiet",'aria-pressed="'+done+'"')+'</li>';
  });
  return '<section class="dm-card dm-plan"><header><h2>Before you go</h2><p class="dm-meta">'+completedChecks.size+' of '+trip.checks.length+
    ' complete</p></header><ul>'+checks.join("")+'</ul></section>';
}

function dayList(current) {
  const days=trip.days.map(day=>'<li><button type="button" data-dm="day" data-value="'+htmlEscape(day.id)+'"'+
    (day.id===current.id ? ' aria-current="date"' : "")+'><span class="dm-meta">'+htmlEscape(asDay(day.date,"short"))+
    ' · '+htmlEscape(day.place)+'</span><strong>'+htmlEscape(day.title)+'</strong></button></li>');
  return '<aside class="dm-day-list" aria-label="Trip days"><h2>Trip days</h2><ol>'+days.join("")+'</ol></aside>';
}

function selectedDay() {
  return trip.days.find(day=>day.id===dayId) ?? chooseDay(trip,Date.now());
}

function render(focus=null) {
  const day=selectedDay();
  const index=trip.days.indexOf(day);
  const on=backups.has(day.id);
  const items=currentStops(day);
  const now=Date.now();
  byId("title").textContent=trip.title;
  const first=trip.days[0].date;
  const last=trip.days.at(-1).date;
  byId("trip-range").textContent=first===last ? asDay(first) : asDay(first,"short")+" to "+asDay(last);
  for(const item of root.querySelectorAll('[data-dm="tab"]')) {
    if (item.dataset.value===tab) item.setAttribute("aria-current","page");
    else item.removeAttribute("aria-current");
  }
  const plannedHours=scheduleWindow(day,items);
  const controls='<div class="dm-controls"><div><p class="dm-meta">Day '+(index+1)+' of '+trip.days.length+
    ' · '+htmlEscape(asDay(day.date,"short"))+' · '+htmlEscape(day.place)+'</p><h2>'+htmlEscape(day.title)+'</h2>'+
    (plannedHours ? '<p class="dm-schedule-window">Planned hours · '+htmlEscape(plannedHours)+'</p>' : "")+'</div>'+
    '<div class="dm-actions">'+
    button("Previous","relative","-1","quiet",index===0 ? "disabled" : "")+
    button("Next","relative","1","quiet",index===trip.days.length-1 ? "disabled" : "")+
    (dayId ? button("Jump to today","auto") : "")+
    (canRoute ? button("Copy day link","share") : "")+'</div></div>';
  const status=tab==="today" ? today(day,items,now) : "";
  const alternative=isIndoor(day) ? "" : fallback(day,on);
  const content=routeSwitcher(day)+dayGuidance(day)+schedule(day,items,now);
  const body=tab==="days"
    ? '<div class="dm-layout"><div>'+content+'</div><div>'+dayList(day)+
      (alternative ? '<div style="margin-top:1rem">'+alternative+'</div>' : "")+'</div></div>'
    : alternative ? '<div class="dm-layout"><div>'+content+'</div>'+alternative+'</div>' : content;
  view.dataset.day=day.id;
  view.dataset.route=isIndoor(day) ? "indoor" : "main";
  view.dataset.tab=tab;
  view.innerHTML=tab==="plan" ? planView() : dayRail(day,now)+status+controls+body;
  const rail=view.querySelector(".dm-day-rail");
  const selected=rail?.querySelector('[aria-current="date"]');
  if (selected && rail.clientWidth) {
    const railBounds=rail.getBoundingClientRect();
    const bounds=selected.getBoundingClientRect();
    rail.scrollLeft+=bounds.left-railBounds.left+(bounds.width-railBounds.width)/2;
  }
  if (focus) {
    const target=[...root.querySelectorAll("[data-dm]")].find(el=>el.dataset.dm===focus.action && el.dataset.value===focus.value &&
      !el.disabled && el.getClientRects().length);
    if (target) target.focus();
    else {
      const heading=view.querySelector("h2");
      heading.tabIndex=-1;
      heading.focus();
    }
  }
}

function openDialog(mode,title) {
  byId("dialog-title").textContent=title;
  for (const panel of ["address","file","guide","search"]) byId(panel+"-panel").hidden=mode!==panel;
  dialog.classList.toggle("dm-guide-sheet",mode==="guide");
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  byId("dialog-title").focus();
}

function findVisibleStop(key) {
  const day=selectedDay();
  return key===".fallback" ? day.fallback : currentStops(day).find(item=>item.id===key);
}

function openAddress(key) {
  const stop=findVisibleStop(key);
  if (!stop?.address) return;
  addressText=stop.address;
  byId("address").textContent=addressText;
  byId("address-message").textContent="";
  openDialog("address",stop.title);
}

function openGuide(key) {
  const stop=findVisibleStop(key);
  if (!stop) return;
  const guide=stop.guide ?? {};
  const facts=[["Hours",guide.hours],["Cost",guide.cost],["Where to enter",guide.entry],["Before you go",guide.prepare]];
  const details=facts.filter(([,content])=>content).map(([label,content])=>'<div><dt>'+label+'</dt><dd>'+htmlEscape(content)+'</dd></div>').join("");
  const steps=guide.steps?.length ? '<h3>At the stop</h3><ol>'+guide.steps.map(step=>'<li>'+htmlEscape(step)+'</li>').join("")+'</ol>' : "";
  const headsUp=guide.headsUp ? '<p class="dm-heads-up">'+htmlEscape(guide.headsUp)+'</p>' : "";
  const backup=guide.backup ? '<div class="dm-guide-backup"><h3>If plans change</h3><p>'+htmlEscape(guide.backup)+'</p></div>' : "";
  const sources=(guide.links?.length || guide.checked) ? '<section class="dm-guide-sources"><h3>Sources'+
    (guide.checked ? ' · checked '+htmlEscape(asDay(guide.checked,"short")) : "")+'</h3>'+referenceLinks(guide.links)+'</section>' : "";
  const items=currentStops(selectedDay());
  const previous=items[items.findIndex(item=>item.id===key)-1];
  const directions=directionsLink(previous,stop);
  const leg=stop.leg ? '<h3>Getting there · '+htmlEscape(stop.leg.time)+'</h3><p>'+htmlEscape(stop.leg.note)+'</p>'+
    (directions ? '<div class="dm-actions">'+link(directions,"Directions from previous stop")+'</div>' : "") : "";
  byId("guide-panel").innerHTML=(stop.address ? '<p class="dm-sub">'+htmlEscape(stop.address)+'</p>' : "")+
    (details ? '<dl class="dm-guide-facts">'+details+'</dl>' : "")+leg+steps+headsUp+backup+
    (!stop.guide && stop.note ? '<p>'+htmlEscape(stop.note)+'</p>' : "")+placeActions(stop,key)+sources;
  openDialog("guide",stop.title);
}

function renderSearch() {
  const query=byId("search-query").value.trim();
  const matches=searchStops(trip,query,backups);
  byId("search-results").innerHTML=matches.slice(0,24).map(({day,route,stop})=>'<li><button type="button" data-dm="search-result" data-value="'+
    htmlEscape([day.id,route,stop.id].join(":"))+'"><strong>'+htmlEscape(stop.title)+'</strong><span class="dm-meta">'+
    htmlEscape(asDay(day.date,"short"))+' · '+(route==="indoor" ? "Indoor route" : "Main route")+'</span></button></li>').join("");
  byId("search-status").textContent=query ? (matches.length ? Math.min(24,matches.length)+" of "+matches.length+" matching stops" : "No stops match.") : "";
}

function openSearch() {
  byId("search-query").value="";
  renderSearch();
  openDialog("search","Search the itinerary");
  byId("search-query").focus();
}

async function copyText(value,onDone,onDenied) {
  try { await navigator.clipboard.writeText(value); onDone(); }
  catch { onDenied(); }
}

function exportTrip() {
  const file=new Blob([JSON.stringify(trip,null,2)+"\n"],{type:"application/json"});
  const url=URL.createObjectURL(file);
  const anchor=document.createElement("a");
  anchor.href=url;
  anchor.download="daymark-trip.json";
  anchor.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
  showFileMessage("If the download is blocked, copy the trip JSON displayed above.");
}

function applyTrip() {
  try {
    trip=parseTrip(editor.value);
    builtIn=false;
    dayId=null;
    routeOverride=null;
    tab="today";
    backups.clear();
    indoorDays.clear();
    completedChecks.clear();
    const saved=remember();
    sessionOnlyTrip=!saved;
    updateRoute("replaceState");
    dialog.close();
    notify(saved ? "Trip saved on this device." : "Trip loaded for this session. Keep the trip JSON as a backup.");
    render();
  } catch(error) { showFileMessage(error.message,true); }
}

root.addEventListener("click",event=>{
  const control=event.target.closest("[data-dm]");
  if (!control || !root.contains(control)) return;
  const {dm:action,value}=control.dataset;
  switch(action) {
    case "tab": tab=value; break;
    case "day":
      if (dayId!==value) routeOverride=null;
      dayId=value;
      break;
    case "relative": {
      const index=trip.days.indexOf(selectedDay())+Number(value);
      dayId=trip.days[index]?.id ?? dayId;
      routeOverride=null;
      break;
    }
    case "auto": dayId=null; routeOverride=null; break;
    case "route": {
      const day=selectedDay();
      if (value==="indoor") indoorDays.add(day.id); else indoorDays.delete(day.id);
      if (dayId) routeOverride=value;
      remember();
      break;
    }
    case "check":
      if (completedChecks.has(value)) completedChecks.delete(value); else completedChecks.add(value);
      remember();
      render({action,value});
      return;
    case "fallback":
      if (backups.has(value)) backups.delete(value); else backups.add(value);
      remember();
      render({action,value});
      return;
    case "settings":
      editor.value=JSON.stringify(trip,null,2);
      showFileMessage("");
      openDialog("file","Trip file");
      return;
    case "close": dialog.close(); return;
    case "address": openAddress(value); return;
    case "guide": openGuide(value); return;
    case "search": openSearch(); return;
    case "search-result": {
      const [matchDay,matchRoute,matchStop]=value.split(":");
      dayId=matchDay;
      routeOverride=trip.days.find(day=>day.id===dayId)?.indoor ? matchRoute : null;
      tab="days";
      updateRoute();
      render();
      openGuide(matchStop);
      return;
    }
    case "copy-address":
      copyText(addressText,()=>byId("address-message").textContent="Address copied.",
        ()=>byId("address-message").textContent="Select the address above to copy it.");
      return;
    case "share": {
      const url=new URL(location.href);
      const day=selectedDay();
      url.searchParams.set("tab",tab);
      url.searchParams.set("day",day.id);
      if (day.indoor) url.searchParams.set("route",isIndoor(day) ? "indoor" : "main");
      else url.searchParams.delete("route");
      copyText(url.href,()=>notify("Day link copied. The itinerary file stays on this device."),
        ()=>window.prompt("Copy this day link",url.href));
      return;
    }
    case "draft": editor.value=JSON.stringify(defaultTrip,null,2); showFileMessage("NYC plan loaded in the editor. Select Save trip to apply it."); return;
    case "export": exportTrip(); return;
    case "apply": applyTrip(); return;
    default: return;
  }
  updateRoute();
  render({action,value});
});

byId("search-query").addEventListener("input",renderSearch);

byId("import").addEventListener("change",async event=>{
  const file=event.target.files?.[0];
  if (!file) return;
  event.target.value="";
  try {
    if (file.size>maxBytes) throw new Error("Trip files can be up to 256 KB.");
    const source=await file.text();
    parseTrip(source);
    editor.value=source;
    showFileMessage("File is valid. Select Save trip to replace the current plan.");
  } catch(error) { showFileMessage(error.message,true); }
});

if (canRoute) window.addEventListener("popstate",()=>{ readRoute(); render(); });
if (standalone) {
  const refreshTime=()=>{
    if (document.hidden || dialog.open) return;
    if (!view.contains(document.activeElement)) { render(); return; }
    const card=view.querySelector(".dm-main-card");
    const day=selectedDay();
    if (card && !card.contains(document.activeElement) && day.id===view.dataset.day) {
      card.outerHTML=today(day,currentStops(day),Date.now());
    }
  };
  setInterval(refreshTime,30000);
  document.addEventListener("visibilitychange",refreshTime);
}

function setOffline(text) {
  const status=byId("offline");
  status.hidden=false;
  status.textContent=text;
}

async function checkOffline() {
  if (!standalone || !/^https?:$/.test(location.protocol)) return;
  if (!("serviceWorker" in navigator)) { setOffline("Offline install unavailable"); return; }
  const workers=navigator.serviceWorker;
  const workerUrl=new URL("./sw.js",location.href).href;
  let controller=workers.controller;
  let updateReady=false;
  const applyUpdate=()=>{
    if (!updateReady || document.hidden || dialog.open || sessionOnlyTrip) return;
    updateReady=false;
    location.reload();
  };
  const status=()=>{
    const next=workers.controller;
    const ready=next?.scriptURL===workerUrl;
    if (ready && controller && controller!==next) updateReady=true;
    controller=next;
    setOffline(ready ? "Offline copy ready" : "Preparing offline copy");
    applyUpdate();
  };
  workers.addEventListener("controllerchange",status);
  dialog.addEventListener("close",applyUpdate);
  status();
  try {
    const registration=await workers.register("./sw.js");
    let lastCheck=-Infinity;
    const findUpdate=async()=>{
      const now=performance.now();
      if (document.hidden || !navigator.onLine || now-lastCheck<60000) return;
      lastCheck=now;
      try { await registration.update(); } catch {}
    };
    document.addEventListener("visibilitychange",()=>{ applyUpdate(); findUpdate(); });
    window.addEventListener("online",()=>{ lastCheck=-Infinity; findUpdate(); });
    setInterval(findUpdate,5*60000);
    findUpdate();
  } catch {
    if (controller?.scriptURL!==workerUrl) setOffline("Offline copy unavailable");
  }
}

restore();
readRoute();
render();
checkOffline();
})();
