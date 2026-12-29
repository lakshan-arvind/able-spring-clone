// Original spring illustrations, generated as SVG.
const wrap = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const wire = (d, w = 9) => `<path d="${d}" stroke="var(--wire-edge)" stroke-width="${w + 3}"/><path d="${d}" stroke="var(--wire)" stroke-width="${w}"/><path d="${d}" stroke="var(--wire-hi)" stroke-width="${w / 4}"/>`;

// Coil around a vertical axis: back strands first, front strands on top.
function coil(cx, top, r, pitch, n, w) {
  let back = '', front = '';
  for (let i = 0; i < n; i++) {
    const y = top + i * pitch, h = pitch / 2, b = r * 0.28;
    front += wire(`M${cx - r} ${y} C${cx - r} ${y + b + h / 2} ${cx + r} ${y + b + h} ${cx + r} ${y + h}`, w);
    if (i < n - 1) back += wire(`M${cx + r} ${y + h} C${cx + r} ${y + h - b} ${cx - r} ${y + pitch - b - h / 2} ${cx - r} ${y + pitch}`, w);
  }
  return `<g opacity=".55">${back}</g>${front}`;
}
const compression = (n = 7, pitch = 30, w = 10) => wrap(300, 300, 'Compression spring illustration', coil(150, 150 - (n * pitch) / 2, 62, pitch, n, w));
const extension = (n = 11, w = 9) => {
  const top = 150 - n * 6.5, end = top + (n - 1) * 13 + 6.5;
  return wrap(300, 300, 'Extension spring illustration',
    wire(`M108 ${top} C108 ${top - 26} 150 ${top - 8} 150 ${top - 26} C190 ${top - 34} 184 ${top - 66} 150 ${top - 66} C128 ${top - 66} 120 ${top - 52} 122 ${top - 42}`, w) +
    wire(`M192 ${end} C192 ${end + 26} 150 ${end + 10} 150 ${end + 26} C110 ${end + 34} 116 ${end + 64} 150 ${end + 64} C172 ${end + 64} 180 ${end + 52} 178 ${end + 42}`, w) +
    coil(150, top, 42, 13, n, w));
};
const torsion = (n = 5, w = 10) => {
  const top = 105, end = top + (n - 1) * 18 + 9;
  return wrap(300, 300, 'Torsion spring illustration', wire(`M98 ${top} L40 40`, w) + wire(`M202 ${end} L262 262`, w) + coil(150, top, 52, 18, n, w));
};
const forms = [
  'M60 220 V110 A40 40 0 0 1 140 110 V190 A40 40 0 0 0 220 190 V70 H250',
  'M50 90 H190 A34 34 0 0 1 190 158 H110 A34 34 0 0 0 110 226 H250',
  'M150 50 L240 210 H60 L122 100',
  'M70 60 V200 A40 40 0 0 0 150 200 V120 A30 30 0 0 1 210 120 V240',
];
const wireform = (i = 0, w = 10) => wrap(300, 300, 'Wire form illustration', wire(forms[i % forms.length], w));
module.exports = { compression, extension, torsion, wireform };
