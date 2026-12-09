const branches=[
{n:"Ganze",w:["Ganze","Bamba","Jaribuni","Sokoke"],p:["Improve rural access roads","Build a water pan in each ward","Open a youth skills centre"],done:[60,35,20]},
{n:"Kaloleni",w:["Mariakani","Kayafungo","Kaloleni","Mwanamwinga"],p:["Upgrade the sub-county hospital","Bursary fund for students","Support cashew farmers’ cooperative"],done:[75,50,40]},
{n:"Kilifi North",w:["Tezo","Sokoni","Kibarani","Dabaso","Matsangoni","Watamu","Mnarani"],p:["Expand market facilities","Street lighting in town centres","Youth enterprise fund"],done:[90,65,30]},
{n:"Kilifi South",w:["Junju","Mwarakaya","Shimo La Tewa","Chasimba","Mtepeni"],p:["Clean water points in every village","Modernise the fish landing site","Public complaints desk"],done:[45,80,100]},
{n:"Magarini",w:["Marafa","Magarini","Gongoni","Adu","Garashi","Sabaki"],p:["Irrigation support for farmers","Build two new dispensaries","School feeding programme"],done:[30,55,70]},
{n:"Malindi",w:["Jilore","Kakuyuni","Ganda","Malindi Town","Shella"],p:["Tourism training for youth","Improve drainage in town","Women’s business fund"],done:[85,40,60]},
{n:"Rabai",w:["Mwawesa","Ruruma","Kambe/Ribe","Rabai/Kisurutini"],p:["Rehabilitate feeder roads","Agricultural extension services","Quarterly town halls"],done:[100,45,75]}];
const aspirants=[
{name:"Sample Aspirant 1",office:"Chairperson",b:"Ganze",bio:"Short bio goes here."},
{name:"Sample Aspirant 2",office:"Secretary",b:"Kaloleni",bio:"Short bio goes here."},
{name:"Sample Aspirant 3",office:"Treasurer",b:"Kilifi North",bio:"Short bio goes here."},
{name:"Sample Aspirant 4",office:"Youth Leader",b:"Kilifi South",bio:"Short bio goes here."},
{name:"Sample Aspirant 5",office:"Women Leader",b:"Magarini",bio:"Short bio goes here."},
{name:"Sample Aspirant 6",office:"Chairperson",b:"Malindi",bio:"Short bio goes here."},
{name:"Sample Aspirant 7",office:"Secretary",b:"Rabai",bio:"Short bio goes here."},
{name:"Sample Aspirant 8",office:"Treasurer",b:"Malindi",bio:"Short bio goes here."},
{name:"Sample Aspirant 9",office:"Youth Leader",b:"Ganze",bio:"Short bio goes here."},
{name:"Sample Aspirant 10",office:"Women Leader",b:"Kilifi North",bio:"Short bio goes here."}];
const $=s=>document.querySelector(s);
const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const total=branches.reduce((s,b)=>s+b.p.length,0);
const all=branches.flatMap(b=>b.done);
$("#stats").innerHTML=[[aspirants.length,"Aspirants"],[branches.length,"Constituencies"],[branches.reduce((s,b)=>s+b.w.length,0),"Wards"],[total,"Pledges"],[avg(all)+"%","Overall progress"]].map(x=>`<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
const offices=[...new Set(aspirants.map(a=>a.office))];
$("#fb").innerHTML='<option value="">All constituencies</option>'+branches.map(b=>`<option>${esc(b.n)}</option>`).join("");
$("#fo").innerHTML='<option value="">All offices</option>'+offices.map(o=>`<option>${esc(o)}</option>`).join("");
function render(){
const q=$("#q").value.toLowerCase(),fb=$("#fb").value,fo=$("#fo").value;
const r=aspirants.filter(a=>(!q||a.name.toLowerCase().includes(q))&&(!fb||a.b===fb)&&(!fo||a.office===fo));
$("#list").innerHTML=r.length?r.map(a=>`<div class="card"><div class="av">${esc(a.name.split(" ").map(w=>w[0]).join("").slice(0,2))}</div><h3>${esc(a.name)}</h3><div class="meta"><span class="tag">${esc(a.b)}</span><span class="tag o">${esc(a.office)}</span></div><p style="margin:0;color:var(--muted)">${esc(a.bio)}</p></div>`).join(""):'<div class="empty">No aspirants match your search.</div>';
}
["#q","#fb","#fo"].forEach(s=>$(s).addEventListener("input",render));render();
$("#mans").innerHTML=branches.map(b=>`<details><summary>${esc(b.n)} <span class="tag o" style="font-weight:500">${b.w.length} wards</span></summary><div class="wards"><small>Wards</small>${b.w.map(x=>`<span class="wd">${esc(x)}</span>`).join("")}</div><ul>${b.p.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`).join("");
$("#prog").innerHTML=branches.map(b=>{const v=avg(b.done);return `<div class="pl"><div class="row"><b>${esc(b.n)}</b><span>${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div><div class="wards">${b.w.map(x=>`<span class="wd">${esc(x)}</span>`).join("")}</div><div class="meta">${b.done.filter(d=>d===100).length} of ${b.p.length} pledges fully delivered</div></div>`}).join("");
const results={
"Ganze":{"Chairperson":[["Sample Aspirant 1",4210],["Sample Aspirant 2",3105],["Sample Aspirant 3",1890]]},
"Kaloleni":{"Chairperson":[["Sample Aspirant 4",5320],["Sample Aspirant 5",4875],["Sample Aspirant 6",960]]},
"Kilifi North":{"Chairperson":[["Sample Aspirant 7",7120],["Sample Aspirant 8",6840],["Sample Aspirant 9",2210]],"Secretary":[["Sample Aspirant 10",6500],["Sample Aspirant 11",6120]]},
"Kilifi South":{"Chairperson":[["Sample Aspirant 12",5980],["Sample Aspirant 13",5410],["Sample Aspirant 14",1275]]},
"Magarini":{"Chairperson":[["Sample Aspirant 15",4650],["Sample Aspirant 16",4590],["Sample Aspirant 17",1980]]},
"Malindi":{"Chairperson":[["Sample Aspirant 18",8230],["Sample Aspirant 19",7015],["Sample Aspirant 20",3340]]},
"Rabai":{"Chairperson":[["Sample Aspirant 21",3890],["Sample Aspirant 22",3720],["Sample Aspirant 23",1105]]}};
const rc=$("#rc"),ro=$("#ro");
rc.innerHTML=Object.keys(results).map(c=>`<option>${esc(c)}</option>`).join("");
function fillOff(){ro.innerHTML=Object.keys(results[rc.value]).map(o=>`<option>${esc(o)}</option>`).join("");showRes()}
function showRes(){
const rows=[...results[rc.value][ro.value]].sort((a,b)=>b[1]-a[1]);
const tot=rows.reduce((s,r)=>s+r[1],0);
const fmt=n=>n.toLocaleString("en-KE");
let h=`<div class="stats" style="margin:0 0 14px"><div class="stat"><b>${fmt(tot)}</b><span>Total votes cast</span></div><div class="stat"><b>${rows.length}</b><span>Aspirants</span></div><div class="stat"><b>${esc(rows[0][0])}</b><span>Leading</span></div></div>`;
h+=rows.map((r,i)=>{const p=tot?r[1]/tot*100:0;return `<div class="rr${i===0?" lead":""}"><div class="row"><b>${esc(r[0])}${i===0?' <span class="tag">Leading</span>':""}</b><span class="big">${p.toFixed(1)}%</span></div><div class="bar"><i style="width:${p.toFixed(1)}%"></i></div><div class="meta">${fmt(r[1])} votes</div></div>`}).join("");
$("#rres").innerHTML=h}
rc.addEventListener("input",fillOff);ro.addEventListener("input",showRes);fillOff();