/* Shared by the landing page and case pages: any element with [data-stop] becomes a stop. */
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

  // page-relative top, safe for stops nested in positioned parents
  const top = el => el.getBoundingClientRect().top + scrollY;

  const update = () => {
    const y = scrollY, vh = innerHeight;
    bar.classList.toggle('is-on', y > secs[0].offsetHeight * .6);
    let active = 0;
    secs.forEach((s,i)=>{ if (top(s) - vh*.5 <= y) active = i; });
    // progress between current stop and next one
    const cur = secs[active], next = secs[active+1];
    const span = next ? top(next) - top(cur) : 1;
    const local = next ? Math.min(1, Math.max(0, (y + vh*.5 - top(cur)) / span)) : 0;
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


setupItinerary();
