const fs = require('fs'), path = require('path');
const c = require('./config'), art = require('./art');
const out = path.join(__dirname, '..', 'docs');
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const name = esc(c.name);

const products = [
  { slug: 'compression-springs', name: 'Compression springs', art: art.compression(),
    line: 'Push back when squeezed.',
    text: 'Open-coil springs that store energy as they shorten. Tell us the space, the load and the travel, and the coil follows from there.',
    specs: [['Shapes', 'Cylindrical, conical, barrel, hourglass'], ['End styles', 'Open, closed, closed and ground'], ['Materials', 'Music wire, stainless, chrome silicon'], ['Typical uses', 'Valves, suspension, switches, tooling']] },
  { slug: 'extension-springs', name: 'Extension springs', art: art.extension(),
    line: 'Pull home after a stretch.',
    text: 'Close-wound springs with ends made to be anchored. Initial tension keeps the coils together until your load starts to move them.',
    specs: [['End styles', 'Machine hook, cross-over, side loop, threaded insert'], ['Winding', 'Close-wound with set initial tension'], ['Materials', 'Music wire, stainless, galvanised wire'], ['Typical uses', 'Doors, levers, return mechanisms, counterbalances']] },
  { slug: 'torsion-springs', name: 'Torsion springs', art: art.torsion(),
    line: 'Turn effort into return.',
    text: 'Springs that work by rotation. The legs take the load, the body winds tighter, and the part swings back when released.',
    specs: [['Bodies', 'Single or double, left or right wound'], ['Leg styles', 'Straight, hinged, offset, custom bend'], ['Materials', 'Music wire, stainless, chrome vanadium'], ['Typical uses', 'Hinges, clips, latches, brake assemblies']] },
  { slug: 'wire-forms', name: 'Wire forms', art: art.wireform(0),
    line: 'Bent to do one job well.',
    text: 'Clips, hooks, retainers and frames shaped in two or three dimensions. Send a drawing or a sample and we work from that.',
    specs: [['Geometry', '2D and 3D bends, loops, rings'], ['Finishing', 'Deburring, plating, powder coat'], ['Materials', 'Mild steel, stainless, spring steel'], ['Typical uses', 'Retaining clips, guards, handles, brackets']] },
];
const nav = [['index', 'Home'], ['about', 'About'], ['products', 'Products'], ['infrastructure', 'Infrastructure'], ['gallery', 'Gallery'], ['contact', 'Contact']];

const form = id => `<form class="enquiry" novalidate>
  ${[['name', 'Name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['phone', 'Phone number', 'tel', 'tel']].map(([n, l, t, a]) => `<label for="${id}-${n}">${l}</label><input id="${id}-${n}" name="${n}" type="${t}" autocomplete="${a}" ${n === 'phone' ? '' : 'required'}>`).join('')}
  <label for="${id}-message">What do you need made?</label><textarea id="${id}-message" name="message" rows="4" required></textarea>
  <button class="btn">Send enquiry</button><p class="status" role="status"></p></form>`;
const cards = () => `<div class="cards">${products.map(p => `<a class="card" href="${p.slug}.html"><div class="art">${p.art}</div><h3>${p.name}</h3><p>${p.line}</p></a>`).join('')}</div>`;
const intro = (h, p) => `<section class="intro"><div class="in"><h1>${h}</h1><p>${p}</p></div></section>`;

// Each slide: heading, sentence, link target, link label, illustration.
const slides = [
  ['Every spring starts with a load and a space.', 'Give us both. We coil, bend and test springs and wire forms to fit.', 'products.html', 'See the products', art.compression(8, 30, 12)],
  ['A good hook matters as much as the coil.', 'Choose the end that suits how your extension spring is anchored.', 'extension-springs.html', 'Extension springs', art.extension()],
  ['One wire, bent until it does the job.', 'Clips, retainers and hooks made from your drawing or sample.', 'wire-forms.html', 'Wire forms', art.wireform(1)],
];
const slider = () => `<section class="hero" data-slider aria-roledescription="carousel" aria-label="Highlights">${slides.map((s, i) => `<div class="in hero-grid" data-slide${i ? ' hidden' : ''}><div><${i ? 'h2' : 'h1'} class="hero-title">${s[0]}</${i ? 'h2' : 'h1'}><p>${s[1]}</p><a class="btn" href="${s[2]}">${s[3]}</a></div><div class="hero-art">${s[4]}</div></div>`).join('')}
<div class="in hero-ctl"><button data-pause>Pause</button><span class="dots">${slides.map((_, i) => `<button data-go="${i}" aria-label="Show slide ${i + 1}"></button>`).join('')}</span></div></section>`;
const delta = 0.02, { lat, lon } = c.map;
const map = `<iframe class="map" title="Map of our location" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=${[lon - delta, lat - delta / 2, lon + delta, lat + delta / 2].join('%2C')}&amp;marker=${lat}%2C${lon}"></iframe>`;

function page(slug, title, body, desc) {
  const productPage = products.some(p => p.slug === slug);
  const links = nav.map(([s, l]) => {
    const on = s === slug || (s === 'products' && productPage) ? ' aria-current="page"' : '';
    const a = `<a href="${s}.html"${on}>${l}</a>`;
    return s !== 'products' ? `<li>${a}</li>` : `<li class="has-sub">${a}<button class="sub-toggle" aria-label="Show product menu" aria-expanded="false">▾</button><ul class="sub">${products.map(p => `<li><a href="${p.slug}.html">${p.name}</a></li>`).join('')}</ul></li>`;
  }).join('');
  fs.writeFileSync(path.join(out, slug + '.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | ${name}</title><meta name="description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap">
<link rel="icon" href="favicon.svg"><link rel="stylesheet" href="style.css"></head>
<body data-endpoint="${esc(c.formEndpoint)}"><a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="in"><a href="tel:${c.phone.replace(/[^+\d]/g, '')}">${esc(c.phone)}</a><a href="mailto:${esc(c.email)}">${esc(c.email)}</a><span>${esc(c.hours)}</span></div></div>
<header><div class="in bar"><a class="logo" href="index.html"><img src="favicon.svg" alt="" width="34" height="34">${name}</a>
<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main"><ul>${links}</ul><button class="btn" data-open-enquiry>Enquire now</button></nav></div></header>
<main id="main">${body}</main>
<footer><div class="in foot"><div><h2>${name}</h2><p>Springs and wire forms, made to your drawing.</p><p>${Object.entries(c.social).map(([k, v]) => `<a href="${esc(v)}">${k}</a>`).join(' &nbsp; ')}</p></div>
<div><h2>Products</h2><ul>${products.map(p => `<li><a href="${p.slug}.html">${p.name}</a></li>`).join('')}</ul></div>
<div><h2>Reach us</h2><p>${esc(c.address)}<br><a href="tel:${c.phone.replace(/[^+\d]/g, '')}">${esc(c.phone)}</a><br><a href="mailto:${esc(c.email)}">${esc(c.email)}</a><br>${esc(c.hours)}</p></div></div></footer>
<div class="copyright"><div class="in"><span>© ${new Date().getFullYear()} ${name}</span><a href="#main">Back to top</a></div></div>
<dialog id="enquiry" aria-labelledby="enquiry-title"><button class="close" data-close aria-label="Close">×</button><h2 id="enquiry-title">Tell us about the part</h2>${form('pop')}</dialog>
<script src="site.js"></script></body></html>`);
}

const machines = [['CNC coiling', 'Forms round wire into compression, conical and barrel springs.'], ['Torsion and extension winding', 'Winds the body and shapes legs or hooks in one setup.'], ['Wire bending', 'Multi-axis bending for flat and three-dimensional forms.'], ['Stress relieving', 'Controlled heating that settles the wire after forming.'], ['End grinding', 'Squares the ends so a spring sits flat under load.'], ['Load testing', 'Checks force at the working heights on your drawing.']];
const sectors = ['Automotive', 'Agriculture', 'Electrical', 'Medical devices', 'Furniture', 'Rail', 'Valves and pumps', 'Consumer goods'];

page('index', 'Springs and wire forms', `
${slider()}
<section><div class="in split"><div><h2>Made to a drawing, a sample or a sketch</h2><p>Some customers arrive with a toleranced drawing. Others bring a worn spring in a bag. Either is enough to begin.</p><p>We work through wire size, material and end style with you, make a first piece, and run the batch once you are happy with it.</p><p><a href="about.html">How we work</a></p></div><div class="panel"><h2>Ask for a quote</h2>${form('home')}</div></div></section>
<section class="tint"><div class="in"><h2>Four families of parts</h2><div class="carousel"><div class="track" tabindex="0" aria-label="Products">${products.map(p => `<a class="card slide-card" href="${p.slug}.html"><div class="art">${p.art}</div><h3>${p.name}</h3><p>${p.line}</p></a>`).join('')}</div><div class="ctl"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button><span class="dots"></span></div></div></div></section>
<section><div class="in"><h2>On the shop floor</h2><div class="carousel"><div class="track" tabindex="0" aria-label="Processes">${machines.map((m, i) => `<article class="slide"><div class="machine">${art.machine(i)}</div><h3>${m[0]}</h3><p>${m[1]}</p></article>`).join('')}</div><div class="ctl"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button><span class="dots"></span></div></div></div></section>
<section class="dark"><div class="in"><h2>Where the parts end up</h2><ul class="sectors">${sectors.map(s => `<li>${s}</li>`).join('')}</ul></div></section>
<section class="tint"><div class="in"><h2>Trusted by</h2><p>Sample logos for layout only. These are invented names, not real customers.</p><div class="carousel"><div class="track" tabindex="0" aria-label="Sample customer logos">${art.logos.map(l => `<div class="logo-card">${l}</div>`).join('')}</div><div class="ctl"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button><span class="dots"></span></div></div></div></section>`, 'Custom compression, extension and torsion springs and wire forms.');

page('about', 'About', intro('A workshop built around wire', 'We make parts that bend, push, pull and return, thousands of times over.') + `
<section><div class="in split"><div><h2>How a job runs</h2><ol class="steps"><li><strong>Brief.</strong> You share the load, the space and the surroundings.</li><li><strong>Design.</strong> We settle wire, coil count and ends.</li><li><strong>First piece.</strong> You test a sample in the real assembly.</li><li><strong>Batch.</strong> We run the quantity and check it against the approved sample.</li></ol></div>
<div><h2>What we care about</h2><ul><li>Plain answers about what will and will not work</li><li>Springs that hold their load over their life</li><li>Records that make a repeat order simple</li></ul></div></div></section>
<section class="tint"><div class="in"><h2>Company information</h2><table><tbody>${[['Business', 'Spring and wire-form manufacturing'], ['Products', products.map(p => p.name).join(', ')], ['Location', esc(c.address)], ['Hours', esc(c.hours)]].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table></div></section>`, 'How we design and make springs and wire forms.');

page('products', 'Products', intro('Products', 'Pick the way your part needs to move.') + `<section><div class="in">${cards()}</div></section>`, 'Compression, extension and torsion springs, and wire forms.');

const calc = `<section class="tint"><div class="in"><h2>Estimate a spring rate</h2><p>A starting point for round-wire compression springs. Confirm the final design with us.</p><form id="calc" class="calc">
${[['d', 'Wire diameter (mm)', 2], ['D', 'Mean coil diameter (mm)', 20], ['n', 'Active coils', 8]].map(([k, l, v]) => `<label>${l}<input name="${k}" type="number" min="0.1" step="0.1" value="${v}"></label>`).join('')}
<label>Material<select name="G"><option value="79300">Music wire</option><option value="69000">Stainless 302</option><option value="77200">Chrome silicon</option></select></label></form><output id="rate" for="calc"></output></div></section>`;
products.forEach(p => page(p.slug, p.name, intro(p.name, p.line) + `
<section><div class="in split"><div><div class="art big">${p.art}</div><p>${p.text}</p><table><tbody>${p.specs.map(s => `<tr><th scope="row">${s[0]}</th><td>${s[1]}</td></tr>`).join('')}</tbody></table></div><div class="panel"><h2>Ask about ${p.name.toLowerCase()}</h2>${form('prod')}</div></div></section>${p.slug === 'compression-springs' ? calc : ''}`, p.text));

page('infrastructure', 'Infrastructure', intro('Infrastructure', 'The processes that take wire from reel to finished part.') + `<section><div class="in list">${machines.map((m, i) => `<article><div class="machine">${art.machine(i)}</div><h2>${m[0]}</h2><p>${m[1]}</p></article>`).join('')}</div></section>`, 'Coiling, bending, heat treatment, grinding and testing.');

const shots = [['Eight-coil compression spring', art.compression(8, 28, 9)], ['Heavy compression spring', art.compression(5, 44, 18)], ['Fine-wire compression spring', art.compression(12, 19, 5)], ['Extension spring', art.extension()], ['Short extension spring', art.extension(6, 9)], ['Torsion spring', art.torsion()], ['Heavy torsion spring', art.torsion(4, 14)], ['Double-bend clip', art.wireform(1)], ['Triangular retainer', art.wireform(2)], ['Hook form', art.wireform(3)]];
page('gallery', 'Gallery', intro('Gallery', 'Illustrations of the shapes we make. Select one to enlarge it.') + `<section><div class="in shots">${shots.map(s => `<button class="shot" data-caption="${s[0]}">${s[1]}<span>${s[0]}</span></button>`).join('')}</div></section><dialog id="lightbox" aria-label="Enlarged illustration"><button class="close" data-close aria-label="Close">×</button><div></div><p></p></dialog>`, 'Spring and wire-form illustrations.');

page('contact', 'Contact', intro('Contact', 'Send a drawing, a sample or a question.') + `
<section><div class="in split"><div><h2>Visit or call</h2><p>${esc(c.address)}</p><p>${esc(c.phone)}<br>${esc(c.email)}<br>${esc(c.hours)}</p><p><a class="btn" href="https://www.openstreetmap.org/search?query=${encodeURIComponent(c.address)}" rel="noopener" target="_blank">Find us on a map</a></p></div><div class="panel"><h2>Write to us</h2>${form('contact')}</div></div></section><section class="tint"><div class="in"><h2>On the map</h2>${map}</div></section>`, 'Contact us about springs and wire forms.');
console.log('Built', fs.readdirSync(out).filter(f => f.endsWith('.html')).length, 'pages');
