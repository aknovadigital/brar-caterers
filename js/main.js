// Brar Caterers preview: scroll film (GSAP + ScrollTrigger + Lenis), menu card, stations, gallery, planner.
// If the animation libraries do not load, or the visitor prefers reduced motion, the page works as a normal page.
{
const cfg = window.BRAR_CONFIG || {};
const WA = cfg.WHATSAPP_NUMBER || '919815611117';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

// ---------- Content ----------
const cuisines = [
  {name: 'Punjabi', img: 'punjabi-food.webp', alt: 'Punjabi Food sign with the Brar Caterers logo', dishes: ['Dal makhani', 'Paneer tikka butter masala', 'Kadhai paneer', 'Stuffed tandoori paranthas']},
  {name: 'Mughlai', img: 'chafing-dishes.webp', alt: 'Brass chafing dishes under heat lamps', dishes: ['Vegetable biryani', 'Paneer korma', 'Fragrant saffron rice']},
  {name: 'Chinese', img: '10.webp', alt: 'Steamed momos with red chutney', dishes: ['Wok-tossed noodles', 'Chilli paneer', 'Vegetable dumplings']},
  {name: 'Thai', img: 'heat-lamps.webp', alt: 'Dishes in wooden serveware under heat lamps', dishes: ['Green vegetable curry', 'Jasmine rice', 'Thai basil stir-fry']},
  {name: 'Italian', img: 'live-pasta.webp', alt: 'Pasta tossed in a pan at a live station', dishes: ['Live pasta', 'Tomato and basil sauce', 'Creamy mushroom sauce']},
  {name: 'Desserts', img: 'gajar-halwa.webp', alt: 'Gajar halwa in a copper dish', dishes: ['Hot gulab jamun', 'Jalebi fresh from the kadai', 'Gajar halwa']}
];
const stations = [
  {name: 'Chaat & hot jalebi', img: '4.webp', alt: 'Chefs at a live cooking counter', text: 'Guests choose their chutneys, then come back for jalebis fresh from the kadai.'},
  {name: 'Pasta & sizzling wok', img: 'live-pasta.webp', alt: 'Pasta tossed in a pan', text: 'Sauces and vegetables picked by each guest, finished in front of them.'},
  {name: 'Momos', img: '10.webp', alt: 'Steamed momos in a bamboo basket', text: 'Steamed dumplings served hot from the basket with a spicy red chutney.'},
  {name: 'Hot snacks', img: 'hot-snacks.webp', alt: 'Fried snacks with chutneys', text: 'Crisp starters kept coming through the evening.'},
  {name: 'Mocktail bar', img: '12.webp', alt: 'Decorated counter with greenery', text: 'Chilled welcome drinks on their own counter, keeping the entrance clear.'},
  {name: 'Dessert counter', img: 'gajar-halwa.webp', alt: 'Gajar halwa in a copper dish', text: 'Halwa, gulab jamun and seasonal sweets, timed around the programme.'}
];
const photos = [
  {f: 'buffet-hall.webp', a: 'Long buffet line in a banquet hall', c: 'tall'},
  {f: 'brass-buffet.webp', a: 'Brass serving pots on a wedding buffet', c: 'wide'},
  {f: 'live-pasta.webp', a: 'Live pasta station'},
  {f: 'punjabi-food.webp', a: 'Punjabi Food counter'},
  {f: 'gajar-halwa.webp', a: 'Gajar halwa'},
  {f: 'jaali-counters.webp', a: 'Lit counters with jaali panels', c: 'tall'},
  {f: 'buffet-line.webp', a: 'Buffet counters with greenery'},
  {f: '10.webp', a: 'Steamed momos'},
  {f: 'heat-lamps.webp', a: 'Dishes under heat lamps'}
];

// ---------- Header ----------
const header = $('.site-header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, {passive: true}); onScroll();

// ---------- Split headline and statement into words ----------
const splitWords = (el, cls) => {
  const walk = node => [...node.childNodes].map(n => {
    if (n.nodeType === 3) return n.textContent.split(/(\s+)/).map(t => t.trim() ? `<span class="${cls}"><span>${esc(t)}</span></span>` : t).join('');
    const tag = n.tagName.toLowerCase();
    return `<${tag}>${walk(n)}</${tag}>`;
  }).join('');
  el.innerHTML = walk(el);
};
splitWords($('.hero h1'), 'w');
splitWords($('.statement'), 'wd');

// ---------- Menu card ----------
const tabs = $('.tabs'), ink = $('.tab-ink'), body = $('#cardBody'), photoBox = $('.menu-photo');
let cuisine = 0, swapTimer;
tabs.insertAdjacentHTML('beforeend', cuisines.map((c, i) => `<button role="tab" aria-selected="${i === 0}" aria-controls="menuCard">${esc(c.name)}</button>`).join(''));
const tabButtons = () => [...tabs.querySelectorAll('button')];
const moveInk = () => {
  const b = tabButtons()[cuisine]; if (!b) return;
  ink.style.width = b.offsetWidth + 'px';
  ink.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop + b.offsetHeight - 2}px)`;
};
const fillCard = c => {
  $('#cardTitle').textContent = c.name;
  $('#cardDishes').innerHTML = c.dishes.map((d, k) => `<li style="--d:${0.12 + k * 0.09}s">${esc(d)}</li>`).join('');
};
const swapPhoto = c => {
  const old = photoBox.querySelector('img');
  const img = new Image();
  img.alt = c.alt; img.className = 'incoming';
  img.onload = () => {
    photoBox.append(img);
    requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('show')));
    setTimeout(() => { old.remove(); img.classList.remove('incoming', 'show'); img.id = 'menuImg'; }, 1300);
  };
  img.src = 'images/' + c.img;
};
const showCuisine = (i, first) => {
  if (i === cuisine && !first) return;
  cuisine = i; const c = cuisines[i];
  tabButtons().forEach((t, j) => t.setAttribute('aria-selected', j === i));
  moveInk();
  if (first || calm) { fillCard(c); return; }
  clearTimeout(swapTimer);
  body.classList.remove('enter'); body.classList.add('leave');
  swapPhoto(c);
  swapTimer = setTimeout(() => {
    fillCard(c);
    body.classList.remove('leave'); void body.offsetWidth; body.classList.add('enter');
  }, 320);
};
addEventListener('resize', moveInk);
document.fonts && document.fonts.ready.then(moveInk);
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showCuisine(tabButtons().indexOf(b)); });
tabs.addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const n = (cuisine + (e.key === 'ArrowRight' ? 1 : -1) + cuisines.length) % cuisines.length;
  showCuisine(n); tabButtons()[n].focus();
});
cuisine = -1; showCuisine(0, true); requestAnimationFrame(moveInk);

// ---------- Live stations with a photo that follows the cursor ----------
const list = $('.station-list'), cursor = $('.cursor-photo'), cursorImg = cursor.querySelector('img');
list.innerHTML = stations.map((s, i) => `<li data-i="${i}"><div class="station-row"><span class="n">${['i', 'ii', 'iii', 'iv', 'v', 'vi'][i]}</span><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p><span class="arr" aria-hidden="true">→</span></div></li>`).join('');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (fine) {
  let tx = 0, ty = 0, x = 0, y = 0, raf;
  const loop = () => { x += (tx - x) * 0.16; y += (ty - y) * 0.16; cursor.style.left = x + 'px'; cursor.style.top = y + 'px'; raf = requestAnimationFrame(loop); };
  list.addEventListener('mouseover', e => {
    const li = e.target.closest('li'); if (!li) return;
    const s = stations[+li.dataset.i];
    if (!cursorImg.src.endsWith(s.img)) { cursorImg.src = 'images/' + s.img; cursorImg.alt = s.alt; }
    cursor.classList.add('on');
  });
  list.addEventListener('mouseleave', () => cursor.classList.remove('on'));
  list.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; if (!raf) { x = tx; y = ty; loop(); } });
}

// ---------- Gallery collage + lightbox ----------
const collage = $('.collage'), box = $('.lightbox'), boxImg = box.querySelector('img'), boxCap = box.querySelector('span');
collage.innerHTML = photos.map((p, i) => `<button class="${p.c || ''}" data-i="${i}" data-cap="${esc(p.a)}" aria-label="Enlarge: ${esc(p.a)}"><img loading="lazy" src="images/${p.f}" alt="${esc(p.a)}"></button>`).join('');
let shown = 0;
const showPhoto = n => {
  shown = (n + photos.length) % photos.length;
  boxImg.src = 'images/' + photos[shown].f; boxImg.alt = photos[shown].a;
  boxCap.textContent = `${photos[shown].a} · ${shown + 1} / ${photos.length}`;
};
collage.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { showPhoto(+b.dataset.i); box.showModal(); } });
box.querySelector('.lb-close').addEventListener('click', () => box.close());
box.querySelector('.lb-prev').addEventListener('click', () => showPhoto(shown - 1));
box.querySelector('.lb-next').addEventListener('click', () => showPhoto(shown + 1));
box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') showPhoto(shown + 1); if (e.key === 'ArrowLeft') showPhoto(shown - 1); });
box.addEventListener('click', e => { if (e.target === box) box.close(); });
let touchX;
box.addEventListener('touchstart', e => touchX = e.touches[0].clientX, {passive: true});
box.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 45) showPhoto(shown - Math.sign(dx)); });

// ---------- Motion ----------
const hasLibs = window.gsap && window.ScrollTrigger;
const countUp = el => {
  const to = +el.dataset.count, from = to > 1000 ? to - 40 : 0, suffix = el.dataset.suffix || '';
  if (!hasLibs || calm) { el.textContent = to + suffix; return; }
  const o = {v: from};
  gsap.to(o, {v: to, duration: 1.8, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) + suffix});
};

if (hasLibs && !calm) {
  root.classList.add('anim');
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({duration: 1.15, smoothWheel: true});
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const target = $(id); if (!target) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(target, {offset: -70}) : target.scrollIntoView({behavior: 'smooth'});
  }));

  // Hero entrance and parallax
  gsap.from('.hero h1 .w > span', {yPercent: 110, duration: 1.3, ease: 'power4.out', stagger: 0.08, delay: 0.2});
  gsap.from('.hero .eyebrow, .hero-foot', {opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', stagger: 0.15, delay: 0.7});
  gsap.to('.hero-media', {yPercent: 18, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  gsap.to('.hero-content', {opacity: 0, y: -60, ease: 'none', scrollTrigger: {trigger: '.hero', start: '40% top', end: 'bottom top', scrub: true}});

  // Statement lights up word by word
  gsap.to('.statement .wd', {color: '#2b1518', stagger: 0.1, ease: 'none', scrollTrigger: {trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true}});
  ScrollTrigger.create({trigger: '.figures', start: 'top 85%', once: true, onEnter: () => $$('[data-count]').forEach(countUp)});

  // Reveals
  $$('[data-reveal]').forEach(el => gsap.fromTo(el, {opacity: 0, y: 60}, {opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 85%'}}));

  // Photos open upwards like a curtain as they arrive
  $$('[data-clip]').forEach(el => gsap.fromTo(el, {clipPath: 'inset(100% 0% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.out', clearProps: 'clipPath', scrollTrigger: {trigger: el, start: 'top 88%'}}));

  // Image parallax inside their frames
  $$('[data-parallax]').forEach(img => gsap.fromTo(img, {yPercent: -7}, {yPercent: 7, ease: 'none', scrollTrigger: {trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true}}));

  // Gallery tiles drift at different speeds
  $$('.collage button').forEach((b, i) => gsap.from(b, {y: 60 + (i % 3) * 40, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: {trigger: b, start: 'top 95%'}}));

  // Wedding day: pinned, scrolls sideways on wide screens
  gsap.matchMedia().add('(min-width: 981px)', () => {
    const track = $('.day-track'), pin = $('.day-pin');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {x: () => -dist(), ease: 'none', scrollTrigger: {trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1}});
  });

  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), {threshold: 0.12});
  $$('[data-reveal]').forEach(el => io.observe(el));
  $$('[data-count]').forEach(countUp);
}

// ---------- Gold dust drifting in the dark sections ----------
if (!calm) $$('[data-dust]').forEach(sec => {
  const cv = document.createElement('canvas'); cv.className = 'dust'; cv.setAttribute('aria-hidden', 'true');
  sec.prepend(cv);
  const ctx = cv.getContext('2d'); let w, h, dpr, parts = [], live = false, raf;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); w = sec.offsetWidth; h = sec.offsetHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, w * h / 26000));
    parts = Array.from({length: n}, () => ({x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.8, v: 0.12 + Math.random() * 0.35, s: Math.random() * 6.28, t: 0.006 + Math.random() * 0.014, dx: (Math.random() - 0.5) * 0.15}));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.y -= p.v; p.x += p.dx + Math.sin(p.s) * 0.12; p.s += p.t;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(p.s * 2));
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `rgba(240,212,150,${a})`); g.addColorStop(1, 'rgba(240,212,150,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.28); ctx.fill();
    }
    raf = live ? requestAnimationFrame(draw) : 0;
  };
  size(); new ResizeObserver(size).observe(sec);
  new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live && !raf) draw(); }).observe(sec);
});

// ---------- Event planner ----------
const events = ['Wedding', 'Reception', 'Private party', 'Corporate event', 'Other'];
const plan = {event: 'Wedding', cuisines: new Set(['Punjabi']), stations: new Set()};
const chipRow = (el, items, isOn) => el.innerHTML = items.map(n => `<button type="button" aria-pressed="${isOn(n)}">${esc(n)}</button>`).join('');
const eventChips = $('#eventChips'), cuisineChips = $('#cuisineChips'), stationChips = $('#stationChips');
const drawChips = () => {
  chipRow(eventChips, events, n => n === plan.event);
  chipRow(cuisineChips, cuisines.map(c => c.name), n => plan.cuisines.has(n));
  chipRow(stationChips, stations.map(s => s.name), n => plan.stations.has(n));
};
const f = {name: $('#fName'), phone: $('#fPhone'), date: $('#fDate'), city: $('#fCity'), guests: $('#fGuests'), notes: $('#fNotes')};
const today = new Date(); f.date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
const listOf = set => set.size ? [...set].join(', ') : 'None yet';
const fmtDate = v => v ? new Date(v + 'T00:00').toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'}) : 'To be decided';
const setBrief = (id, text) => { const el = $(id); if (el.textContent !== text) { el.textContent = text; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); } };
const drawBrief = () => {
  $('#guestOut').textContent = f.guests.value;
  setBrief('#bEvent', plan.event);
  setBrief('#bGuests', Number(f.guests.value).toLocaleString('en-IN'));
  setBrief('#bDate', fmtDate(f.date.value));
  setBrief('#bCity', f.city.value);
  setBrief('#bCuisines', listOf(plan.cuisines));
  setBrief('#bStations', listOf(plan.stations));
};
eventChips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { plan.event = b.textContent; drawChips(); drawBrief(); } });
const toggler = (el, set) => el.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  set.has(b.textContent) ? set.delete(b.textContent) : set.add(b.textContent); drawChips(); drawBrief();
});
toggler(cuisineChips, plan.cuisines); toggler(stationChips, plan.stations);
['input', 'change'].forEach(t => $('#planForm').addEventListener(t, drawBrief));
$$('[data-event]').forEach(a => a.addEventListener('click', () => { plan.event = a.dataset.event; drawChips(); drawBrief(); }));
$('#menuAsk').addEventListener('click', () => { plan.cuisines.add(cuisines[cuisine].name); drawChips(); drawBrief(); });

const msg = $('#formMsg');
$('#planForm').addEventListener('submit', async e => {
  e.preventDefault();
  const bad = [f.name, f.phone].filter(i => i.value.trim().length < (i === f.phone ? 7 : 2));
  [f.name, f.phone].forEach(i => i.setAttribute('aria-invalid', bad.includes(i)));
  if (bad.length) { msg.textContent = 'Please add your name and a phone number so we can call you back.'; bad[0].focus(); return; }
  const brief = {
    name: f.name.value.trim(), phone: f.phone.value.trim(), occasion: plan.event, guests: +f.guests.value,
    event_date: f.date.value || null, city: f.city.value, cuisines: [...plan.cuisines], stations: [...plan.stations],
    message: f.notes.value.trim() || null
  };
  if (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY) {
    msg.textContent = 'Sending…';
    try {
      const r = await fetch(cfg.SUPABASE_URL + '/rest/v1/catering_enquiries', {
        method: 'POST',
        headers: {apikey: cfg.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + cfg.SUPABASE_ANON_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal'},
        body: JSON.stringify(brief)
      });
      if (!r.ok) throw new Error(r.status);
      msg.textContent = `Thank you, ${brief.name}. Our team will call you on ${brief.phone} to plan the menu.`;
      return;
    } catch { msg.textContent = 'We could not save that online, so we are opening WhatsApp instead.'; }
  }
  const text = [
    'Hello Brar Caterers, I would like to plan an event.',
    `Occasion: ${brief.occasion}`, `Guests: ${brief.guests}`, `Date: ${fmtDate(f.date.value)}`, `City: ${brief.city}`,
    `Cuisines: ${listOf(plan.cuisines)}`, `Live stations: ${listOf(plan.stations)}`,
    brief.message ? `Notes: ${brief.message}` : '', `Name: ${brief.name}`, `Phone: ${brief.phone}`
  ].filter(Boolean).join('\n');
  const url = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  msg.innerHTML = 'Your brief is ready. <a href="' + esc(url) + '" target="_blank" rel="noopener">Open WhatsApp</a> and press send to reach our team.';
  window.open(url, '_blank', 'noopener');
});

drawChips(); drawBrief();
}
