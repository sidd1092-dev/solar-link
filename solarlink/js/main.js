const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const data={
why:[['One source','Plan your BOS list with a single supplier.'],['Fit for your design','Selection starts from your ratings and site.'],['A direct contact','Speak with our business development manager.']],
services:[['BOS material supply','Individual items or a complete project list.'],['BOQ review','Send your list and we help spot gaps.'],['Selection support','Guidance on sizes, ratings and compatibility.']],
products:[
['Solar Structures','Your requested brands: JSW, Tata and Apollo, with GI or hot-dip galvanized options. The price list includes 21-foot profiles such as 80x40x2 mm plain and 41x41x2 mm slotted, plus 150x150 mm base plates.','structure'],
['Rafters and Purlins','Same brands and finishes as the structures. Related listed hardware includes a 40x40 mm purlin grip clamp and 300 mm mini rails: 41x30, 45/28x60 and 49/28x100 mm profiles.','rails'],
['ACDB and DCDB - Single Phase','Havells and HPCL, as requested. Listed ACDB options include 32A, 1-7 kW enclosures (130x180 mm ECO or wall-mount 130x180, 140x190 and 150x190 mm), six-way red/white or grey boxes, and 63A for 7-13.8 kW.','acdb-single'],
['ACDB and DCDB - Three Phase','Havells and Lumenx, as requested. Listed ACDB ratings include 32A (7-14 kW), 63A (12-27 kW), 100A (25-41 kW) and 125A (40-55 kW); higher-capacity MCCB metal-box panels are also listed.','acdb-three'],
['Fasteners','SS M8 Allen bolts in 20, 25 and 40 mm lengths; GI M8 standard/small spring nuts; and M8 U-bolts or J-bolts. SS and hot-dip nut-bolt options are available as requested.','fastener'],
['Cable Trays','PVC cable trays in 1 m lengths: 30x25, 45x25, 45x45, 45x60 and 60x60 mm.','tray'],
['Cable Ties','Nylon ties in white and black, 150x3 through 500x5 mm (packs of 100); SS304 uncoated ties are listed in 300, 400 and 450 mm lengths.','tie'],
['End Clamps','GI end Z clamps in 50, 60 and 75 mm widths, with 30 or 35 mm profiles. Sets with Allen bolt and spring nut are listed; 75 mm double-hole variants are available.','end-clamp'],
['Mid Clamps','GI middle U clamps in 50, 60 and 75 mm widths, with 30 or 35 mm profiles. Sets with Allen bolt and spring nut are listed; 75 mm double-hole variants are available.','mid-clamp'],
['Wires','Havells, Polycab and KEI, as requested. Listed cable sizes include 2.5-25 sq mm DC XLPE double-PVC wire and AC copper wire in single-core, twin-flat and 2-/4-core options, with sizes up to 50 sq mm.','wire'],
['Array Junction Boxes (AJBs)','Listed string configurations include 2-in/1-out through 8-in/1-out, in 600V and 1000V options; fuse, SPD and MCB configurations are available, with 50A/63A options listed for selected models.','junction-box'],
['MC4 Connectors and Tools','MC4 connectors include 1000V/1500V, 30A variants; T2-T6 multi-input connectors rated up to 50A; 10 mm, 70A connectors; and 20A/30A inline-fuse connectors. Crimping tools cover 2.5-6 sq mm cable.','mc4'],
['Earthing and Lightning Protection','Copper-bonded lightning arrestors: 14 mm, 0.5/1/2 m, with ABS bases. Earthing rods: 14/16 mm, 1-3 m, with 1-, 2- or 4-hole options; pit covers and 25x3 mm strip insulators are also listed.','earthing'],
['Electrical Protection Devices','AC SPDs: 320V, single-phase 2P and three-phase 4P. DC SPDs: 600V, 1000V and 1200V, 2P/3P. The list also includes 20A/30A fuses, DC MCBs up to 1000V, AC MCBs and MCCBs up to 600A.','protection'],
['Electrical BOS Accessories','Copper-tin-coated pin/ring lugs in 4-16 sq mm; ABS/polycarbonate and metal enclosures; 6-25 sq mm terminal connectors; PG-9/11/13.5/25 glands; 4/6/10 sq mm single/twin ferrules; DIN rails and RYB indicators.','bos-accessory'],
['Cleaning and Solar Equipment','Solar cleaning poles/kits in 3, 4, 6 and 8.2 m lengths, with mop/wiper and motorised options. The list also includes 5-30W all-in-one street lights, 30/50/100W flood lights and 4G solar CCTV with single or dual cameras.','cleaning']],
capabilities:[['Residential rooftop','Compact material lists for homes.','residential','Photo by E090 · CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Solar_panels_on_house_roof.jpg'],['Commercial and industrial','BOS supply for larger roofs.','commercial'],['Ground-mounted','Structures, cabling and protection for open sites.','ground']]};
$$('[data-list]').forEach(el=>el.innerHTML=data[el.dataset.list].map(([t,d,img,credit,creditUrl])=>`<article class="card">${img?el.dataset.list==='products'?`<div class="art product-art"><svg viewBox="0 0 96 96" aria-hidden="true" focusable="false"><use href="assets/product-icons.svg#${img}"></use></svg></div>`:`<div class="art"><img src="assets/${img}.jpg" alt="${t}" loading="lazy" onerror="this.remove()"></div>`:''}<div><h3>${t}</h3><p>${d}</p>${credit?`<small><a href="${creditUrl}" target="_blank" rel="noopener">${credit}</a></small>`:''}</div></article>`).join(''));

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
