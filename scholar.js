"use strict";

// Fictional sample records demonstrate the discovery interface. They are not real awards.
const scholarships = [
  {id:"merit",title:"Academic Excellence Award",category:"Merit-based",icon:"✳",description:"A sample award concept recognizing strong academic achievement and a commitment to learning.",country:"Ethiopia",degree:"Undergraduate",field:"All fields",funding:"Full funding",eligibility:["For demonstration only; no real eligibility criteria are provided.","Confirm award terms directly with a participating institution."]},
  {id:"need",title:"Student Opportunity Grant",category:"Need-based",icon:"↗",description:"A sample grant concept designed to make further study more accessible to students.",country:"Ethiopia",degree:"Undergraduate",field:"All fields",funding:"Partial funding",eligibility:["For demonstration only; no real eligibility criteria are provided.","Financial documentation requirements would depend on the institution."]},
  {id:"global",title:"Global Learner Fellowship",category:"International",icon:"◎",description:"A sample opportunity concept for students exploring education across borders.",country:"International",degree:"Graduate",field:"All fields",funding:"Full funding",eligibility:["For demonstration only; no real eligibility criteria are provided.","Check study permits and institution-specific rules with official sources."]},
  {id:"tech",title:"Future Innovators Scholarship",category:"Field of study",icon:"⌘",description:"A sample scholarship concept for learners interested in solving real-world challenges with technology.",country:"Ethiopia",degree:"Undergraduate",field:"Technology",funding:"Partial funding",eligibility:["For demonstration only; no real eligibility criteria are provided.","A portfolio or project history may be requested by a real program."]},
  {id:"research",title:"Emerging Research Award",category:"Research",icon:"⌁",description:"A sample award concept supporting graduate students as they develop research ideas.",country:"International",degree:"Graduate",field:"Science & research",funding:"Tuition support",eligibility:["For demonstration only; no real eligibility criteria are provided.","Research proposal requirements vary by institution."]},
  {id:"leadership",title:"Community Leadership Bursary",category:"Leadership",icon:"♡",description:"A sample bursary concept for students building positive change in their communities.",country:"Ethiopia",degree:"Any level",field:"Social sciences",funding:"Stipend",eligibility:["For demonstration only; no real eligibility criteria are provided.","Community involvement criteria would be set by the awarding organization."]}
];

const grid = document.querySelector("#scholarship-grid");
const searchInput = document.querySelector("#search-input");
const filters = {country:document.querySelector("#country-filter"), degree:document.querySelector("#degree-filter"), field:document.querySelector("#field-filter"), funding:document.querySelector("#funding-filter")};
const summary = document.querySelector("#results-summary");
const emptyState = document.querySelector("#empty-state");
const savedCount = document.querySelector("#saved-count");
const savedTabCount = document.querySelector("#saved-tab-count");
const nav = document.querySelector("#primary-nav");
let activeView = "all";
let savedIds = readSaved();

function readSaved(){
  try { const value=JSON.parse(localStorage.getItem("scholarpath-saved")||"[]"); return Array.isArray(value)?[...new Set(value.filter(id=>scholarships.some(item=>item.id===id)))]:[]; }
  catch { return []; }
}
function persistSaved(){
  try { localStorage.setItem("scholarpath-saved",JSON.stringify(savedIds)); }
  catch { announce("Your browser could not save favorites. Check your storage settings."); }
}
function announce(message){
  let live=document.querySelector("#app-announcer");
  if(!live){live=document.createElement("div");live.id="app-announcer";live.className="sr-only";live.setAttribute("aria-live","polite");document.body.append(live);}
  live.textContent=message;
}
function optionsFor(key){return [...new Set(scholarships.map(item=>item[key]))].sort((a,b)=>a.localeCompare(b));}
function fillFilters(){
  Object.entries(filters).forEach(([key,select])=>optionsFor(key).forEach(value=>{const option=document.createElement("option");option.value=value;option.textContent=value;select.append(option);}));
}
function updateCounts(){savedCount.textContent=String(savedIds.length);savedTabCount.textContent=String(savedIds.length);}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function cardMarkup(item,index){
  const isSaved=savedIds.includes(item.id);
  const detailsId=`details-${item.id}`;
  return `<article class="scholarship-card" style="animation-delay:${Math.min(index*45,180)}ms">
    <div class="card-top"><span class="card-icon" aria-hidden="true">${escapeHTML(item.icon)}</span><span class="card-category">${escapeHTML(item.category)}</span><button class="bookmark-button" type="button" data-save="${escapeHTML(item.id)}" aria-label="${isSaved?"Remove":"Save"} ${escapeHTML(item.title)}" aria-pressed="${isSaved}" title="${isSaved?"Remove from saved scholarships":"Save this scholarship"}">${isSaved?"♥":"♡"}</button></div>
    <h3 class="card-title">${escapeHTML(item.title)}</h3><p class="card-description">${escapeHTML(item.description)}</p>
    <div class="card-tags"><span class="tag">${escapeHTML(item.country)}</span><span class="tag">${escapeHTML(item.degree)}</span><span class="tag">${escapeHTML(item.field)}</span></div>
    <div class="card-bottom"><span class="funding-label">${escapeHTML(item.funding)}</span><button class="card-details" type="button" data-details="${escapeHTML(item.id)}" aria-expanded="false" aria-controls="${detailsId}">View details <span aria-hidden="true">↗</span></button></div>
    <div id="${detailsId}" class="card-expanded" hidden><h4>Eligibility & next steps</h4><ul>${item.eligibility.map(point=>`<li>${escapeHTML(point)}</li>`).join("")}</ul><p>No deadline or application URL is listed for this sample.</p></div>
  </article>`;
}
function render(){
  const query=searchInput.value.trim().toLowerCase();
  const results=scholarships.filter(item=>{
    const matchesQuery=!query||[item.title,item.category,item.description,item.country,item.degree,item.field,item.funding].join(" ").toLowerCase().includes(query);
    const matchesFilters=Object.entries(filters).every(([key,select])=>!select.value||item[key]===select.value);
    const matchesView=activeView!=="saved"||savedIds.includes(item.id);
    return matchesQuery&&matchesFilters&&matchesView;
  });
  grid.innerHTML=results.map(cardMarkup).join("");
  summary.textContent=`${results.length} ${results.length===1?"opportunity":"opportunities"} ${activeView==="saved"?"saved":"to explore"}`;
  emptyState.hidden=results.length!==0;
  document.querySelector("#empty-title").textContent=activeView==="saved"&&savedIds.length===0?"No saved scholarships yet":"No matches yet";
  document.querySelector("#empty-copy").textContent=activeView==="saved"&&savedIds.length===0?"Save an opportunity with the heart button and it will appear here.":"Try adjusting your search or clearing one of the filters.";
  updateCounts();
}
function setView(view){
  activeView=view;
  document.querySelectorAll(".view-tab").forEach(button=>{const active=button.dataset.view===view;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));});
  render();
}
function clearFilters(){searchInput.value="";Object.values(filters).forEach(select=>select.value="");render();searchInput.focus();}
function closeNavigation(){nav.classList.remove("open");const button=document.querySelector(".menu-toggle");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Open navigation");button.focus();}

fillFilters();
render();
searchInput.addEventListener("input",render);
Object.values(filters).forEach(select=>select.addEventListener("change",render));
document.querySelector("#clear-filters").addEventListener("click",clearFilters);
document.querySelector("#empty-clear").addEventListener("click",clearFilters);
document.querySelectorAll(".view-tab").forEach(button=>button.addEventListener("click",()=>setView(button.dataset.view)));
grid.addEventListener("click",event=>{
  const saveButton=event.target.closest("[data-save]");
  if(saveButton){
    const id=saveButton.dataset.save;
    if(savedIds.includes(id)){savedIds=savedIds.filter(savedId=>savedId!==id);announce("Scholarship removed from saved list.");}
    else{savedIds.push(id);announce("Scholarship saved.");}
    persistSaved();render();return;
  }
  const detailsButton=event.target.closest("[data-details]");
  if(detailsButton){const panel=document.querySelector(`#details-${CSS.escape(detailsButton.dataset.details)}`);const expanded=detailsButton.getAttribute("aria-expanded")==="true";detailsButton.setAttribute("aria-expanded",String(!expanded));detailsButton.innerHTML=expanded?'View details <span aria-hidden="true">↗</span>':'Hide details <span aria-hidden="true">↑</span>';panel.hidden=expanded;}
});
document.querySelector(".menu-toggle").addEventListener("click",event=>{
  const button=event.currentTarget;const open=button.getAttribute("aria-expanded")==="true";
  button.setAttribute("aria-expanded",String(!open));button.setAttribute("aria-label",open?"Open navigation":"Close navigation");nav.classList.toggle("open",!open);
});
nav.addEventListener("click",event=>{const viewLink=event.target.closest("a[data-view]");if(viewLink)setView(viewLink.dataset.view);if(event.target.closest("a"))closeNavigation();});
document.addEventListener("keydown",event=>{
  if(event.key==="/"&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){event.preventDefault();searchInput.focus();}
  if(event.key==="Escape"&&nav.classList.contains("open")){closeNavigation();}
});
