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

// Simplified machine drawings: a shared base plus the part that makes each one different.
const box = (x, y, w, h, fill, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const disc = (x, y, r, fill = 'var(--wire)') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="var(--wire-edge)" stroke-width="3"/>`;
const P = 'var(--plum)', A = 'var(--amber)', I = 'var(--ink)', M = 'var(--wire)';
const base = box(40, 170, 240, 50, P) + box(55, 220, 30, 12, I, 2) + box(235, 220, 30, 12, I, 2) + disc(258, 195, 7, A);
const machineParts = [
  ['CNC coiling machine', box(90, 60, 150, 110, A) + disc(125, 95, 17) + disc(125, 137, 17) + wire('M20 116 H165', 5) + wire('M165 116 C200 80 205 150 175 142 C155 134 190 100 212 126', 5)],
  ['Spring winding machine', box(55, 90, 55, 80, A) + box(220, 110, 40, 60, A) + box(105, 125, 120, 9, M, 3) + [0, 1, 2, 3, 4, 5].map(i => wire(`M${122 + i * 14} 110 L${130 + i * 14} 150`, 5)).join('')],
  ['Wire bending machine', box(60, 120, 90, 50, A) + disc(185, 125, 30) + disc(185, 125, 8, A) + disc(222, 88, 9, A) + wire('M20 95 H185 L245 40', 6)],
  ['Stress relieving oven', box(70, 45, 180, 125, A) + box(90, 65, 105, 85, I) + ['M105 130 q8 -14 0 -26 t0 -24', 'M142 130 q8 -14 0 -26 t0 -24', 'M178 130 q8 -14 0 -26 t0 -24'].map(d => `<path d="${d}" stroke="var(--amber)" stroke-width="6"/>`).join('') + disc(222, 80, 9) + disc(222, 110, 9)],
  ['End grinding machine', box(75, 50, 40, 120, A) + box(110, 60, 95, 20, A) + box(150, 80, 14, 25, M, 2) + box(110, 103, 94, 18, M, 4) + box(110, 150, 94, 18, M, 4) + [120, 146, 172].map(x => wire(`M${x} 128 h18 M${x} 136 h18 M${x} 144 h18`, 3)).join('')],
  ['Load testing machine', box(80, 35, 14, 135, M, 3) + box(196, 35, 14, 135, M, 3) + box(72, 28, 146, 20, A) + box(139, 48, 12, 24, M, 2) + box(112, 72, 66, 11, I, 3) + [0, 1, 2, 3, 4].map(i => wire(`M122 ${92 + i * 15} L168 ${98 + i * 15}`, 5)).join('') + disc(248, 135, 24, '#fff') + '<path d="M248 135 L260 122" stroke="var(--plum)" stroke-width="4"/>'],
];
const machine = i => wrap(320, 240, machineParts[i][0] + ' illustration', base + machineParts[i][1]);

// Invented sample marks. Replace with real customer logos only with their permission.
const sampleMarks = [
  ['Northlane', '<path d="M8 40 V12 L32 40 V12"/>'],
  ['Orbita', '<circle cx="20" cy="26" r="13"/><circle cx="33" cy="13" r="3"/>'],
  ['Trelliq', '<path d="M6 14 H34 M20 14 V40 M10 27 H30"/>'],
  ['Fernway', '<path d="M8 40 C8 18 20 10 34 10 C34 28 24 36 8 40 Z"/>'],
  ['Quadrel', '<path d="M20 8 L36 25 L20 42 L4 25 Z M20 18 L27 25 L20 32 L13 25 Z"/>'],
  ['Pumphaus', '<path d="M6 40 V22 L20 9 L34 22 V40 Z M20 40 V28"/>'],
];
const logo = i => wrap(200, 50, sampleMarks[i][0] + ' sample logo', `<g stroke="var(--plum)" stroke-width="4">${sampleMarks[i][1]}</g><text x="50" y="34" fill="var(--ink)" font-size="25" font-weight="700" font-family="Poppins,sans-serif">${sampleMarks[i][0]}</text>`);
const logos = sampleMarks.map((_, i) => logo(i));

module.exports = { compression, extension, torsion, wireform, machine, logos };
