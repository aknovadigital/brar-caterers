const ideas={Punjabi:'Dal makhani, kadhai paneer and stuffed tandoori paranthas.',Mughlai:'Vegetable biryani, paneer korma and fragrant saffron rice.',Chinese:'Wok-tossed noodles, chilli paneer and vegetable dumplings.',Thai:'Green vegetable curry, jasmine rice and Thai basil stir-fry.',Italian:'Live pasta with tomato, basil or creamy mushroom sauce.'};
const choices=document.querySelector('.choices'),ask=document.querySelector('#ask');
Object.entries(ideas).forEach(([name,desc])=>{
 const button=document.createElement('button');button.textContent=name;choices.append(button);
 button.onclick=()=>{for(const item of choices.children)item.setAttribute('aria-pressed',item===button);
 document.querySelector('#sample').textContent=desc;ask.href='https://wa.me/919815611117?text='+encodeURIComponent('Hello Brar Caterers, I’d like to discuss a '+name+' menu for my event.')};
});choices.firstChild.click();
const box=document.querySelector('dialog'),photos=[...document.querySelectorAll('.strip img')];let current=0;
function show(n){current=(n+photos.length)%photos.length;let p=photos[current],large=box.querySelector('img');large.src=p.src;large.alt=p.alt;box.querySelector('span').textContent=p.alt+' · '+(current+1)+' / '+photos.length}
photos.forEach((p,n)=>p.parentElement.onclick=()=>{show(n);box.showModal()});
const [closeBtn,prev,next]=box.querySelectorAll('button');closeBtn.onclick=()=>box.close();prev.onclick=()=>show(current-1);next.onclick=()=>show(current+1);
box.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
box.onclick=e=>{if(e.target===box)box.close()};
let start;box.ontouchstart=e=>start=e.touches[0].clientX;box.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)show(current-Math.sign(dx))};
document.querySelectorAll('.feature').forEach(s=>s.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(d.open)s.querySelectorAll('details').forEach(o=>{if(o!==d)o.open=false})}));
const heroEl=document.querySelector('.hero');
if(heroEl){let x;heroEl.ontouchstart=e=>x=e.touches[0].clientX;heroEl.ontouchend=e=>{let diff=e.changedTouches[0].clientX-x;if(Math.abs(diff)>50)heroEl.querySelectorAll('button')[diff<0?1:0].click()}}
