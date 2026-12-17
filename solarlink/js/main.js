const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const data={
why:[['High Quality','Quality products for your solar project.'],['Competitive Prices','Competitive pricing for solar BOS materials.'],['On-Time Delivery','Delivery coordinated to support your project schedule.'],['Expert Support','Get support from our team for your solar requirements.']],
services:[['Panel Cleaning','Panel cleaning as part of routine solar system maintenance.'],['Inverter Check','Check inverter operation and visible status indicators.'],['Wiring Check','Inspect wiring and connections for visible wear or issues.'],['Earthing Check','Check the condition of earthing components and connections.'],['Lightning Arrester (LA) Check','Check the lightning arrester and its visible connections.']],
products:[
['Solar Structures','Solar mounting structures and related components.','product-structure'],
['Purlins and Rafters','Structural components for solar mounting systems.','product-purlins'],
['DC and AC Cables','Cables for DC and AC connections in solar systems.','product-cables'],
['Earthing Material','Materials for solar system earthing.','product-earthing'],
['Lightning Arrester (LA)','Lightning protection equipment for solar installations.','product-lightning-arrester'],
['Chemical Earthing Bag','Chemical earthing material for earthing installations.','product-chemical-earthing'],
['Cable Trays','Cable trays to route and support solar system wiring.','product-cable-trays'],
['MC4 Connectors','Connectors for solar panel cable connections.','product-mc4'],
['ACDB and DCDB','AC and DC distribution boxes for solar systems.','product-acdb-dcdb'],
['Nuts, Bolts and Fasteners','Fasteners for solar mounting and installation.','product-fasteners']]};
$$('[data-list]').forEach(el=>el.innerHTML=data[el.dataset.list].map(([t,d,img,credit,creditUrl])=>`<article class="card">${img?el.dataset.list==='products'?`<div class="art product-art"><img src="assets/${img}.png" alt="${t}" loading="lazy"></div>`:`<div class="art"><img src="assets/${img}.jpg" alt="${t}" loading="lazy" onerror="this.remove()"></div>`:''}<div><h3>${t}</h3><p>${d}</p>${credit?`<small><a href="${creditUrl}" target="_blank" rel="noopener">${credit}</a></small>`:''}</div></article>`).join(''));

const nav=$('#nav'),links=$('#links'),menu=$('#menu'),sky=$('#sky');
const toggle=o=>{links.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!links.classList.contains('open'));
links.onclick=e=>{if(e.target.closest('a'))toggle(false)};
let tick;addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;nav.classList.toggle('solid',scrollY>40);if(!calm&&scrollY<innerHeight)sky.style.transform=`translateY(${scrollY*.15}px)`})},{passive:true});

const video=()=>$('.hero').classList.add('has-video');
sky.addEventListener('playing',video);
sky.addEventListener('error',()=>$('.hero').classList.remove('has-video'));
if(calm)sky.pause(),sky.removeAttribute('autoplay');

const count=el=>{if(calm)return;const end=+el.dataset.count,t0=performance.now();const step=t=>{const p=Math.max(0,Math.min((t-t0)/1200,1));el.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(e.target)}),{threshold:.08});
$$('.reveal').forEach(s=>io.observe(s));

if(matchMedia('(hover:hover)').matches&&!calm){
$$('.card').forEach(k=>{k.onmousemove=e=>{const r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;k.style.setProperty('--mx',x*100+'%');k.style.setProperty('--my',y*100+'%');k.style.transform=`perspective(800px) rotateX(${(.5-y)*6}deg) rotateY(${(x-.5)*6}deg) translateY(-6px)`};k.onmouseleave=()=>k.style.transform=''})}

$('#form').onsubmit=e=>{e.preventDefault();const f=e.target;let first;
f.querySelectorAll('input,textarea').forEach(i=>{i.value=i.value.trim();const ok=i.checkValidity()&&i.value.length>=(i.minLength>0?i.minLength:1);i.classList.toggle('bad',!ok);i.setAttribute('aria-invalid',!ok);if(!ok)first??=i});
if(first){$('#status').textContent='Enter your name, a 10-digit Indian mobile number and at least 10 characters about your requirement.';return first.focus()}
const v=Object.fromEntries(new FormData(f));
$('#status').textContent='Opening WhatsApp. Press send there to complete your enquiry.';
open('https://wa.me/919773776706?text='+encodeURIComponent(`Enquiry for Solarlink Energy\nName: ${v.name}\nPhone: ${v.phone}\nRequirement: ${v.message}`),'_blank','noopener')};
