"use strict";
(()=>{
const root=document.getElementById("daymark");
const byId=name=>root.querySelector("#dm-"+name);
const view=byId("view");
const editor=byId("editor");
const dialog=byId("dialog");
const navigation=root.querySelector(".dm-nav");
const standalone=window.parent===window;
const canRoute=standalone && /^(https?:|file:)$/.test(location.protocol);
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
const mapProvider=/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints>1) ? "apple" : "google";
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
let dialogTrigger=null;
let returnToStop="";
let activeTransition=null;
let noticeTimer;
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
  const url=tabUrl(tab);
  if (url.href!==location.href) {
    try { history[action](null,"",url); } catch {}
  }
}

function notify(message) {
  const output=byId("notice");
  output.textContent=message;
  clearTimeout(noticeTimer);
  if (message) noticeTimer=setTimeout(()=>{ output.textContent=""; },6500);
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

function icon(name) {
  return '<svg class="dm-icon" aria-hidden="true" focusable="false"><use href="#dm-icon-'+name+'"/></svg>';
}

function button(label,action,value="",kind="quiet",attrs="",glyph="") {
  return '<button type="button" class="dm-button dm-'+kind+'" data-dm="'+action+'" data-value="'+htmlEscape(value)+'" '+attrs+'>'+
    (glyph ? icon(glyph) : "")+htmlEscape(label)+'</button>';
}

function iconButton(label,action,value,glyph,disabled=false) {
  return button("",action,value,"quiet dm-icon-button",'aria-label="'+label+'" title="'+label+'"'+(disabled ? " disabled" : ""),glyph);
}

function link(url,label,kind="text",glyph="external") {
  return '<a class="dm-button dm-'+kind+'" href="'+htmlEscape(url)+'" target="_blank" rel="noopener noreferrer">'+
    htmlEscape(label)+icon(glyph)+'</a>';
}

function referenceLinks(sources) {
  return sources?.length ? '<div class="dm-references">'+sources.map(({url,label})=>link(url,label)).join("")+'</div>' : "";
}

function dayGuidance(day) {
  if (!day.note && !day.links?.length) return "";
  const note=day.note ? '<p>'+htmlEscape(day.note)+'</p>' : "";
  const open=day.id==="christmas-midtown" && !isIndoor(day) ? " open" : "";
  return '<details class="dm-day-note"'+open+'><summary>Day notes and conditions'+icon("down")+
    '</summary><div class="dm-day-note-body">'+note+referenceLinks(day.links)+'</div></details>';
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
  const main=button("Main route","route","main","quiet",'aria-pressed="'+!inside+'"',"main");
  const indoor=button("Indoor route","route","indoor","quiet",'aria-pressed="'+inside+'"',"indoor");
  const note=inside ? '<p class="dm-sub">'+htmlEscape(day.indoor.note)+'</p>' : "";
  return '<section class="dm-route" aria-label="Route options"><div class="dm-route-options">'+main+indoor+'</div>'+note+'</section>';
}

function placeActions(stop,key) {
  const map=mapLink(stop,mapProvider);
  const items=[
    stop.address ? button("Show address","address",key,"quiet","", "pin") : "",
    map ? link(map,"Open map","quiet","map") : "",
    stop.source && !stop.guide?.links?.length ? link(stop.source,"Official info") : ""
  ];
  return items.some(Boolean) ? '<div class="dm-actions">'+items.join("")+'</div>' : "";
}

function stopTime(instant,zone,dayZone) {
  return dateFormat(zone,zone===dayZone ? "wall" : "time").format(Date.parse(instant));
}

function schedule(day,items,now) {
  if (!items.length) return '<section class="dm-timeline"><h2>Schedule</h2><p>No stops planned for this day.</p></section>';
  const active=summary(day,items,now);
  const rows=items.map((stop,index)=>{
    const zone=stop.zone ?? day.zone;
    const start=stop.start ? stopTime(stop.start,zone,day.zone) : "Any time";
    const endZone=stop.endZone ?? zone;
    const end=stop.end ? ' – '+stopTime(stop.end,endZone,day.zone)+
      (localDate(Date.parse(stop.end),endZone)!==localDate(Date.parse(stop.start),zone) ? " · "+asDay(localDate(Date.parse(stop.end),endZone),"short") : "") : "";
    const current=active.label==="In progress" && active.stop===stop;
    const badge=stop.alternate ? "Fallback" : stop.kind==="fixed" ? "Fixed time" : "";
    const details=stop.guide || stop.note || stop.source || stop.address || stop.map;
    const previous=items[index-1];
    const directions=directionsLink(previous,stop,mapProvider);
    const modes={walking:"Walk",transit:"Transit",inside:"On site"};
    const leg=stop.leg ? '<div class="dm-leg">'+
      '<p class="dm-leg-title">'+icon(stop.leg.mode==="inside" ? "indoor" : "main")+modes[stop.leg.mode]+' · '+htmlEscape(stop.leg.time)+'</p>'+
      '<p class="dm-sub">'+htmlEscape(stop.leg.note)+'</p>'+
      (directions ? link(directions,"Directions from previous stop","text","map") : "")+'</div>' : "";
    const firstStep=stop.guide?.steps?.[0];
    return '<li data-stop="'+htmlEscape(stop.id)+'" class="'+(current ? "dm-current-stop" : "")+'">'+leg+
      '<article class="dm-stop-row"><div class="dm-stop-meta"><p class="dm-time">'+htmlEscape(start+end)+'</p><span class="dm-badge" data-label="'+badge+'"'+
      (current || badge ? "" : " hidden")+'>'+(current ? "Now" : badge)+'</span></div><h4 class="dm-stop-head">'+htmlEscape(stop.title)+'</h4>'+
      (stop.address ? '<p class="dm-sub">'+htmlEscape(stop.address)+'</p>' : "")+
      (firstStep ? '<p class="dm-first-step"><strong>Start here.</strong> '+htmlEscape(firstStep)+'</p>' : "")+
      (details ? '<div class="dm-actions">'+button("Stop guide","guide",stop.id,"text",'aria-haspopup="dialog" aria-label="Stop guide for '+htmlEscape(stop.title)+'"',"next")+'</div>' : "")+'</article></li>';
  });
  const periods=schedulePeriods(day,items);
  const jumps=periods.length>1 ? '<nav class="dm-period-links" aria-label="Jump to time of day">'+
    periods.map(({title},index)=>button(title,"period",String(index))).join("")+'</nav>' : "";
  const grouped=periods.map(({title,index},group)=>'<section class="dm-period" aria-labelledby="dm-period-'+group+'">'+
    '<h3 id="dm-period-'+group+'" tabindex="-1">'+htmlEscape(title)+'</h3><ol class="dm-period-list" role="list" start="'+(index+1)+'">'+
    rows.slice(index,periods[group+1]?.index).join("")+'</ol></section>').join("");
  return '<section class="dm-timeline" aria-label="Schedule"><header class="dm-timeline-header"><h2>Schedule</h2><p class="dm-meta">'+items.length+
    (items.length===1 ? " stop" : " stops")+'</p></header>'+jumps+grouped+'</section>';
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
  const time=stop?.start ? timeRange(stop.start,zone,stop.end,stop.endZone ?? zone) : "";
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
  const next=following ? 'Next '+stopTime(following.start,following.zone ?? day.zone,day.zone)+' · '+following.title : tomorrow ? 'Tomorrow · '+tomorrow.title : "";
  return '<section class="dm-main-card" aria-label="'+htmlEscape(result.label)+'"><div class="dm-card-top"><p class="dm-meta">'+htmlEscape(result.label)+'</p>'+
    (clock ? '<p class="dm-clock">'+htmlEscape(clock)+'</p>' : "")+'</div>'+
    '<h2>'+htmlEscape(title)+'</h2>'+
    (time ? '<p class="dm-time">'+htmlEscape(time)+'</p>' : "")+
    (deadline ? '<p class="dm-leave">Leave by '+htmlEscape(deadline)+
      (Date.parse(stop.leaveBy)<now && now<Date.parse(stop.start) ? " · time passed" : "")+'</p>' : "")+
    progress+(stop ? '<div class="dm-actions">'+button("Stop guide","guide",stop.id,"primary",'aria-haspopup="dialog"',"next")+
      (stop.address ? button("Show address","address",stop.id,"quiet","","pin") : "")+'</div>' : "")+
    (next ? '<p class="dm-next">'+icon("next")+'<span>'+htmlEscape(next)+'</span></p>' : "")+
    (stop?.note ? '<p class="dm-today-note">'+htmlEscape(stop.note)+'</p>' : "")+'</section>';
}

function photoForStop(stop) {
  const id=stop.guide?.photo;
  return Object.hasOwn(itineraryPhotos,id) ? itineraryPhotos[id] : undefined;
}

function photoForDay(day) {
  const stops=isIndoor(day) ? day.indoor.stops : day.stops;
  for (const stop of stops) {
    const photo=photoForStop(stop);
    if (photo) return photo;
  }
}

function photoImage(photo,style,alt="") {
  return '<img class="'+style+'" src="'+htmlEscape(photo.path)+'" alt="'+htmlEscape(alt)+'" width="'+photo.width+
    '" height="'+photo.height+'" loading="lazy" decoding="async">';
}

function photoFigure(photo) {
  if (!photo) return "";
  const credit=(url,label)=>'<a href="'+htmlEscape(url)+'" target="_blank" rel="noopener noreferrer">'+htmlEscape(label)+'</a>';
  return '<figure class="dm-guide-photo">'+photoImage(photo,"dm-guide-image",photo.alt)+'<figcaption><p>'+htmlEscape(photo.caption)+
    '</p><div class="dm-photo-credit">'+credit(photo.source,"Photo by "+photo.credit)+credit(photo.licenseUrl,photo.license)+
    '<span>Resized</span></div></figcaption></figure>';
}

function dayRail(current,now) {
  const days=trip.days.map(day=>{
    const currentDay=day.id===current.id;
    const date=day.date===localDate(now,day.zone) ? "Today" : asDay(day.date,"short");
    const photo=photoForDay(day);
    return '<button type="button" class="dm-day-chip" data-dm="day" data-value="'+htmlEscape(day.id)+'"'+
      (currentDay ? ' aria-current="date"' : "")+'>'+(photo ? photoImage(photo,"dm-chip-photo") : "")+
      '<span class="dm-chip-label"><span class="dm-meta">'+htmlEscape(date)+'</span><strong>'+htmlEscape(day.shortTitle ?? day.title)+
      '</strong></span></button>';
  });
  return '<nav class="dm-day-rail" aria-label="Jump to day"'+(days.length>3 ? ' data-many' : "")+'>'+days.join("")+'</nav>';
}

function planView() {
  if (!trip.checks?.length) return '<section class="dm-card"><h2>Before you go</h2><p>This trip has no checklist.</p></section>';
  const checks=trip.checks.map(check=>{
    const done=completedChecks.has(check.id);
    const body=check.note ? '<p class="dm-sub">'+htmlEscape(check.note)+'</p>' : "";
    return '<li><label class="dm-plan-choice"><input type="checkbox" data-dm="check" data-value="'+htmlEscape(check.id)+'"'+(done ? ' checked' : '')+
      '><span>'+htmlEscape(check.title)+'</span></label><div class="dm-plan-item-body">'+body+referenceLinks(check.links)+'</div></li>';
  });
  return '<section class="dm-card dm-plan"><header><h2>Before you go</h2><p class="dm-meta">'+completedChecks.size+' of '+trip.checks.length+
    ' complete</p></header><progress aria-label="Checklist progress" value="'+completedChecks.size+'" max="'+trip.checks.length+
    '"></progress><ul role="list">'+checks.join("")+'</ul></section>';
}

function dayList(current) {
  const days=trip.days.map(day=>{
    const photo=photoForDay(day);
    return '<li><button type="button" data-dm="day" data-value="'+htmlEscape(day.id)+'"'+
      (day.id===current.id ? ' aria-current="date"' : "")+'>'+(photo ? photoImage(photo,"dm-list-photo") : "")+
      '<span class="dm-day-list-label"><span class="dm-meta">'+htmlEscape(asDay(day.date,"short"))+
      ' · '+htmlEscape(day.place)+'</span><strong>'+htmlEscape(day.title)+'</strong></span></button></li>';
  });
  return '<nav class="dm-day-list" aria-label="Trip days"><h2>Trip days</h2><ol role="list">'+days.join("")+'</ol></nav>';
}

function selectedDay() {
  return trip.days.find(day=>day.id===dayId) ?? chooseDay(trip,Date.now());
}

function rangeLabel(first,last) {
  const formatter=dateFormat("UTC","range");
  return first===last ? formatter.format(Date.parse(first)) : formatter.formatRange
    ? formatter.formatRange(Date.parse(first),Date.parse(last)) : asDay(first,"short")+" to "+asDay(last);
}

function tabUrl(nextTab,day=dayId,route=routeOverride) {
  const url=new URL(location.href);
  url.searchParams.set("tab",nextTab);
  if (day) url.searchParams.set("day",day); else url.searchParams.delete("day");
  if (day && route) url.searchParams.set("route",route); else url.searchParams.delete("route");
  return url;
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
  byId("trip-range").textContent=rangeLabel(first,last);
  for(const item of root.querySelectorAll('[data-dm="tab"]')) {
    if (canRoute) item.href=tabUrl(item.dataset.value);
    if (item.dataset.value===tab) item.setAttribute("aria-current","page");
    else item.removeAttribute("aria-current");
  }
  const plannedHours=scheduleWindow(day,items);
  const controls='<div class="dm-day-context"><div class="dm-day-heading"><div class="dm-day-identity"><p class="dm-meta">Day '+(index+1)+
    ' · '+htmlEscape(day.place)+'</p><h2 tabindex="-1">'+htmlEscape(day.title)+'</h2>'+
    (plannedHours ? '<p class="dm-schedule-window"><span class="dm-visually-hidden">Planned hours </span><strong>'+htmlEscape(plannedHours)+'</strong></p>' : "")+'</div>'+
    '<div class="dm-day-tools"'+(trip.days.length<=3 ? ' data-short-trip' : '')+'>'+iconButton("Previous day","relative","-1","previous",index===0)+
    iconButton("Next day","relative","1","next",index===trip.days.length-1)+
    (canRoute ? iconButton("Share day","share","","share") : "")+'</div>'+
    (dayId && day.id!==chooseDay(trip,now).id ? button("Jump to today","auto","","text") : "")+'</div>'+routeSwitcher(day)+'</div>';
  const status=tab==="today" ? today(day,items,now) : "";
  const side=(tab==="days" ? dayList(day) : "")+dayGuidance(day)+(isIndoor(day) ? "" : fallback(day,on));
  const body='<div class="dm-day-panels'+(side ? "" : " dm-single-column")+'">'+status+controls+
    (side ? '<div class="dm-side">'+side+'</div>' : "")+schedule(day,items,now)+'</div>';
  view.dataset.day=day.id;
  view.dataset.route=isIndoor(day) ? "indoor" : "main";
  view.dataset.tab=tab;
  view.innerHTML=tab==="plan" ? planView() : dayRail(day,now)+body;
  const rail=view.querySelector(".dm-day-rail");
  const selected=rail?.querySelector('[aria-current="date"]');
  if (selected && rail.clientWidth) {
    const railBounds=rail.getBoundingClientRect();
    const bounds=selected.getBoundingClientRect();
    rail.scrollLeft+=bounds.left-railBounds.left+(bounds.width-railBounds.width)/2;
  }
  if (focus) {
    if (focus.action==="tab") window.scrollTo(0,0);
    const target=[...root.querySelectorAll("[data-dm]")].find(el=>el.dataset.dm===focus.action && el.dataset.value===focus.value &&
      !el.disabled && el.getClientRects().length);
    if (target) target.focus({preventScroll:true});
    else {
      const heading=view.querySelector("h2") ?? view;
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
  }
}

function renderNavigation(focus) {
  activeTransition?.skipTransition();
  activeTransition=null;
  if (reducedMotion.matches || !document.startViewTransition || document.hidden) { render(focus); return; }
  const transition=document.startViewTransition(()=>{ if (activeTransition===transition) render(focus); });
  activeTransition=transition;
  transition.ready.catch(()=>{});
  transition.finished.then(()=>{ if (activeTransition===transition) activeTransition=null; },()=>{ if (activeTransition===transition) activeTransition=null; });
}

function syncDialogViewport() {
  const viewport=window.visualViewport;
  if (!dialog.open || !viewport || viewport.scale!==1) return;
  const hiddenHeight=Math.max(0,document.documentElement.clientHeight-viewport.height-viewport.offsetTop);
  dialog.style.setProperty("--dm-vv-height",viewport.height+"px");
  dialog.style.setProperty("--dm-vv-bottom",hiddenHeight+"px");
}

function openDialog(mode,title,focus=byId("dialog-title")) {
  activeTransition?.skipTransition();
  byId("dialog-title").textContent=title;
  for (const panel of ["address","file","guide","search","share"]) byId(panel+"-panel").hidden=mode!==panel;
  dialog.dataset.mode=mode;
  if (!dialog.open) dialog.showModal();
  byId("dialog-body").scrollTop=0;
  syncDialogViewport();
  focus.focus({preventScroll:true});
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
  const facts=[["Where to enter",guide.entry,true],["Hours",guide.hours],["Cost",guide.cost],["Before you go",guide.prepare,true]];
  const details=facts.filter(([,content])=>content).map(([label,content,wide])=>'<div'+(wide ? ' class="dm-wide-fact"' : '')+
    '><dt>'+label+'</dt><dd>'+htmlEscape(content)+'</dd></div>').join("");
  const steps=guide.steps?.length ? '<h3>At the stop</h3><ol class="dm-guide-steps">'+guide.steps.map(step=>'<li>'+htmlEscape(step)+'</li>').join("")+'</ol>' : "";
  const headsUp=guide.headsUp ? '<p class="dm-heads-up">'+htmlEscape(guide.headsUp)+'</p>' : "";
  const backup=guide.backup ? '<div class="dm-guide-backup"><h3>If plans change</h3><p>'+htmlEscape(guide.backup)+'</p></div>' : "";
  const sources=(guide.links?.length || guide.checked) ? '<section class="dm-guide-sources"><h3>Sources'+
    (guide.checked ? ' · checked '+htmlEscape(asDay(guide.checked,"short")) : "")+'</h3>'+referenceLinks(guide.links)+'</section>' : "";
  const items=currentStops(selectedDay());
  const previous=items[items.findIndex(item=>item.id===key)-1];
  const directions=directionsLink(previous,stop,mapProvider);
  const map=mapLink(stop,mapProvider);
  const actions=(directions ? link(directions,"Directions","primary","map") : map ? link(map,"Open map","primary","map") : "")+
    (directions && map ? link(map,"View place","quiet","pin") : "")+
    (stop.address ? button("Copy address","guide-copy",key,"quiet","","copy") : "")+
    (stop.source && !guide.links?.length ? link(stop.source,"Official info") : "");
  const leg=stop.leg ? '<h3>Getting there · '+htmlEscape(stop.leg.time)+'</h3><p>'+htmlEscape(stop.leg.note)+'</p>' : "";
  byId("guide-panel").innerHTML=(stop.address ? '<p class="dm-guide-place">'+htmlEscape(stop.address)+'</p>' : "")+
    (actions ? '<div class="dm-actions dm-guide-actions">'+actions+'</div><p id="dm-guide-message" role="status"></p>' : "")+
    (details ? '<dl class="dm-guide-facts">'+details+'</dl>' : "")+leg+steps+headsUp+backup+
    (!stop.guide && stop.note ? '<p>'+htmlEscape(stop.note)+'</p>' : "")+photoFigure(photoForStop(stop))+sources;
  openDialog("guide",stop.title);
}

function renderSearch() {
  const query=byId("search-query").value.trim();
  const matches=searchStops(trip,query,backups);
  byId("search-results").innerHTML=matches.slice(0,24).map(({day,route,stop})=>'<li><button type="button" data-dm="search-result" data-value="'+
    htmlEscape([day.id,route,stop.id].join(":"))+'"><span><strong>'+htmlEscape(stop.title)+'</strong><span class="dm-meta">'+
    htmlEscape(asDay(day.date,"short"))+' · '+(route==="indoor" ? "Indoor route" : "Main route")+'</span></span>'+icon("next")+'</button></li>').join("");
  byId("search-status").textContent=query ? (matches.length ? (matches.length>24 ? "Showing 24 of "+matches.length+" stops" :
    matches.length+(matches.length===1 ? " matching stop" : " matching stops")) : "No stops match. Try a shorter search.") : "";
}

function openSearch() {
  byId("search-query").value="";
  renderSearch();
  openDialog("search","Search the itinerary",byId("search-query"));
}

async function copyText(value,onDone,onDenied) {
  try { await navigator.clipboard.writeText(value); onDone(); }
  catch { onDenied(); }
}

async function shareDay() {
  const day=selectedDay();
  const route=day.indoor ? (isIndoor(day) ? "indoor" : "main") : null;
  const url=tabUrl(tab,day.id,route).href;
  if (navigator.share) {
    try { await navigator.share({title:day.title,url}); return; }
    catch (error) { if (error.name==="AbortError") return; }
  }
  copyText(url,()=>notify("Day link copied. Trip files stay on this device."),()=>{
    const field=byId("share-link");
    field.value=url;
    openDialog("share","Share day",field);
    field.select();
  });
}

function tripJson() {
  return JSON.stringify(trip,null,2)+"\n";
}

function copyTrip() {
  const json=tripJson();
  const status=byId("copy-trip-status");
  const panel=byId("copy-trip-panel");
  copyText(json,()=>{
    panel.hidden=true;
    status.textContent="Trip JSON copied.";
  },()=>{
    const field=byId("copy-trip-text");
    field.value=json;
    panel.hidden=false;
    status.textContent="Copy the selected JSON below.";
    field.focus();
    field.select();
  });
}

function exportTrip() {
  const file=new Blob([tripJson()],{type:"application/json"});
  const url=URL.createObjectURL(file);
  const anchor=document.createElement("a");
  anchor.href=url;
  anchor.download="travel-itinerary.json";
  anchor.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
  byId("copy-trip-status").textContent="If the download doesn’t start, use Copy trip JSON.";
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
  if (control instanceof HTMLAnchorElement) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
  }
  if (!dialog.open && ["settings","search","address","guide","share"].includes(action)) dialogTrigger=control;
  switch(action) {
    case "tab":
      if (tab===value) { window.scrollTo(0,0); return; }
      tab=value;
      break;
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
      if (control.checked) completedChecks.add(value); else completedChecks.delete(value);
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
      byId("copy-trip-status").textContent="";
      byId("copy-trip-panel").hidden=true;
      byId("copy-trip-text").value="";
      openDialog("file","Trip file");
      return;
    case "period": {
      const heading=byId("period-"+value);
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:"start",behavior:reducedMotion.matches ? "auto" : "smooth"});
      return;
    }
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
      returnToStop=matchStop;
      openGuide(matchStop);
      return;
    }
    case "copy-address":
      copyText(addressText,()=>byId("address-message").textContent="Address copied.",
        ()=>byId("address-message").textContent="Select the address above to copy it.");
      return;
    case "guide-copy": {
      const stop=findVisibleStop(value);
      if (!stop?.address) return;
      const status=byId("guide-message");
      copyText(stop.address,()=>{ status.textContent="Address copied."; },()=>openAddress(value));
      return;
    }
    case "share": shareDay(); return;
    case "draft": editor.value=JSON.stringify(defaultTrip,null,2); showFileMessage("NYC plan loaded in the editor. Select Save trip to apply it."); return;
    case "copy-trip": copyTrip(); return;
    case "export": exportTrip(); return;
    case "apply": applyTrip(); return;
    default: return;
  }
  updateRoute();
  renderNavigation({action,value});
});

byId("search-query").addEventListener("input",renderSearch);
if ("ResizeObserver" in window) {
  new ResizeObserver(()=>{
    document.documentElement.style.setProperty("--dm-nav-height",navigation.getBoundingClientRect().height+"px");
  }).observe(navigation);
}
window.visualViewport?.addEventListener("resize",syncDialogViewport);
window.visualViewport?.addEventListener("scroll",syncDialogViewport);
dialog.addEventListener("close",()=>{
  dialog.style.removeProperty("--dm-vv-height");
  dialog.style.removeProperty("--dm-vv-bottom");
  const match=returnToStop ? view.querySelector('[data-dm="guide"][data-value="'+returnToStop+'"]') : null;
  if (match) match.focus();
  else if (dialogTrigger?.isConnected) dialogTrigger.focus({preventScroll:true});
  returnToStop="";
  dialogTrigger=null;
});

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

if (canRoute) window.addEventListener("popstate",()=>{
  activeTransition?.skipTransition();
  activeTransition=null;
  readRoute();
  render();
});
if (standalone) {
  const refreshTime=()=>{
    if (document.hidden || dialog.open || activeTransition) return;
    const card=view.querySelector(".dm-main-card");
    const day=selectedDay();
    if (day.id!==view.dataset.day) {
      if (!view.contains(document.activeElement)) render();
      return;
    }
    const items=currentStops(day);
    const now=Date.now();
    if (card && !card.contains(document.activeElement)) card.outerHTML=today(day,items,now);
    const state=summary(day,items,now);
    for (const row of view.querySelectorAll("[data-stop]")) {
      const current=state.label==="In progress" && row.dataset.stop===state.stop?.id;
      row.classList.toggle("dm-current-stop",current);
      const badge=row.querySelector(".dm-badge");
      const label=current ? "Now" : badge.dataset.label;
      if (badge.textContent!==label) badge.textContent=label;
      badge.hidden=!label;
    }
  };
  setInterval(refreshTime,30000);
  document.addEventListener("visibilitychange",refreshTime);
}

function setOffline(text) {
  const status=byId("offline");
  status.hidden=false;
  status.dataset.ready=String(text==="Offline copy ready");
  if (status.textContent!==text) status.textContent=text;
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
