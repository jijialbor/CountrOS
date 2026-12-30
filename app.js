{
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { peso, tiles, all } = Screens;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  for (const el of $$('[data-screen]')) { el.innerHTML = all[el.dataset.screen](); el.setAttribute('aria-hidden', 'true'); }

  /* Runs `fn(true/false)` when an element comes in or out of view */
  const watch = (el, fn, at = .25) => new IntersectionObserver(e => fn(e[e.length - 1].isIntersecting), { threshold: at }).observe(el);

  /* ---------- prices, contact ---------- */
  const cfg = window.COUNTROS || {}, prices = cfg.prices || {}, contact = cfg.contact || {};
  for (const el of $$('[data-price]')) {
    const p = prices[el.dataset.price];
    if (p) { el.textContent = p; const s = document.createElement('small'); s.textContent = ' a month'; el.append(s); el.classList.add('set-price'); }
  }
  if (cfg.signIn) { const a = $('#signin'); a.href = cfg.signIn; a.hidden = false; }
  let plan = '';
  const links = () => {
    const box = $('#contact-links'), ask = plan ? `I would like CountrOS ${plan}` : 'I would like to try CountrOS';
    const list = [contact.email && ['Email us', `mailto:${contact.email}?subject=${encodeURIComponent(ask)}`], contact.phone && [`Call ${contact.phone}`, `tel:${contact.phone.replace(/[^+\d]/g, '')}`], contact.messenger && ['Message us', contact.messenger]].filter(Boolean);
    box.replaceChildren(...list.map(([t, h], i) => { const a = document.createElement('a'); a.className = 'pill' + (i ? '' : ' solid'); a.textContent = t; a.href = h; return a; }));
    if (list.length) $('#contact-text').textContent = plan ? `Tell us about your shop and we will set up ${plan} with you.` : 'Tell us about your shop, and we will show you CountrOS with your own menu.';
  };
  links();
  for (const a of $$('[data-plan]')) a.addEventListener('click', () => { plan = a.dataset.plan; links(); });
  $('#year').textContent = new Date().getFullYear();

  /* ---------- header: solid after the hero starts to leave ---------- */
  const header = $('#top');
  let last = 0;

  /* ---------- hero: a cashier at work ---------- */
  const hero = $('[data-screen="hero-pos"]'), lines = $('.lines', hero), sum = $('.paybtn span', hero), picks = [0, 1, 2, 3];
  let heroOn = false, step = 0, running = 0;
  const add = i => {
    const [n, p] = tiles[i], d = document.createElement('div');
    d.className = 'ln in'; d.innerHTML = `<span><b>${n}</b></span><b>${peso(p)}</b>`; lines.append(d); running += p; sum.textContent = peso(running);
  };
  const beat = () => {
    if (!heroOn) return;
    $$('.tap', hero).forEach(e => e.classList.remove('tap'));
    if (step < picks.length) { const t = $(`[data-t="${picks[step]}"]`, hero); t.classList.add('tap'); add(picks[step]); }
    else if (step === picks.length) $('.cart .paybtn', hero).classList.add('tap');
    else { lines.replaceChildren(); running = 0; sum.textContent = peso(0); step = -1; }
    step++;
  };
  if (still) picks.forEach(add);
  else { add(0); add(1); step = 2; watch($('#scene'), v => heroOn = v, .1); setInterval(beat, 1500); }

  if (!still && matchMedia('(hover: hover)').matches) $('.hero').addEventListener('pointermove', e => {
    const s = $('#scene'); s.style.setProperty('--x', (e.clientX / innerWidth - .5).toFixed(3)); s.style.setProperty('--y', (e.clientY / innerHeight - .5).toFixed(3));
  });

  /* ---------- the order travels round the C ---------- */
  const story = $('.story'), steps = $$('.steps article'), shows = $$('.show'), dot = $('#dot'), trail = $('#trail'), ring = $('.ring');
  const len = trail.getTotalLength(); trail.style.strokeDasharray = len;
  let shown = -1;
  const travel = () => {
    const mid = innerWidth < 900 ? innerHeight * .8 : innerHeight * .5;
    const at = steps.map(s => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
    let p = 0;                                   // 0 at the first step, 5 at the last
    if (mid >= at[5]) p = 5; else if (mid > at[0]) { const i = at.findIndex(y => y > mid) - 1; p = i + (mid - at[i]) / (at[i + 1] - at[i]); }
    const k = clamp(p / 4), home = clamp((p - 4.2) / .7), pt = trail.getPointAtLength(len * k);
    trail.style.strokeDashoffset = len * (1 - k);
    dot.setAttribute('cx', pt.x + (84 - pt.x) * home); dot.setAttribute('cy', pt.y + (63 - pt.y) * home); dot.setAttribute('r', 6 + 11 * home);
    const now = Math.round(p);
    if (now !== shown) { shown = now; shows.forEach((s, i) => { s.classList.toggle('on', i === now); s.classList.toggle('past', i < now); }); steps.forEach((s, i) => s.classList.toggle('on', i === now)); ring.classList.toggle('home', now === 5); }
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false; const y = scrollY;
      header.classList.toggle('solid', y > 40); header.classList.toggle('away', y > last && y > innerHeight * .8); last = y;
      const r = story.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) travel();
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { travel(); onScroll(); }); travel(); onScroll();
  header.addEventListener('focusin', () => header.classList.remove('away'));

  /* ---------- selling without internet ---------- */
  const off = $('[data-screen="offline"]'), log = $('.log', off), net = $('#net'), cloud = $('.cloud', off), status = $('#net-status');
  const amounts = [280, 185, 95, 340, 120, 260, 75, 415, 150, 205]; let no = 118, online = true, posOn = false;
  const waiting = () => $$('.wait-send', log).length;
  let held = 0;
  const sale = () => {
    const d = document.createElement('div'); d.className = 'sale in' + (online ? '' : ' wait-send'); no++;
    d.innerHTML = `<b>P1-${String(no).padStart(10, '0')}</b><span>${online ? 'Sent' : 'Saved on this tablet'}</span><b>${peso(amounts[no % amounts.length])}</b>`;
    log.prepend(d); while (log.children.length > 7) log.lastChild.remove();
    if (!online) { held++; say(); }
  };
  const say = () => { status.textContent = online ? 'All sales sent.' : held ? `${held} ${held === 1 ? 'sale is' : 'sales are'} saved on the tablet, waiting to be sent.` : 'Still selling. New sales are saved on the tablet.'; };
  for (let i = 0; i < 5; i++) sale();
  net.addEventListener('click', () => {
    online = !online; net.setAttribute('aria-checked', online); $('span', net).textContent = online ? 'Internet is on' : 'Internet is off';
    off.classList.toggle('offline', !online); cloud.textContent = online ? 'Online' : 'Offline';
    if (online) { const n = held; held = 0; $$('.wait-send', log).reverse().forEach((d, i) => setTimeout(() => { d.classList.remove('wait-send'); $('span', d).textContent = 'Sent'; }, still ? 0 : 160 * i)); status.textContent = n ? `Back online. ${n} ${n === 1 ? 'sale' : 'sales'} sent.` : 'All sales sent.'; }
    else { say(); sale(); }
  });
  watch(off, v => posOn = v); if (!still) setInterval(() => { if (posOn && !document.hidden) sale(); }, 2400);

  /* ---------- kiosk colours ---------- */
  const looks = [['Slate', '#395b64', '#20343a', '#ffffff', '#24363b'], ['Cherry', '#c4202f', '#7d0f1b', '#ffffff', '#7d0f1b'], ['Forest', '#1c5743', '#0d3024', '#ffe08a', '#0d3024'], ['Butter', '#f5c64f', '#e3a525', '#2c3333', '#2c3333'], ['Orchid', '#8a4a86', '#4f2450', '#ffffff', '#4f2450']];
  const kio = $('#kiosk'), wipe = $('#wipe'), box = $('#looks');
  const wear = ([, a, b, ink, deep], from) => {
    const put = () => { kio.style.setProperty('--ka', a); kio.style.setProperty('--kb', b); kio.style.setProperty('--ki', ink); kio.style.setProperty('--kd', deep); };
    if (!from || still) return put();
    const s = kio.getBoundingClientRect(), r = from.getBoundingClientRect(), x = r.left + r.width / 2 - s.left, y = r.top + r.height / 2 - s.top;
    wipe.getAnimations().forEach(w => w.cancel());
    wipe.style.background = a; put();
    // the old colour stays on the section until the circle has covered it
    kio.classList.add('wiping');
    const w = wipe.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(s.width, s.height)}px at ${x}px ${y}px)`] }, { duration: 900, easing: 'cubic-bezier(.6,0,.2,1)' });
    w.finished.then(() => { kio.style.setProperty('--ground', a); kio.classList.remove('wiping'); }, () => {});
  };
  looks.forEach((l, i) => {
    const lab = document.createElement('label'); lab.style.setProperty('--c', l[1]);
    lab.innerHTML = `<input type="radio" name="look" value="${l[0]}" ${i ? '' : 'checked'}><i></i><span>${l[0]}</span>`;
    $('input', lab).addEventListener('change', () => { wear(l, $('i', lab)); if (still) kio.style.setProperty('--ground', l[1]); }); box.append(lab);
  });
  wear(looks[0]); kio.style.setProperty('--ground', looks[0][1]);
  $('#shop').addEventListener('input', e => { $$('[data-shop]').forEach(n => n.textContent = e.target.value.trim() || 'Kape Aurora'); });

  /* ---------- figures count up, bars grow, once ---------- */
  const officeEl = $('[data-screen="office"]');
  if (!still) {
    officeEl.classList.add('flat'); let done = false;
    watch(officeEl, v => {
      if (!v || done) return; done = true; officeEl.classList.remove('flat');
      for (const el of $$('[data-count]', officeEl)) {
        const to = +el.dataset.count, t0 = performance.now(), show = n => el.textContent = 'peso' in el.dataset ? peso(n) : Math.round(n).toLocaleString('en-PH');
        const tick = t => { const k = clamp((t - t0) / 1500), e = 1 - (1 - k) ** 4; show(to * e); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
      }
    }, .3);
  }
}
