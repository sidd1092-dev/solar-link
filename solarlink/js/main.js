const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const data={
why:[['One source','Plan your BOS list with a single supplier.'],['Fit for your design','Selection starts from your ratings and site.'],['A direct contact','Speak with our business development manager.']],
services:[['BOS material supply','Individual items or a complete project list.'],['BOQ review','Send your list and we help spot gaps.'],['Selection support','Guidance on sizes, ratings and compatibility.']],
products:[['Solar DC Cables','Module-to-inverter wiring for outdoor use.','dc-cables'],['AC Cables','Inverter-to-distribution connections.','ac-cables'],['Solar Connectors','Branch and inline connection parts.','connectors'],['MC4 Connectors','Male and female pairs for PV strings.','mc4'],['Protection Equipment','Fuses, SPDs, MCBs and isolators.','protection'],['ACDB and DCDB','Distribution boxes for each side of the inverter.','acdb-dcdb'],['Earthing Solutions','Electrodes, strips and lightning arresters.','earthing'],['Mounting Structures','Rooftop and ground-mount support.','mounting'],['Solar Accessories','Glands, lugs, ties and conduits.','accessories']],
capabilities:[['Residential rooftop','Compact material lists for homes.','residential'],['Commercial and industrial','BOS supply for larger roofs.','commercial'],['Ground-mounted','Structures, cabling and protection for open sites.','ground']]};
$$('[data-list]').forEach(el=>el.innerHTML=data[el.dataset.list].map(([t,d,img])=>`<article class="card">${img?`<div class="art"><img src="assets/${img}.jpg" alt="${t}" loading="lazy" onerror="this.remove()"></div>`:''}<div><h3>${t}</h3><p>${d}</p></div></article>`).join(''));

const nav=$('#nav'),links=$('#links'),menu=$('#menu'),sky=$('#sky');
const toggle=o=>{links.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!links.classList.contains('open'));
links.onclick=e=>{if(e.target.closest('a'))toggle(false)};
let tick;addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;nav.classList.toggle('solid',scrollY>40);if(!calm&&scrollY<innerHeight)sky.style.transform=`translateY(${scrollY*.15}px)`})},{passive:true});

const video=()=>$('.hero').classList.add('has-video');
sky.readyState>=2?video():sky.addEventListener('loadeddata',video);
if(calm)sky.pause(),sky.removeAttribute('autoplay');

const count=el=>{if(calm)return;const end=+el.dataset.count,t0=performance.now();const step=t=>{const p=Math.max(0,Math.min((t-t0)/1200,1));el.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(e.target)}),{threshold:.08});
$$('.reveal').forEach(s=>io.observe(s));

if(matchMedia('(hover:hover)').matches&&!calm){
const c=$('#cursor');addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';c.classList.toggle('big',!!e.target.closest('a,button,.card'))});
$$('.card').forEach(k=>{k.onmousemove=e=>{const r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;k.style.setProperty('--mx',x*100+'%');k.style.setProperty('--my',y*100+'%');k.style.transform=`perspective(800px) rotateX(${(.5-y)*6}deg) rotateY(${(x-.5)*6}deg) translateY(-6px)`};k.onmouseleave=()=>k.style.transform=''})}

$('#form').onsubmit=e=>{e.preventDefault();const f=e.target;let first;
f.querySelectorAll('input,textarea').forEach(i=>{i.value=i.value.trim();const ok=i.checkValidity()&&i.value.length>=(i.minLength>0?i.minLength:1);i.classList.toggle('bad',!ok);i.setAttribute('aria-invalid',!ok);if(!ok)first??=i});
if(first){$('#status').textContent='Enter your name, a 10-digit Indian mobile number and at least 10 characters about your requirement.';return first.focus()}
const v=Object.fromEntries(new FormData(f));
$('#status').textContent='Opening WhatsApp. Press send there to complete your enquiry.';
open('https://wa.me/919773776706?text='+encodeURIComponent(`Enquiry for Solarlink Energy\nName: ${v.name}\nPhone: ${v.phone}\nRequirement: ${v.message}`),'_blank','noopener')};
