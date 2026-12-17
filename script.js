const guides = {
 snow: ["Heavy snowfall", ["Stay indoors when travel is unsafe and monitor official weather updates.", "If travel is essential, check road conditions first and tell someone your route.", "Keep warm clothing, water, food and a charged phone accessible.", "Avoid approaching fallen power lines or blocked roads."]],
 cold: ["Extreme cold", ["Wear several warm layers and keep your head, hands and feet covered.", "Use only approved heating equipment and follow its safety instructions.", "Check on children, older adults and people who may need extra support.", "Seek medical help if someone becomes confused, unusually drowsy or seriously unwell."]],
 ice: ["Icy roads and footpaths", ["Avoid unnecessary travel when surfaces are icy.", "If walking is necessary, use suitable footwear and move slowly with care.", "Drivers should follow local advisories and allow extra stopping distance.", "Report dangerous public conditions to the relevant local authority."]],
 power: ["Power outage", ["Use torches or battery-powered lights where possible.", "Keep phones charged and conserve battery for essential communication.", "Never use outdoor cooking or fuel-burning equipment indoors.", "Stay clear of damaged electrical wires and contact the utility provider or emergency services if there is immediate danger."]]
};
document.querySelectorAll("[data-guide]").forEach(button => button.addEventListener("click", () => {
 const [title, steps] = guides[button.dataset.guide];
 document.getElementById("guide-detail").innerHTML = `<b>${title}: safer first steps</b><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol>`;
 document.getElementById("guide-detail").scrollIntoView({behavior:"smooth",block:"nearest"});
}));
const tasks=[...document.querySelectorAll(".task")];
function updateProgress(){const done=tasks.filter(t=>t.checked).length;const pct=Math.round(done/tasks.length*100);document.getElementById("progress-label").textContent=`${pct}% complete`;document.getElementById("progress-bar").style.width=pct+"%";localStorage.setItem("winterSafeTasks",JSON.stringify(tasks.map(t=>t.checked)));}
try{const saved=JSON.parse(localStorage.getItem("winterSafeTasks")||"[]");tasks.forEach((t,i)=>t.checked=!!saved[i]);}catch(e){}
tasks.forEach(t=>t.addEventListener("change",updateProgress));updateProgress();
document.getElementById("report-form").addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const reports=JSON.parse(localStorage.getItem("winterSafeReports")||"[]");reports.push({...data,submittedAt:new Date().toISOString()});localStorage.setItem("winterSafeReports",JSON.stringify(reports));document.getElementById("form-message").textContent="Demo report saved on this device. No emergency service was contacted.";e.target.reset();});
document.querySelector(".menu").addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("open"));
