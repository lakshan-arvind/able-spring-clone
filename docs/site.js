const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

$('.menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
$('.sub-toggle').onclick = e => e.currentTarget.setAttribute('aria-expanded', e.currentTarget.parentElement.classList.toggle('open'));

$$('[data-open-enquiry]').forEach(b => (b.onclick = () => $('#enquiry').showModal()));
$$('[data-close]').forEach(b => (b.onclick = () => b.closest('dialog').close()));
$$('dialog').forEach(d => d.addEventListener('click', e => e.target === d && d.close()));

$$('.enquiry').forEach(f => f.addEventListener('submit', async e => {
  e.preventDefault();
  const status = $('.status', f), endpoint = document.body.dataset.endpoint;
  const fields = $$('input,textarea', f);
  fields.forEach(i => i.setAttribute('aria-invalid', !i.checkValidity()));
  const bad = fields.find(i => !i.checkValidity());
  if (bad) { status.textContent = 'Please check the highlighted fields.'; bad.focus(); return; }
  if (!endpoint) { status.textContent = 'This form is not connected yet, so nothing was sent.'; return; }
  const btn = $('.btn', f);
  btn.disabled = true;
  try {
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
    if (!r.ok) throw new Error(r.status);
    f.reset(); status.textContent = 'Enquiry sent. We will reply soon.';
  } catch { status.textContent = 'The enquiry could not be sent. Please try again or email us.'; }
  btn.disabled = false;
}));

// Banner slider: show one slide, hide the rest, and mark the matching dot.
$$('[data-slider]').forEach(s => {
  const slides = $$('[data-slide]', s), dots = $$('[data-go]', s), pause = $('[data-pause]', s);
  let now = 0, timer;
  const show = i => {
    now = (i + slides.length) % slides.length; // % wraps the last slide back to the first
    slides.forEach((el, k) => (el.hidden = k !== now));
    dots.forEach((d, k) => d.toggleAttribute('aria-current', k === now));
  };
  const stop = () => { clearInterval(timer); timer = null; pause.textContent = 'Play'; };
  const play = () => { timer = setInterval(() => show(now + 1), 6000); pause.textContent = 'Pause'; };
  dots.forEach((d, k) => (d.onclick = () => { stop(); show(k); }));
  pause.onclick = () => (timer ? stop() : play());
  show(0);
  // Respect visitors who ask their device for less motion.
  matchMedia('(prefers-reduced-motion: reduce)').matches ? stop() : play();
});

// Carousels: the browser does the scrolling; buttons and dots only move it.
$$('.carousel').forEach(c => {
  const track = $('.track', c), items = [...track.children], box = $('.dots', c);
  const left = el => el.offsetLeft - items[0].offsetLeft;
  $$('[data-dir]', c).forEach(b => (b.onclick = () => track.scrollBy({ left: b.dataset.dir * items[0].offsetWidth, behavior: 'smooth' })));
  if (!box) return;
  const dots = items.map((el, i) => {
    const d = document.createElement('button');
    d.setAttribute('aria-label', 'Show item ' + (i + 1));
    d.onclick = () => track.scrollTo({ left: left(el), behavior: 'smooth' });
    box.append(d);
    return d;
  });
  const mark = () => {
    const max = track.scrollWidth - track.clientWidth;
    // Drop dots for positions the track cannot scroll to on wide screens.
    const last = Math.max(0, items.findIndex(el => left(el) >= max - 2));
    const near = items.reduce((best, el, i) => Math.abs(left(el) - track.scrollLeft) < Math.abs(left(items[best]) - track.scrollLeft) ? i : best, 0);
    dots.forEach((d, i) => { d.hidden = i > last; d.toggleAttribute('aria-current', i === Math.min(near, last)); });
  };
  track.addEventListener('scroll', mark); addEventListener('resize', mark); mark();
});

$$('.shot').forEach(b => (b.onclick = () => {
  const box = $('#lightbox');
  $('div', box).replaceChildren($('svg', b).cloneNode(true));
  $('p', box).textContent = b.dataset.caption;
  box.showModal();
}));

// Spring rate k = G d^4 / (8 D^3 n), in N/mm
const calc = $('#calc');
if (calc) {
  const run = () => {
    const { d, D, n, G } = Object.fromEntries([...new FormData(calc)].map(([k, v]) => [k, +v]));
    $('#rate').textContent = d > 0 && n > 0 && D > d ? `About ${(G * d ** 4 / (8 * D ** 3 * n)).toFixed(2)} N/mm` : 'Enter positive values, with the coil wider than the wire.';
  };
  calc.oninput = run; calc.onsubmit = e => e.preventDefault(); run();
}
