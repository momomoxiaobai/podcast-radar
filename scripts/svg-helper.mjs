// Open Artifacts-style clean SVG diagram helper with automatic CJK/Latin text collision & margin QA.
// Follows types/podcast-digest/reference/diagram-forms.md conventions:
// - 760px wide canvas, warm cream #faf9f6 rounded card (rx=12) so it reads cleanly in both light & dark modes
// - Few words per diagram (<= ~130 CJK chars total), labels 2-8 CJK chars, title <= 22 CJK chars
// - Geometry carries the meaning; no text-box cards

export const PALETTE = {
  bg: '#faf9f6',
  ink: '#1f2a37',
  slate: '#5f6b7a',
  muted: '#94a3b8',
  pale: '#e6e9ed',
  line: '#cbd5e1',
  white: '#ffffff',
};

export const THEMES = {
  blue:   { main: '#1d5fa8', mid: '#4a90d9', tint: '#dbe9f8', accent: '#c2410c', warm: '#fbe3d6' },
  indigo: { main: '#3730a3', mid: '#6366f1', tint: '#e0e7ff', accent: '#c2410c', warm: '#ffedd5' },
  teal:   { main: '#0f766e', mid: '#14b8a6', tint: '#ccfbf1', accent: '#b45309', warm: '#fef3c7' },
  amber:  { main: '#b45309', mid: '#d97706', tint: '#fef3c7', accent: '#1d4ed8', warm: '#dbeafe' },
  emerald:{ main: '#15803d', mid: '#22c55e', tint: '#dcfce7', accent: '#be123c', warm: '#ffe4e6' },
  coral:  { main: '#c2410c', mid: '#ea580c', tint: '#ffedd5', accent: '#1d5fa8', warm: '#dbe9f8' },
  violet: { main: '#6d28d9', mid: '#8b5cf6', tint: '#ede9fe', accent: '#b45309', warm: '#fef3c7' },
};

export const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/'/g, '&#39;')
    .replace(/"/g, '&quot;');

export const n = (v) => +(+v).toFixed(1);

export function createFigure(h, ariaLabel, themeName = 'blue') {
  const T = typeof themeName === 'string' ? (THEMES[themeName] || THEMES.blue) : themeName;
  const o = [
    `<rect x='0' y='0' width='760' height='${h}' rx='12' fill='${PALETTE.bg}'/>`,
  ];
  const put = [];
  const warnings = [];

  const f = {
    T,
    P: PALETTE,
    warnings,
    raw: (s) => o.push(s),
    rect: (x, y, w, hh, { rx = 8, fill = PALETTE.white, stroke = '', sw = 1.5, opacity } = {}) =>
      o.push(
        `<rect x='${n(x)}' y='${n(y)}' width='${n(w)}' height='${n(hh)}' rx='${rx}' fill='${fill}'${
          stroke ? ` stroke='${stroke}' stroke-width='${sw}'` : ''
        }${opacity != null ? ` fill-opacity='${opacity}'` : ''}/>`
      ),
    text: (x, y, s, id, { size = 14, fill = PALETTE.ink, at = 'start', bold = false } = {}) => {
      const str = String(s);
      const w =
        [...str].reduce(
          (sum, c) =>
            sum +
            (c > '\u2e7f'
              ? 1.0
              : /[il.,:'|!() ]/.test(c)
              ? 0.34
              : /[A-ZmwMW%]/.test(c)
              ? 0.74
              : 0.56),
          0
        ) *
        size *
        1.05;
      const x1 = at === 'middle' ? x - w / 2 : at === 'end' ? x - w : x;
      const box = [x1, y - size * 0.86, x1 + w, y + size * 0.22, str];
      if (box[0] < 14 || box[2] > 746 || box[1] < 10 || y > h - 18) {
        warnings.push(`EDGE: "${str}" box=[${box.slice(0, 4).map(n).join(',')}] in 760x${h}`);
      }
      for (const b of put) {
        if (box[0] < b[2] && b[0] < box[2] && box[1] < b[3] && b[1] < box[3]) {
          warnings.push(`OVERLAP: "${str}" collides with "${b[4]}"`);
        }
      }
      put.push(box);
      o.push(
        `<text x='${n(x)}' y='${n(y)}' font-size='${size}' text-anchor='${at}'${
          bold ? " font-weight='700'" : ''
        } fill='${fill}' font-family="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', sans-serif" data-text-id='${esc(
          id
        )}'>${esc(str)}</text>`
      );
    },
    dot: (x, y, r, fill, stroke = '', w = 1.8) =>
      o.push(
        `<circle cx='${n(x)}' cy='${n(y)}' r='${n(r)}' fill='${fill}'${
          stroke ? ` stroke='${stroke}' stroke-width='${w}'` : ''
        }/>`
      ),
    line: (d, stroke, w = 2, { dash, fade } = {}) =>
      o.push(
        `<path d='${d}' fill='none' stroke='${stroke}' stroke-width='${w}' stroke-linecap='round' stroke-linejoin='round'${
          dash ? ` stroke-dasharray='${dash}'` : ''
        }${fade != null ? ` stroke-opacity='${fade}'` : ''}/>`
      ),
    fill: (d, color, stroke = '', w = 2, opacity) =>
      o.push(
        `<path d='${d}' fill='${color}'${
          stroke ? ` stroke='${stroke}' stroke-width='${w}' stroke-linejoin='round'` : ''
        }${opacity != null ? ` fill-opacity='${opacity}'` : ''}/>`
      ),
    arrow: (x1, y1, x2, y2, color, w = 2.2, dash) => {
      const a = Math.atan2(y2 - y1, x2 - x1);
      const k = Math.max(9, w * 2.5);
      const bx = x2 - k * Math.cos(a);
      const by = y2 - k * Math.sin(a);
      const px = -Math.sin(a) * k * 0.52;
      const py = Math.cos(a) * k * 0.52;
      f.line(`M${n(x1)} ${n(y1)}L${n(bx)} ${n(by)}`, color, w, { dash });
      f.fill(
        `M${n(x2)} ${n(y2)}L${n(bx + px)} ${n(by + py)}L${n(bx - px)} ${n(by - py)}Z`,
        color
      );
    },
    sweep: (cx, cy, r, fromDeg, toDeg, color, w = 4) => {
      const at = (deg, q = r) => [
        n(cx + q * Math.sin((deg * Math.PI) / 180)),
        n(cy - q * Math.cos((deg * Math.PI) / 180)),
      ];
      const k = Math.max(9, w * 1.55);
      const neck = toDeg - ((k * 1.35) / r) * 57.3;
      f.line(`M${at(fromDeg)}A${r} ${r} 0 ${neck - fromDeg > 180 ? 1 : 0} 1 ${at(neck)}`, color, w);
      f.fill(`M${at(toDeg)}L${at(neck, r + k * 0.78)}L${at(neck, r - k * 0.78)}Z`, color);
    },
    person: (x, y, color, s = 1) => {
      f.dot(x, y - 24 * s, 6.8 * s, color);
      f.fill(
        `M${n(x - 12.5 * s)} ${n(y)}C${n(x - 12.5 * s)} ${n(y - 19 * s)} ${n(x + 12.5 * s)} ${n(
          y - 19 * s
        )} ${n(x + 12.5 * s)} ${n(y)}Z`,
        color
      );
    },
    part: (name, draw) => {
      o.push(`<g data-anchor='${esc(name)}'>`);
      draw();
      o.push('</g>');
    },
    svg: () => {
      if (warnings.length) {
        console.warn(`[SVG QA WARNINGS for "${ariaLabel}"]:\n  - ` + warnings.join('\n  - '));
      }
      return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 760 ${h}' width='760' height='${h}' role='img' aria-label='${esc(
        ariaLabel
      )}'>${o.join('')}</svg>\n`;
    },
  };
  return f;
}

export const ring = (count, cx, cy, r) =>
  Array.from({ length: count }, (_, i) => {
    const a = (2 * Math.PI * i) / count;
    return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  });

export const polar = (cx, cy, r, deg) => [
  cx + r * Math.cos((deg * Math.PI) / 180),
  cy - r * Math.sin((deg * Math.PI) / 180),
];

export const curve = (x1, y1, x2, y2) =>
  `M${n(x1)} ${n(y1)}C${n((x1 + x2) / 2)} ${n(y1)} ${n((x1 + x2) / 2)} ${n(y2)} ${n(x2)} ${n(y2)}`;
