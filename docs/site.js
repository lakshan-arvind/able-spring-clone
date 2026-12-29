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

$$('.carousel').forEach(c => $$('[data-dir]', c).forEach(b => (b.onclick = () => $('.track', c).scrollBy({ left: b.dataset.dir * 340, behavior: 'smooth' }))));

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
