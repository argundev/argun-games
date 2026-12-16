// Argun — the argun.dev mascot. ARGUN(mood, size, {float, cls}) -> SVG string.
// Moods: selam (wave), mutlu (happy), dusunuyor (thinking), saskin (surprised), sakin (calm).
(() => {
  const ink = '#121212', cream = '#FBEDE0', orange = '#FF4A1C';
  window.ARGUN = (mood = 'selam', size = 120, o = {}) => {
    const up = 'M86 6 C112 -4 122 -30 118 -54', down = 'M86 10 C108 18 112 34 104 46';
    const right = mood === 'selam' || mood === 'saskin' ? up : down;
    const left = mood === 'saskin' ? 'M-86 6 C-112 -4 -122 -30 -118 -54' : 'M-86 10 C-108 18 -112 34 -104 46';
    const p = mood === 'dusunuyor' ? { x: -8, y: -32, r: 17 } : mood === 'saskin' ? { x: 0, y: -22, r: 12 } : { x: 3, y: -20, r: 19 };
    const eye = mood === 'mutlu' ? `<path d="M-18 -18 Q0 -40 18 -18" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`
      : `<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${ink}"/><circle cx="${p.x + 7}" cy="${p.y - 8}" r="6" fill="${cream}"/>`;
    const mouth = mood === 'saskin' ? `<ellipse cx="0" cy="34" rx="9" ry="11" fill="${cream}"/>`
      : mood === 'dusunuyor' ? `<path d="M-14 28 L14 24" stroke="${cream}" stroke-width="6" stroke-linecap="round"/>`
      : mood === 'sakin' ? `<path d="M-14 26 L14 26" stroke="${cream}" stroke-width="6" stroke-linecap="round"/>`
      : `<path d="M-22 16 Q0 32 22 16" fill="none" stroke="${cream}" stroke-width="6" stroke-linecap="round"/>`;
    const think = mood === 'dusunuyor' ? `<g fill="${ink}"><circle cx="70" cy="-110" r="6"/><circle cx="90" cy="-126" r="9"/><circle cx="116" cy="-146" r="12"/></g>` : '';
    const cls = ['argun', 'mood-' + mood, o.float ? 'float' : '', o.cls || ''].filter(Boolean).join(' ');
    return `<svg class="${cls}" width="${size}" height="${Math.round(size * 280 / 270)}" viewBox="-135 -160 270 280" role="img" aria-label="Argun">`
      + `<ellipse class="shadow" cx="0" cy="98" rx="92" ry="11" fill="rgba(18,18,18,.16)"/><g class="body">`
      + `<path d="M-9 -92 C-15 -110 -11 -124 1 -130 C-3 -116 7 -106 7 -92 Z" fill="${ink}"/><circle class="tip" cx="3" cy="-133" r="12" fill="${orange}"/>`
      + `<path d="${left}" fill="none" stroke="${ink}" stroke-width="16" stroke-linecap="round"/>`
      + `<path class="${mood === 'selam' ? 'wave' : ''}" d="${right}" fill="none" stroke="${ink}" stroke-width="16" stroke-linecap="round"/>`
      + `<path d="M-75 90 C-100 90 -105 60 -93 20 C-81 -30 -55 -90 0 -95 C55 -90 81 -30 93 20 C105 60 100 90 75 90 C55 90 51 72 35 72 C19 72 17 90 0 90 C-17 90 -19 72 -35 72 C-51 72 -55 90 -75 90 Z" fill="${ink}"/>`
      + `<path d="M-97 42 L97 42" stroke="${cream}" stroke-width="5"/><circle cx="-97" cy="42" r="10" fill="${orange}"/><circle cx="97" cy="42" r="10" fill="${orange}"/>`
      + `<circle cx="0" cy="-22" r="40" fill="${cream}"/>${eye}${mouth}`
      + (mood === 'sakin' ? '' : `<ellipse cx="-56" cy="10" rx="11" ry="6" fill="${orange}"/><ellipse cx="56" cy="10" rx="11" ry="6" fill="${orange}"/>`)
      + `</g>${think}</svg>`;
  };
  // one hidden sprite with every mood, then <svg class="ag"><use href="#ag-mood"/></svg> anywhere (cheap for 100 cards)
  window.ARGUN_SPRITE = () => '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + ['selam', 'mutlu', 'saskin', 'dusunuyor', 'sakin'].map(m => {
    const svg = window.ARGUN(m, 270); return `<symbol id="ag-${m}" viewBox="-135 -160 270 280">${svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>'))}</symbol>`;
  }).join('') + '</svg>';
  window.ARGUN_USE = (m, cls = 'ag') => `<svg class="${cls}" viewBox="0 0 270 280" aria-hidden="true"><use href="#ag-${m}" width="270" height="280"/></svg>`;
  window.PAD_ICON = '<svg class="pad-ico" viewBox="0 0 64 64" aria-hidden="true"><path d="M30.5 21c-1.5-5-.5-9 3-11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="34.5" cy="8.5" r="5" fill="#FF4A1C"/><path d="M17 20h30c8 0 12.5 6 13.6 14.5l1.3 10.3c1 7.7-7.6 11.5-12.6 5.6L44 44H20l-5.3 6.4c-5 5.9-13.6 2.1-12.6-5.6l1.3-10.3C4.5 26 9 20 17 20z" fill="currentColor"/><path d="M15 29.5h4.5V25h5v4.5H29v5h-4.5V39h-5v-4.5H15z" fill="var(--bg)"/><circle cx="43" cy="29" r="3.6" fill="#FF4A1C"/><circle cx="50" cy="35" r="3.6" fill="var(--bg)"/></svg>';
})();
