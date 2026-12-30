const $ = (id) => document.getElementById(id);
const API_URL = "http://localhost:5000/api";
const state = { role: "admin", page: "overview" };
let liveBuses = [];
const busRows = [
  ["CB-08","North Gate Loop","R. Kumar","Active"],
  ["CB-12","East Residency","S. Prakash","Active"],
  ["CB-03","City Centre Route","M. Anand","Maintenance"],
  ["CB-16","West Hostel Line","K. Suresh","Delayed"]
];
const roleData = {
 admin:{name:"Varsha",title:"Campus administrator",avatar:"VA",subtitle:"Here’s what’s happening across your campus transport today.",note:"Admin workspace",action:"＋ Add a bus",
  stats:[["Total buses","24","2 added this month","▰","blue"],["Students onboard","1,248","+8.2% from last month","♧","green"],["Active routes","18","Across 6 campus zones","⌖","purple"],["On-time rate","96.8%","+2.4% this week","◷","orange"]],
  main:"Fleet activity",mainSub:"Live overview of today's campus operations",side:"Upcoming schedule",sideSub:"Next departures from campus",table:"Fleet status",tableSub:"A quick look at buses assigned to your campus"},
 student:{name:"Alex",title:"Student",avatar:"AS",subtitle:"Your campus commute at a glance. Have a safe journey!",note:"Student workspace",action:"⌖ Find my bus",
  stats:[["My assigned route","CB-08","North Gate Loop","▰","blue"],["Next pickup","08:15 AM","North Gate stop","◷","green"],["Travel this month","18 trips","4 trips this week","⌖","purple"],["Pass status","Active","Valid through 30 Jun 2026","✓","orange"]],
  main:"My weekly commute",mainSub:"Your recent campus travel activity",side:"Upcoming pickups",sideSub:"Your next scheduled stops",table:"Route stop details",tableSub:"Stops on your assigned North Gate Loop"},
 driver:{name:"Kumar",title:"Bus driver",avatar:"RK",subtitle:"Your route and daily driving schedule are ready.",note:"Driver workspace",action:"✓ Start trip",
  stats:[["Assigned bus","CB-08","Campus Bus 08","▰","blue"],["Today's trips","4","2 completed","◷","green"],["Passengers","32","On your assigned route","♧","purple"],["Vehicle status","Ready","Last check: 7:30 AM","✓","orange"]],
  main:"Today's trip progress",mainSub:"Your assigned route activity",side:"Driver schedule",sideSub:"Today's route assignments",table:"Passenger & stop list",tableSub:"Upcoming stops on your assigned route"}
};
function statMarkup(items){return items.map(([label,value,foot,icon,color])=>`<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ic-${color}">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot.includes("+")?`<span class="positive">${foot.split(" ")[0]}</span> ${foot.split(" ").slice(1).join(" ")}`:foot}</div></article>`).join("")}
function chartMarkup(role){
 const values=role==="student"?[32,48,42,66,54,78,62]:role==="driver"?[24,35,52,46,68,72,84]:[38,52,45,68,57,82,72];
 const points=values.map((v,i)=>`${25+i*82},${150-v*1.45}`).join(" ");
 const area=`25,150 ${points} 517,150`;
 return `<div class="chart-wrap"><svg viewBox="0 0 550 170" preserveAspectRatio="none" aria-label="Weekly activity chart"><defs><linearGradient id="fillBlue" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#607cf0" stop-opacity=".22"/><stop offset="100%" stop-color="#607cf0" stop-opacity="0"/></linearGradient></defs>${[35,75,115,150].map(y=>`<line x1="18" y1="${y}" x2="535" y2="${y}" stroke="#edf0f6" stroke-dasharray="3 5"/>`).join("")}<polygon points="${area}" fill="url(#fillBlue)"/><polyline points="${points}" fill="none" stroke="#5b76eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${values.map((v,i)=>`<circle cx="${25+i*82}" cy="${150-v*1.45}" r="3.5" fill="#fff" stroke="#5b76eb" stroke-width="2"/>`).join("")}</svg></div><div class="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div><div class="chart-legend"><span><i class="legend-dot" style="background:#5b76eb"></i>${role==="student"?"Trips taken":role==="driver"?"Trip progress":"Buses in service"}</span><span><i class="legend-dot" style="background:#d9e0fb"></i>Weekly trend</span></div>`
}
function schedules(role){
 const items=role==="student"?[["08:15","North Gate","Pickup · CB-08"],["08:25","Library Junction","Next stop · CB-08"],["03:45","Main Campus","Return trip · CB-08"]]:role==="driver"?[["07:45","North Gate Loop","Trip 1 · Completed"],["10:30","East Residency","Trip 2 · Upcoming"],["01:15","City Centre Route","Trip 3 · Upcoming"]]:[["08:00","North Gate Loop","CB-08 · 32 passengers"],["08:15","East Residency","CB-12 · 28 passengers"],["08:30","West Hostel Line","CB-16 · 21 passengers"]];
 return `<div class="schedule-list">${items.map((x,i)=>`<div class="schedule-item"><div class="time-pill">${x[0]}</div><div class="schedule-info"><strong>${x[1]}</strong><small>${x[2]}</small></div><span class="status-dot" style="${i===2?'background:#e8a14e':''}"></span></div>`).join("")}</div>`
}
function tableMarkup(role){
 let head, rows;
 if(role==="admin"){head=["Bus","Route","Driver","Status"];rows=liveBuses.length ? liveBuses.map(b=>[b.busNumber,b.routeName,b.driverName,b.status]) : busRows}
 else if(role==="student"){head=["Stop","Estimated time","Bus","Status"];rows=[["North Gate","08:15 AM","CB-08","Upcoming"],["Library Junction","08:25 AM","CB-08","Upcoming"],["Main Campus","08:40 AM","CB-08","Active"],["Main Campus Return","03:45 PM","CB-08","Upcoming"]]}
 else{head=["Stop","Scheduled time","Passengers","Status"];rows=[["North Gate","07:45 AM","12","Active"],["Library Junction","08:00 AM","8","Upcoming"],["East Block","08:12 AM","7","Upcoming"],["Main Campus","08:25 AM","5","Upcoming"]]}
 return `<tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>` + rows.map((r,i)=>`<tr><td><div class="bus-cell"><span class="bus-mini">${role==="admin"?"▰":role==="student"?"⌖":"♧"}</span>${r[0]}</div></td>${r.slice(1,-1).map(v=>`<td>${v}</td>`).join("")}<td><span class="status status-${r[r.length-1].toLowerCase()}">${r[r.length-1]}</span></td></tr>`).join("")
}
async function loadBuses(){
 try { const response = await fetch(`${API_URL}/buses`); if (!response.ok) throw new Error("Could not load buses"); liveBuses = await response.json(); if (state.role === "admin") render(); }
 catch (error) { console.warn("CampusBus API is not connected yet:", error.message); }
}
function render(){
 const d=roleData[state.role];$("crumb").textContent=state.page==="overview"?"Overview":state.page[0].toUpperCase()+state.page.slice(1);
 $("pageTitle").textContent="Campus transport overview";$("pageSubtitle").textContent=d.subtitle;$("todayLabel").textContent="TUESDAY, 30 DECEMBER 2026";
 $("roleNote").innerHTML=`<span>✦</span> ${d.note} <b>Demo mode</b>`;$("primaryAction").textContent=d.action;
 $("statGrid").innerHTML=statMarkup(d.stats);$("mainPanelTitle").textContent=d.main;$("mainPanelSub").textContent=d.mainSub;$("mainPanelContent").innerHTML=chartMarkup(state.role);
 $("sidePanelTitle").textContent=d.side;$("sidePanelSub").textContent=d.sideSub;$("sidePanelContent").innerHTML=schedules(state.role);
 $("tableTitle").textContent=d.table;$("tableSub").textContent=d.tableSub;$("tableHead").innerHTML=tableMarkup(state.role).split("</tr>")[0]+"</tr>";$("tableBody").innerHTML=tableMarkup(state.role).split("</tr>").slice(1).join("</tr>");
 $("topAvatar").textContent=d.avatar;
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===state.page));
}
$("roleSelect").addEventListener("change",e=>{state.role=e.target.value;state.page="overview";render();toast(`${roleData[state.role].title} view selected`)});
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{state.page=b.dataset.page;render();if(state.page!=="overview")toast(`${b.textContent.trim()} section selected — demo view`)}));
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2500)}
function openModal(title,text){$("modalTitle").textContent=title;$("modalText").textContent=text;$("modalBackdrop").hidden=false}
$("primaryAction").addEventListener("click",()=>{if(state.role==="admin")openModal("Add a bus","Add a vehicle to your campus fleet. This demo saves locally for this session.");else if(state.role==="student")toast("Your assigned bus is CB-08 · North Gate Loop");else toast("Trip started · CB-08 is ready for its route")});
$("modalClose").addEventListener("click",()=>$("modalBackdrop").hidden=true);
$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))$("modalBackdrop").hidden=true});
$("demoForm").addEventListener("submit", async e=>{
 e.preventDefault();
 const busNumber = $("busName").value.trim();
 const routeName = $("busRoute").value.trim();
 try {
  const response = await fetch(`${API_URL}/buses`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ busNumber, routeName, driverName: "Not assigned", status: "Active" }) });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Unable to save bus");
  $("modalBackdrop").hidden=true; $("demoForm").reset(); toast(`${result.busNumber} saved to MongoDB`); await loadBuses();
 } catch (error) { toast(`Backend error: ${error.message}. Check that the backend is running.`); }
});
$("notificationBtn").addEventListener("click",()=>toast("You're all caught up — no new notifications."));
$("helpBtn").addEventListener("click",()=>toast("Use 'View as' to switch between Admin, Student and Driver dashboards."));
$("periodBtn").addEventListener("click",()=>toast("Showing today's activity."));
$("viewAllBtn").addEventListener("click",()=>toast("You're viewing the available demo records."));
render();
loadBuses();
