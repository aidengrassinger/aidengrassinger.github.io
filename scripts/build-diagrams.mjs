// Generates the data charts in public/diagrams from the numbers below.
// Run: node scripts/build-diagrams.mjs   (re-run after changing any data)
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../public/diagrams/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const C = {
  bg: '#0c1110', panel: '#121816', line: '#26302d', grid: '#1b2421',
  text: '#e7eeea', muted: '#8d9a95', green: '#34d399', greenDim: '#1f7a5c',
  blue: '#60a5fa', amber: '#fbbf24',
};
const FONT = "font-family=\"Inter, 'Segoe UI', system-ui, sans-serif\"";
const MONO = "font-family=\"'JetBrains Mono', Consolas, monospace\"";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function frame(w, h, title, sub, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">
<rect width="${w}" height="${h}" rx="18" fill="${C.bg}"/>
<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="17" fill="none" stroke="${C.line}"/>
<text x="48" y="64" ${FONT} font-size="30" font-weight="650" fill="${C.text}">${esc(title)}</text>
<text x="48" y="96" ${MONO} font-size="16" fill="${C.muted}">${esc(sub)}</text>
${body}
</svg>\n`;
}

// ---------- Beanbag launcher: dot plot of 10 trials per version ----------
{
  const v1 = [23.4, 24.8, 26.9, 25.8, 5.0, 17.0, 18.0, 20.0, 27.0, 21.0];
  const v2 = [45.8, 46.1, 50.0, 46.0, 46.0, 48.0, 45.3, 46.0, 46.0, 53.0];
  const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const W = 1200, H = 675, x0 = 200, x1 = 1130, max = 55;
  const sx = (v) => x0 + (v / max) * (x1 - x0);
  let g = '';
  for (let t = 0; t <= 55; t += 5) {
    g += `<line x1="${sx(t)}" y1="150" x2="${sx(t)}" y2="560" stroke="${C.grid}"/>`;
    g += `<text x="${sx(t)}" y="590" text-anchor="middle" ${MONO} font-size="15" fill="${C.muted}">${t}</text>`;
  }
  g += `<text x="${(x0 + x1) / 2}" y="625" text-anchor="middle" ${FONT} font-size="16" fill="${C.muted}">Launch distance (feet)</text>`;
  // goal line
  g += `<line x1="${sx(4)}" y1="140" x2="${sx(4)}" y2="560" stroke="${C.amber}" stroke-dasharray="6 6"/>`;
  g += `<text x="${sx(4) + 8}" y="160" ${MONO} font-size="14" fill="${C.amber}">goal 4 ft</text>`;
  const row = (data, y, color, label, note) => {
    const m = mean(data);
    let s = `<text x="48" y="${y + 6}" ${FONT} font-size="20" font-weight="600" fill="${C.text}">${label}</text>`;
    s += `<text x="48" y="${y + 32}" ${MONO} font-size="14" fill="${C.muted}">${note}</text>`;
    s += `<line x1="${sx(Math.min(...data))}" y1="${y}" x2="${sx(Math.max(...data))}" y2="${y}" stroke="${color}" stroke-opacity="0.35" stroke-width="10" stroke-linecap="round"/>`;
    const seen = {};
    for (const v of data) {
      const k = v.toFixed(1); seen[k] = (seen[k] || 0) + 1;
      const dy = (seen[k] - 1) * -16;
      s += `<circle cx="${sx(v).toFixed(1)}" cy="${y + dy}" r="7" fill="${color}" stroke="${C.bg}" stroke-width="2"/>`;
    }
    s += `<line x1="${sx(m)}" y1="${y - 46}" x2="${sx(m)}" y2="${y + 22}" stroke="${C.text}" stroke-width="2"/>`;
    s += `<text x="${sx(m)}" y="${y - 54}" text-anchor="middle" ${MONO} font-size="14" fill="${C.text}">mean ${m.toFixed(2)}</text>`;
    return s;
  };
  g += row(v1, 300, C.blue, 'Version 1', 'range 22.0 ft');
  g += row(v2, 470, C.green, 'Version 2', 'range 7.7 ft');
  writeFileSync(new URL('beanbag-results.svg', OUT), frame(W, H, 'Beanbag launcher: 10 trials per version', 'redesign = more tension + steadier base + fixed pull-back point', g));
}

// ---------- Neptune 4: tested limits vs. chosen settings ----------
{
  const W = 1200, H = 675;
  const groups = [
    { label: 'Speed (mm/s)', max: 800, bars: [
      { name: 'Tested, no skipped steps', v: 700, c: C.blue },
      { name: 'Config limit', v: 500, c: C.green },
    ] },
    { label: 'Acceleration (mm/s²)', max: 22000, bars: [
      { name: 'Tested, no skipped steps', v: 20000, c: C.blue },
      { name: 'New limit (infill, travel)', v: 10000, c: C.green },
      { name: 'Outer walls and tops', v: 3000, c: C.greenDim },
    ] },
    { label: 'Hotend flow (mm³/s)', max: 25, bars: [
      { name: 'Walls fail (PLA 220 °C)', v: 22, c: C.amber },
      { name: 'Slicer cap', v: 19, c: C.green },
    ] },
  ];
  let y = 150, g = '';
  const bx = 420, bw = 640;
  for (const grp of groups) {
    g += `<text x="48" y="${y + 4}" ${FONT} font-size="19" font-weight="600" fill="${C.text}">${esc(grp.label)}</text>`;
    y += 22;
    for (const b of grp.bars) {
      const w = (b.v / grp.max) * bw;
      g += `<text x="72" y="${y + 19}" ${FONT} font-size="15" fill="${C.muted}">${esc(b.name)}</text>`;
      g += `<rect x="${bx}" y="${y + 4}" width="${bw}" height="22" rx="5" fill="${C.grid}"/>`;
      g += `<rect x="${bx}" y="${y + 4}" width="${w.toFixed(1)}" height="22" rx="5" fill="${b.c}"/>`;
      g += `<text x="${bx + w + 10}" y="${y + 21}" ${MONO} font-size="15" fill="${C.text}">${b.v.toLocaleString('en-US')}</text>`;
      y += 34;
    }
    y += 26;
  }
  writeFileSync(new URL('printer-limits.svg', OUT), frame(W, H, 'Neptune 4: tested limits vs. what I run', 'the hotend, not the motors, sets the real ceiling', g));
}

console.log('diagrams written to public/diagrams/');
