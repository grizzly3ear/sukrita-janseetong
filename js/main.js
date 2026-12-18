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
  { name:'Healthcare equipment website', cat:'ai', ph:'Client review',
    line:'Bilingual B2B site, from Figma wireframes to Claude Code.', badge:'AI-assisted · Freelance' },
  { name:'Used-truck sales website', cat:'ai', ph:'Pre-launch',
    line:'UX/UI and product owner, built with Claude Code.', badge:'AI-assisted · Freelance' },
  { name:'Government infographic', cat:'visual', ph:'Visual work',
    line:'Information design for a public agency.', badge:'Visual' },
];

const caseUrl = w => w.num ? `legacy.html#work/${w.num}` : null;

function renderWork(){
  const feat = document.getElementById('featured');
  const more = document.getElementById('more');
  feat.innerHTML = WORK.filter(w=>w.featured).map(w=>`
    <a class="wt" href="${caseUrl(w)}" data-cat="${w.cat}">
      <img class="wt-cover" src="${w.cover}" alt="${w.name} cover" loading="lazy">
      <div class="wt-body">
        <p class="label">${w.cat} · ${w.num}</p>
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
  let startX = null, dx = 0, torn = false;

  const tear = () => {
    if (torn) return; torn = true;
    stub.classList.add('torn');
    stub.style.transform = 'translate(140px,320px) rotate(75deg)';
    hint.textContent = 'Welcome aboard ✈';
    setTimeout(()=>document.getElementById('work').scrollIntoView({behavior:'smooth'}), 650);
  };

  stub.addEventListener('pointerdown', e=>{ startX = e.clientX; dx = 0; stub.setPointerCapture(e.pointerId); });
  stub.addEventListener('pointermove', e=>{
    if (startX===null || torn) return;
    dx = Math.max(0, e.clientX - startX);
    stub.style.transform = `translate(${dx}px,${dx*.12}px) rotate(${dx/6}deg)`;
    if (dx > 80) { startX = null; tear(); }
  });
  stub.addEventListener('pointerup', ()=>{
    if (startX===null) return;
    startX = null;
    if (dx < 6) { tear(); return; }
    stub.style.transition = 'transform .3s'; stub.style.transform = '';
    setTimeout(()=>stub.style.transition='', 300);
  });
  stub.addEventListener('keydown', e=>{ if (e.key==='Enter'||e.key===' ') { e.preventDefault(); tear(); } });
}

/* ── DEPARTURES BOARD: flip-in text when visible ── */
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
      if (n>=steps) clearInterval(t);
    }, 45);
  });
  new IntersectionObserver((es,o)=>{ if (es[0].isIntersecting){ run(); o.disconnect(); } },{threshold:.4})
    .observe(document.querySelector('.board'));
}

/* ── ITINERARY BAR ── */
function setupItinerary(){
  const bar = document.getElementById('itin');
  const stopsEl = document.getElementById('itinStops');
  const plane = document.getElementById('itinPlane');
  const fill = document.getElementById('itinFill');
  const secs = [...document.querySelectorAll('[data-stop]')];

  stopsEl.innerHTML = secs.map(s=>`<a class="itin-stop" href="#${s.id}"><span>${s.dataset.stop}</span></a>`).join('');
  const stops = [...stopsEl.children];
  document.getElementById('itinTop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

  const update = () => {
    const y = scrollY, vh = innerHeight;
    bar.classList.toggle('is-on', y > document.getElementById('hello').offsetHeight * .6);
    let active = 0;
    secs.forEach((s,i)=>{ if (s.offsetTop - vh*.5 <= y) active = i; });
    // progress between current stop and next one
    const cur = secs[active], next = secs[active+1];
    const span = next ? next.offsetTop - cur.offsetTop : 1;
    const local = next ? Math.min(1, Math.max(0, (y + vh*.5 - cur.offsetTop) / span)) : 0;
    const a = stops[active], b = stops[active+1] || a;
    const x = a.offsetLeft + a.offsetWidth/2 + ((b.offsetLeft + b.offsetWidth/2) - (a.offsetLeft + a.offsetWidth/2)) * local;
    plane.style.left = x + 'px';
    fill.style.width = x + 'px';
    stops.forEach((s,i)=>s.classList.toggle('is-done', i<=active));
  };
  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  update();
}

/* ── COPY EMAIL ── */
function setupCopy(){
  const btn = document.getElementById('copyEmail'), note = document.getElementById('copyNote');
  btn.addEventListener('click', ()=>{
    navigator.clipboard?.writeText('sukrita.iam@gmail.com').then(()=>{
      note.textContent = 'Copied ✓'; setTimeout(()=>note.textContent='Copy', 2000);
    });
  });
}

renderWork();
setupFilter();
setupTicket();
setupBoard();
setupItinerary();
setupCopy();
