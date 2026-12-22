/* ── WORK DATA (case pages still live in legacy.html until the case-study redesign) ── */
const WORK = [
  { num:'01', name:'Principal TH', cat:'fintech', featured:true, color:'var(--blue)',
    cover:'images/cover-work/Principal-cover.png',
    line:'Redesigned most of a live provident-fund app — onboarding, PIN, home and transactions.',
    badges:['Fintech','Mobile app','Live'] },
  { num:'02', name:'Eastspring M Choice', cat:'fintech', featured:true, color:'var(--blue)',
    cover:'images/cover-work/Eastspring-cover.png',
    line:'A 10+ section paper form → a step-by-step flow with e-Signature for 3 roles.',
    badges:['Fintech','Web + mobile'] },
  { num:'04', name:'Sumeeper', cat:'game', featured:true, color:'var(--pink)',
    cover:'images/cover-work/Sumeeper-cover.png',
    line:'HUD, onboarding and combat UI, iterated across 7 event booths with 100+ players.',
    badges:['Game','Mobile + PC'], award:'DEPA Best Technical Award 2026' },
  { num:'03', name:'Tonson LINE OA + CRM', cat:'commercial',
    cover:'images/cover-work/Tonson-cover.png',
    line:'LINE LIFF ordering for merchants and salesmen, plus an Admin CRM.' },
  { num:'05', name:'OpenEdu', cat:'edtech',
    cover:'images/cover-work/OpenEdu-cover.png',
    line:'Volunteer recruitment back office, now in real use.' },
  { num:'06', name:'Jumsup', cat:'edtech',
    cover:'images/cover-work/Jumsup-cover.png',
    line:'Gamified English learning app · depa Digital Startup Fund 2025.' },
  { name:'Healthcare equipment website', cat:'ai', ph:'Coming soon',
    line:'Bilingual B2B site, built with Claude Code.', badge:'AI-assisted · Freelance' },
  { name:'Used-truck sales website', cat:'ai', ph:'Coming soon',
    line:'UX/UI and product owner, built with Claude Code.', badge:'AI-assisted · Freelance' },
  { num:'07', name:'GovERP print set', cat:'visual',
    cover:'images/cover-work/GovERP-cover.jpg',
    line:'Poster, brochure and backdrop for a government ERP platform.', badge:'Visual' },
];

// cases moved to the new layout get their own page; the rest still open in legacy.html
const NEW_CASES = { '01':'work/principal.html', '02':'work/eastspring.html', '04':'work/sumeeper.html', '03':'work/tonson.html', '05':'work/openedu.html', '06':'work/jumsup.html', '07':'work/graphic.html' };
const caseUrl = w => w.num ? (NEW_CASES[w.num] || `legacy.html#work/${w.num}`) : null;

function renderWork(){
  const feat = document.getElementById('featured');
  const more = document.getElementById('more');
  feat.innerHTML = WORK.filter(w=>w.featured).map(w=>`
    <a class="wt" href="${caseUrl(w)}" data-cat="${w.cat}">
      <img class="wt-cover" src="${w.cover}" alt="${w.name} cover" loading="lazy">
      <div class="wt-body">
        <p class="label">${w.cat}</p>
        <p class="wt-name">${w.name}</p>
        <p class="wt-line">${w.line}</p>
        <div class="wt-badges">
          ${w.award?`<span class="badge badge-yellow">🏆 ${w.award}</span>`:''}
          ${w.badges.map(b=>`<span class="badge">${b}</span>`).join('')}
        </div>
      </div>
      <div class="wt-stub" style="color:${w.color}"><span class="stamp">VISIT</span></div>
    </a>`).join('');

  more.innerHTML = WORK.filter(w=>!w.featured).map(w=>{
    const tag = w.num ? 'a' : 'div';
    const href = w.num ? ` href="${caseUrl(w)}"` : '';
    const media = w.cover
      ? `<img class="st-cover" src="${w.cover}" alt="${w.name} cover" loading="lazy">`
      : `<div class="st-ph">${w.ph}</div>`;
    return `<${tag} class="st"${href} data-cat="${w.cat}">
      ${media}
      <div class="st-body">
        ${w.badge?`<span class="badge badge-lime">${w.badge}</span>`:`<p class="label">${w.cat}</p>`}
        <p class="st-name">${w.name}</p>
        <p class="st-line">${w.line}</p>
      </div></${tag}>`;
  }).join('');
}

function setupFilter(){
  document.querySelectorAll('.chip').forEach(chip=>{
    chip.addEventListener('click',()=>{
      document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('is-on',c===chip));
      const f = chip.dataset.filter;
      document.querySelectorAll('#featured [data-cat], #more [data-cat]').forEach(el=>{
        el.classList.toggle('is-hidden', f!=='all' && el.dataset.cat!==f);
      });
    });
  });
}

/* ── TEAR THE TICKET ── */
function setupTicket(){
  const stub = document.getElementById('ticketStub');
  const hint = document.getElementById('tearHint');
  let from = null, pull = 0, torn = false;

  const tear = () => {
    if (torn) return; torn = true;
    stub.classList.add('torn');
    stub.style.transform = 'translate(30px,420px) rotate(38deg)';
    hint.textContent = 'Welcome aboard ✈';
    setTimeout(()=>document.getElementById('work').scrollIntoView({behavior:'smooth'}), 650);
  };

  // pull it down (or sideways): it follows the finger, then comes off
  stub.addEventListener('pointerdown', e=>{
    if (torn) return;
    from = { x:e.clientX, y:e.clientY }; pull = 0;
    stub.classList.add('is-held'); stub.setPointerCapture(e.pointerId);
  });
  stub.addEventListener('pointermove', e=>{
    if (!from || torn) return;
    const dx = Math.max(-12, e.clientX - from.x), dy = Math.max(0, e.clientY - from.y);
    pull = Math.hypot(Math.max(0, dx), dy);
    stub.style.transform = `translate(${dx}px,${dy}px) rotate(${pull/7}deg)`;
    if (pull > 60) { from = null; tear(); }
  });
  const letGo = tapped => {
    stub.classList.remove('is-held');
    if (!from) return;
    from = null;
    if (tapped && pull < 6) { tear(); return; }
    stub.style.transition = 'transform .3s'; stub.style.transform = '';
    setTimeout(()=>stub.style.transition='', 300);
  };
  stub.addEventListener('pointerup', ()=>letGo(true));
  stub.addEventListener('pointercancel', ()=>letGo(false));
  stub.addEventListener('keydown', e=>{ if (e.key==='Enter'||e.key===' ') { e.preventDefault(); tear(); } });
}

/* ── DEPARTURES BOARD: flip-in text when visible ── */
// board text that is too long for its cell runs to the left, like a real departures board
function flowText(cell, text){
  const fit = () => {
    cell.textContent = text;
    if (cell.scrollWidth <= cell.clientWidth) return;
    const track = document.createElement('span');
    track.className = 'flow-track';
    track.innerHTML = '<span></span><span aria-hidden="true"></span>';
    [...track.children].forEach(s => s.textContent = text);
    track.style.setProperty('--flow-time', text.length * .3 + 's');
    cell.replaceChildren(track);
  };
  fit();
  let w = cell.clientWidth;
  addEventListener('resize', () => { if (cell.clientWidth !== w){ w = cell.clientWidth; fit(); } });
}

function setupBoard(){
  const clock = document.getElementById('boardClock');
  const tick = () => clock.textContent = new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Bangkok'}) + ' BKK';
  tick(); setInterval(tick, 30000);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const cells = [...document.querySelectorAll('.board .flip')];
  const finals = cells.map(c=>c.textContent);
  const run = () => cells.forEach((c,i)=>{
    let n = 0; const steps = 8 + (i % 4) * 3;
    const t = setInterval(()=>{
      n++;
      c.textContent = n>=steps ? finals[i]
        : finals[i].replace(/[^\s·–]/g, ()=>chars[Math.random()*chars.length|0]);
      if (n>=steps){ clearInterval(t); if (c.classList.contains('flow')) flowText(c, finals[i]); }
    }, 45);
  });
  new IntersectionObserver((es,o)=>{ if (es[0].isIntersecting){ run(); o.disconnect(); } },{threshold:.4})
    .observe(document.querySelector('.board'));
}

/* ── COPY EMAIL ── */
function setupCopy(){
  const btn = document.getElementById('copyEmail'), note = document.getElementById('copyNote');
  btn.addEventListener('click', ()=>{
    navigator.clipboard?.writeText('sukrita.iam@gmail.com').then(()=>{
      note.textContent = 'Copied ✓'; note.classList.add('is-copied'); setTimeout(()=>{note.textContent='Copy'; note.classList.remove('is-copied');}, 2000);
    });
  });
}

function setupRotator(){
  const box = document.querySelector('.rotator');
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const words = box.dataset.words.split(',');
  let i = 0;
  const word = box.querySelector('.rot-word');
  // size the blue pill to the current word (measured live, so it is right once the web font loads)
  const fit = () => {
    const cs = getComputedStyle(box);
    box.style.width = (word.getBoundingClientRect().width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)) + 'px';
  };
  document.fonts?.ready.then(fit);
  addEventListener('resize', fit);
  fit();
  setInterval(()=>{
    if (document.hidden) return;
    word.classList.add('is-out');
    setTimeout(()=>{
      i = (i + 1) % words.length;
      word.textContent = words[i];
      word.classList.remove('is-out'); word.classList.add('is-in');
      fit();
      setTimeout(()=>word.classList.remove('is-in'), 520);
    }, 380);
  }, 2400);
}

function setupTrolley(){
  const row = document.getElementById('polaroids'), bar = document.getElementById('trolley');
  if (!row || !bar) return;
  const bag = bar.querySelector('.trolley-case'), done = bar.querySelector('.trolley-done');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const max = () => row.scrollWidth - row.clientWidth;
  const road = () => bar.clientWidth - bag.offsetWidth;
  let lastX = 0, rest, grab = null;

  const draw = () => {
    const p = max() > 0 ? Math.min(1, Math.max(0, row.scrollLeft / max())) : 0;
    const x = p * road();
    bag.style.left = x + 'px';
    done.style.width = x + 'px';
    bag.setAttribute('aria-valuenow', Math.round(p * 100));
    if (!calm && x !== lastX){
      bag.style.setProperty('--spin', x / 5 + 'rad');
      bag.style.setProperty('--tilt', Math.max(-14, Math.min(14, (x - lastX) * 1.5)) + 'deg');
      bag.classList.add('is-rolling');
      clearTimeout(rest);
      rest = setTimeout(() => bag.classList.remove('is-rolling'), 120);
    }
    lastX = x;
  };
  const layout = () => {
    const on = max() > 4;
    bar.hidden = !on;
    row.classList.toggle('has-trolley', on);
    if (on) draw();
  };
  const free = () => { row.style.scrollSnapType = 'none'; };   // no snapping while the suitcase drives
  const moveTo = clientX => {
    if (road() <= 0) return;
    row.scrollLeft = (clientX - bar.getBoundingClientRect().left - grab) / road() * max();
  };

  bar.addEventListener('pointerdown', e => {
    if (e.button) return;
    const onBag = bag.contains(e.target);
    grab = onBag ? e.clientX - bag.getBoundingClientRect().left : bag.offsetWidth / 2;
    free(); bar.setPointerCapture(e.pointerId); bag.classList.add('is-held');
    if (!onBag) moveTo(e.clientX);
  });
  bar.addEventListener('pointermove', e => { if (grab !== null) moveTo(e.clientX); });
  const drop = () => { grab = null; bag.classList.remove('is-held'); };
  bar.addEventListener('pointerup', drop);
  bar.addEventListener('pointercancel', drop);
  bag.addEventListener('keydown', e => {
    const step = { ArrowRight:210, ArrowUp:210, ArrowLeft:-210, ArrowDown:-210, PageUp:row.clientWidth, PageDown:-row.clientWidth }[e.key];
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? max() : step ? row.scrollLeft + step : null;
    if (to === null) return;
    e.preventDefault(); free();
    row.scrollTo({ left: to, behavior: calm ? 'auto' : 'smooth' });
  });
  row.addEventListener('touchstart', () => { row.style.scrollSnapType = ''; }, { passive:true });
  row.addEventListener('scroll', draw, { passive:true });
  new ResizeObserver(layout).observe(row);
  layout();
}

function setupBag(){
  const bag = document.getElementById('heroBag'), say = document.getElementById('bagSay');
  if (!bag) return;
  const items = [...bag.querySelectorAll('.bag-item')];
  const show = it => {
    items.forEach(x => x.classList.toggle('is-out', x === it));
    say.textContent = it.dataset.say;
  };
  items.forEach(it => {
    it.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(it); });
    it.addEventListener('focus', () => show(it));
    it.addEventListener('click', () => show(it));
    it.addEventListener('keydown', e => { if (e.key === ' ' || (e.key === 'Enter' && it.tagName !== 'a')){ e.preventDefault(); show(it); } });
  });
}

renderWork();
setupBag();
setupTrolley();
setupRotator();
setupFilter();
setupTicket();
setupBoard();
setupCopy();
