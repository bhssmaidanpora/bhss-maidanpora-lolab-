const defaultNotices = [
  {date:"School Update",title:"Welcome to the official school website",body:"This space will carry important school announcements, academic updates and event information."},
  {date:"Admissions",title:"Admission information",body:"For admission-related information, please contact the school office or write to the official school email."},
  {date:"Activities",title:"School activities and achievements",body:"Updates about competitions, sports, cultural programmes and student achievements will appear here."}
];
function getNotices(){try{return JSON.parse(localStorage.getItem("bhss_notices"))||defaultNotices}catch(e){return defaultNotices}}
function renderNotices(targetId="notice-list"){const target=document.getElementById(targetId);if(!target)return;const notices=getNotices();target.innerHTML=notices.map(n=>`<article class="notice-card"><time>${escapeHtml(n.date)}</time><h3>${escapeHtml(n.title)}</h3><p>${escapeHtml(n.body)}</p></article>`).join("")}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.addEventListener("DOMContentLoaded",()=>{const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();renderNotices();renderNotices("all-notices")});
