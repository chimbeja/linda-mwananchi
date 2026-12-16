const branches=[
{n:"Ganze",w:["Ganze","Bamba","Jaribuni","Sokoke"],p:["Improve rural access roads","Build a water pan in each ward","Open a youth skills centre"],done:[60,35,20]},
{n:"Kaloleni",w:["Mariakani","Kayafungo","Kaloleni","Mwanamwinga"],p:["Upgrade the sub-county hospital","Bursary fund for students","Support cashew farmers’ cooperative"],done:[75,50,40]},
{n:"Kilifi North",w:["Tezo","Sokoni","Kibarani","Dabaso","Matsangoni","Watamu","Mnarani"],p:["Expand market facilities","Street lighting in town centres","Youth enterprise fund"],done:[90,65,30]},
{n:"Kilifi South",w:["Junju","Mwarakaya","Shimo La Tewa","Chasimba","Mtepeni"],p:["Clean water points in every village","Modernise the fish landing site","Public complaints desk"],done:[45,80,100]},
{n:"Magarini",w:["Marafa","Magarini","Gongoni","Adu","Garashi","Sabaki"],p:["Irrigation support for farmers","Build two new dispensaries","School feeding programme"],done:[30,55,70]},
{n:"Malindi",w:["Jilore","Kakuyuni","Ganda","Malindi Town","Shella"],p:["Tourism training for youth","Improve drainage in town","Women’s business fund"],done:[85,40,60]},
{n:"Rabai",w:["Mwawesa","Ruruma","Kambe/Ribe","Rabai/Kisurutini"],p:["Rehabilitate feeder roads","Agricultural extension services","Quarterly town halls"],done:[100,45,75]}];
const aspirants=[
{name:"Evans Chome",office:"MCA Aspirant",b:"Kilifi South",ward:"Shimo La Tewa",official:false,image:"assets/evans-chome.png",bio:"Aspiring Member of County Assembly for Shimo La Tewa Ward, committed to servant leadership, accountability and sustainable community development.",background:"Evans Chome holds an Undergraduate Degree in Management and Leadership from the Management University of Africa (MUA) and a Diploma in Nautical Science from Bandari Maritime College. He attended K.P. Senior High School and Mtomondoni Primary School. He is married with two children, a son and a daughter, and comes from a family that embraces religious diversity, with his wife being Muslim and himself Catholic.",contribution:"Evans has supported women’s groups through project development and resource mobilisation, community proposals that attracted approximately KES 3.6 million, and a boda boda spare-parts project that attracted approximately KES 1 million. He promotes mangrove conservation, GBV, drug and substance abuse awareness, waste-based youth value addition, and the Mtwapa Talents Hub."}];
const $=s=>document.querySelector(s);
const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const menuToggle=$(".menu-toggle");
const primaryNavigation=$("#primary-navigation");
menuToggle.addEventListener("click",()=>{
const expanded=menuToggle.getAttribute("aria-expanded")==="true";
menuToggle.setAttribute("aria-expanded",String(!expanded));
menuToggle.setAttribute("aria-label",expanded?"Open navigation menu":"Close navigation menu");
});
primaryNavigation.addEventListener("click",event=>{
if(event.target.closest("a")){
menuToggle.setAttribute("aria-expanded","false");
menuToggle.setAttribute("aria-label","Open navigation menu");
}
});
document.addEventListener("keydown",event=>{
if(event.key==="Escape"&&menuToggle.getAttribute("aria-expanded")==="true"){
menuToggle.setAttribute("aria-expanded","false");
menuToggle.setAttribute("aria-label","Open navigation menu");
menuToggle.focus();
}
});
const carousel=$(".hero-carousel");
const carouselSlides=[...carousel.querySelectorAll(".carousel-slide")];
const carouselDots=[...carousel.querySelectorAll("[data-carousel-slide]")];
let activeSlide=0;
function showCarouselSlide(index){
activeSlide=(index+carouselSlides.length)%carouselSlides.length;
carouselSlides.forEach((slide,slideIndex)=>{
const active=slideIndex===activeSlide;
slide.classList.toggle("is-active",active);
slide.setAttribute("aria-hidden",String(!active));
});
carouselDots.forEach((dot,dotIndex)=>{
const active=dotIndex===activeSlide;
dot.classList.toggle("is-active",active);
if(active)dot.setAttribute("aria-current","true");
else dot.removeAttribute("aria-current");
});
}
carousel.addEventListener("click",event=>{
const step=event.target.closest("[data-carousel-step]");
const selected=event.target.closest("[data-carousel-slide]");
if(step)showCarouselSlide(activeSlide+Number(step.dataset.carouselStep));
if(selected)showCarouselSlide(Number(selected.dataset.carouselSlide));
});
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
let carouselTimer;
const pauseCarousel=()=>window.clearInterval(carouselTimer);
const resumeCarousel=()=>{
pauseCarousel();
if(!document.hidden)carouselTimer=window.setInterval(()=>showCarouselSlide(activeSlide+1),6500);
};
carousel.addEventListener("mouseenter",pauseCarousel);
carousel.addEventListener("mouseleave",resumeCarousel);
carousel.addEventListener("focusin",pauseCarousel);
carousel.addEventListener("focusout",event=>{
if(!carousel.contains(event.relatedTarget))resumeCarousel();
});
document.addEventListener("visibilitychange",resumeCarousel);
resumeCarousel();
}
const total=branches.reduce((s,b)=>s+b.p.length,0);
const all=branches.flatMap(b=>b.done);
const partyOfficials=aspirants.filter(a=>a.official!==false);
$("#stats").innerHTML=[[partyOfficials.length,"Aspirants"],[branches.length,"Constituencies"],[branches.reduce((s,b)=>s+b.w.length,0),"Wards"],[total,"Pledges"],[avg(all)+"%","Overall progress"]].map(x=>`<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
const offices=[...new Set(partyOfficials.map(a=>a.office))];
$("#fb").innerHTML='<option value="">All constituencies</option>'+branches.map(b=>`<option>${esc(b.n)}</option>`).join("");
$("#fo").innerHTML='<option value="">All offices</option>'+offices.map(o=>`<option>${esc(o)}</option>`).join("");
function render(){
const q=$("#q").value.toLowerCase(),fb=$("#fb").value,fo=$("#fo").value;
const r=partyOfficials.filter(a=>(!q||a.name.toLowerCase().includes(q))&&(!fb||a.b===fb)&&(!fo||a.office===fo));
$("#list").innerHTML=r.length?r.map(a=>`<div class="card">${a.image?`<img class="aspirant-photo" src="${esc(a.image)}" alt="${esc(a.name)}">`:`<div class="av">${esc(a.name.split(" ").map(w=>w[0]).join("").slice(0,2))}</div>`}<h3>${esc(a.name)}</h3><div class="meta"><span class="tag">${esc(a.b)}</span><span class="tag o">${esc(a.office)}</span></div><p style="margin:0;color:var(--muted)">${esc(a.bio)}</p></div>`).join(""):'<div class="empty">No aspirants match your search.</div>';
}
["#q","#fb","#fo"].forEach(s=>$(s).addEventListener("input",render));render();
const areaFilter=$("#area-filter");
areaFilter.innerHTML='<option value="">All constituencies</option>'+branches.map(b=>`<option>${esc(b.n)}</option>`).join("");
function renderProfiles(){
const area=areaFilter.value;
const r=aspirants.filter(a=>!area||a.b===area);
$("#aspirant-profiles-list").innerHTML=r.length?r.map(a=>`
<article class="profile-card">
${a.image?`<img class="profile-photo" src="${esc(a.image)}" alt="${esc(a.name)}">`:`<div class="av">${esc(a.name.split(" ").map(w=>w[0]).join("").slice(0,2))}</div>`}
<h3>${esc(a.name)}</h3>
<div class="meta"><span class="tag">${esc(a.b)}</span><span class="tag o">${esc(a.office)}</span></div>
${a.ward?`<div class="meta"><span class="tag">Ward: ${esc(a.ward)}</span></div>`:""}
<div class="profile-detail"><b>Background</b><p>${esc(a.background)}</p></div>
<div class="profile-detail"><b>Contribution to society</b><p>${esc(a.contribution)}</p></div>
</article>`).join(""):'<div class="empty">No aspirants found for this area.</div>';
}
areaFilter.addEventListener("input",renderProfiles);renderProfiles();
const events=[
{title:"Linda Mwananchi Community Rally",subcounty:"Ganze",date:"2027-01-16",time:"10:00 AM",venue:"Ganze Town Grounds",map:"Ganze Town Grounds, Kilifi County"},
{title:"People’s Participation Forum",subcounty:"Kaloleni",date:"2027-01-23",time:"11:00 AM",venue:"Kaloleni Town Hall",map:"Kaloleni Town Hall, Kilifi County"},
{title:"Kilifi North Youth Engagement",subcounty:"Kilifi North",date:"2027-02-06",time:"9:30 AM",venue:"Mnarani Social Hall",map:"Mnarani, Kilifi County"},
{title:"Kilifi South Community Baraza",subcounty:"Kilifi South",date:"2027-02-13",time:"10:00 AM",venue:"Shimo La Tewa Stadium",map:"Shimo La Tewa, Kilifi County"},
{title:"Magarini Public Participation Meeting",subcounty:"Magarini",date:"2027-02-20",time:"10:30 AM",venue:"Marafa Social Centre",map:"Marafa, Kilifi County"},
{title:"Malindi Town Rally",subcounty:"Malindi",date:"2027-03-06",time:"11:00 AM",venue:"Malindi Stadium",map:"Malindi Stadium, Kilifi County"},
{title:"Rabai Community Forum",subcounty:"Rabai",date:"2027-03-13",time:"10:00 AM",venue:"Rabai Sub-County Grounds",map:"Rabai, Kilifi County"}];
const eventFilter=$("#event-area-filter");
eventFilter.innerHTML='<option value="">All sub-counties</option>'+branches.map(b=>`<option>${esc(b.n)}</option>`).join("");
function renderEvents(){
const subcounty=eventFilter.value;
const r=events.filter(e=>!subcounty||e.subcounty===subcounty);
$("#event-list").innerHTML=r.length?r.map(e=>{
const date=new Date(e.date+"T12:00:00").toLocaleDateString("en-KE",{weekday:"short",day:"numeric",month:"long",year:"numeric"});
const reminder=`Linda Mwananchi reminder: ${e.title} on ${date} at ${e.time}, ${e.venue}, ${e.subcounty}.`;
const whatsapp=`https://wa.me/?text=${encodeURIComponent(reminder)}`;
const map=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.map)}`;
return `<article class="event-card">
<div class="event-date"><time datetime="${esc(e.date)}">${esc(date)}</time><span>${esc(e.time)}</span></div>
<h3>${esc(e.title)}</h3>
<div class="event-meta"><b>${esc(e.subcounty)} Sub-County</b><span>${esc(e.venue)}</span></div>
<div class="event-actions">
<a class="event-button" href="${map}" target="_blank" rel="noopener noreferrer">View map</a>
<a class="event-button whatsapp" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Remind me on WhatsApp</a>
</div>
</article>`}).join(""):'<div class="empty">No events are scheduled for this sub-county.</div>';
}
eventFilter.addEventListener("input",renderEvents);renderEvents();

const galleryList=$("#gallery-list");
const galleryLightbox=$("#gallery-lightbox");
const galleryLightboxImage=$("#gallery-lightbox-image");
const localGalleryPhotos=[
{name:"Community meeting with Linda Mwananchi leadership",url:"assets/photos/935782740_2221940038360214_6425446067969378361_n.jpg"},
{name:"Linda Mwananchi Movement gathering",url:"assets/photos/939358738_2285071022392515_8451872664505009538_n.jpg"},
{name:"Kilifi County community gathering",url:"assets/photos/939673376_2945051475877976_8914680340834130817_n.jpg"},
{name:"Linda Mwananchi community forum",url:"assets/photos/939674267_2944708642578926_4114878554114806380_n.jpg"}
];
async function renderGallery(){
let uploadedPhotos=[];
try{
const response=await fetch("/api/gallery/photos");
if(!response.ok) throw new Error("Gallery unavailable");
uploadedPhotos=await response.json();
if(!Array.isArray(uploadedPhotos)) throw new Error("Invalid gallery response");
}catch(error){
console.warn("Could not load uploaded gallery photos.",error);
}
const photos=[...localGalleryPhotos,...uploadedPhotos];
if(!photos.length){
galleryList.innerHTML='<div class="gallery-empty">No photos are available yet.</div>';
return;
}
galleryList.innerHTML=photos.map(photo=>{
return `<article class="gallery-card">
<button class="gallery-photo-button" type="button" data-gallery-view="${esc(photo.url)}" aria-label="View ${esc(photo.name)}">
<img class="gallery-photo" src="${esc(photo.url)}" alt="${esc(photo.name)}">
</button>
<div class="gallery-caption">
<span class="gallery-name" title="${esc(photo.name)}">${esc(photo.name)}</span>
</div>
</article>`;
}).join("");
}
galleryList.addEventListener("click",event=>{
const viewButton=event.target.closest("[data-gallery-view]");
if(viewButton){
galleryLightboxImage.src=viewButton.dataset.galleryView;
galleryLightboxImage.alt=viewButton.getAttribute("aria-label").replace(/^View /,"");
if(typeof galleryLightbox.showModal==="function") galleryLightbox.showModal();
else galleryLightbox.setAttribute("open","");
}
});

$("#gallery-lightbox-close").addEventListener("click",()=>galleryLightbox.close());
galleryLightbox.addEventListener("click",event=>{
if(event.target===galleryLightbox) galleryLightbox.close();
});
renderGallery();