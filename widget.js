/*!
 * MB Soft: badge for client website footers.
 * Usage and options: https://www.mbsoft.pl/widget.html
 *
 * <mbsoft-badge><a href="https://www.mbsoft.pl/" target="_blank" rel="nofollow noopener">Realizacja: MB Soft</a></mbsoft-badge>
 * <script src="https://www.mbsoft.pl/widget.js" async></script>
 *
 * The plain link inside the element stays in place whenever this script cannot run.
 * No cookies, no tracking, no further requests.
 */
(() => {
  if (!window.customElements || customElements.get('mbsoft-badge')) return;

  const HOME = 'https://www.mbsoft.pl/';
  const LABELS = { pl: 'Realizacja', en: 'Made by' };
  const NEW_TAB = { pl: 'otwiera si\u0119 w nowej karcie', en: 'opens in a new tab' };
  const THEMES = ['light', 'dark', 'white', 'black'];

  // Letters of "MB Soft" from assets/brand/logo-on-light.svg
  const WORD = [
    'M716.9 120L754.2 120L754.2 285L721.1 285L721.1 177.7L676.9 285L651.8 285L607.4 177.7L607.4 285L574.3 285L574.3 120L611.9 120L664.4 242.7L716.9 120Z',
    'M880.4 200.4Q894.4 203.0 903.4 214.3Q912.3 225.7 912.3 240.3L912.3 240.3Q912.3 253.6 905.8 263.6Q899.3 273.7 887.1 279.3Q874.8 285 858.0 285L858.0 285L786.8 285L786.8 120L854.9 120Q871.7 120 883.9 125.4Q896.0 130.9 902.3 140.6Q908.6 150.3 908.6 162.6L908.6 162.6Q908.6 177.0 900.9 186.7Q893.2 196.4 880.4 200.4L880.4 200.4ZM819.9 146.7L819.9 188.1L850.2 188.1Q862.0 188.1 868.4 182.8Q874.8 177.4 874.8 167.5L874.8 167.5Q874.8 157.6 868.4 152.1Q862.0 146.7 850.2 146.7L850.2 146.7L819.9 146.7ZM853.3 258.1Q865.3 258.1 872.0 252.4Q878.8 246.7 878.8 236.3L878.8 236.3Q878.8 225.7 871.7 219.6Q864.6 213.6 852.5 213.6L852.5 213.6L819.9 213.6L819.9 258.1L853.3 258.1Z',
    'M1052.1 286.7Q1034.8 286.7 1021.0 280.7Q1007.1 274.8 999.1 263.7Q991.1 252.6 990.8 237.5L990.8 237.5L1026.3 237.5Q1027.0 247.7 1033.5 253.6Q1040.0 259.5 1051.3 259.5L1051.3 259.5Q1062.9 259.5 1069.5 253.9Q1076.2 248.4 1076.2 239.4L1076.2 239.4Q1076.2 232.0 1071.7 227.3Q1067.2 222.6 1060.4 219.9Q1053.7 217.2 1041.9 213.8L1041.9 213.8Q1025.8 209.1 1015.8 204.5Q1005.7 199.9 998.5 190.6Q991.3 181.2 991.3 165.6L991.3 165.6Q991.3 151.0 998.6 140.1Q1006.0 129.2 1019.2 123.4Q1032.4 117.6 1049.5 117.6L1049.5 117.6Q1075.0 117.6 1090.9 130.0Q1106.9 142.5 1108.6 164.7L1108.6 164.7L1072.1 164.7Q1071.7 156.2 1064.9 150.6Q1058.2 145.1 1047.1 145.1L1047.1 145.1Q1037.4 145.1 1031.6 150.0Q1025.8 155.0 1025.8 164.4L1025.8 164.4Q1025.8 171.1 1030.2 175.4Q1034.6 179.8 1041.1 182.5Q1047.6 185.2 1059.4 188.8L1059.4 188.8Q1075.5 193.5 1085.6 198.2Q1095.8 203.0 1103.1 212.4Q1110.4 221.9 1110.4 237.2L1110.4 237.2Q1110.4 250.5 1103.6 261.8Q1096.7 273.2 1083.5 279.9Q1070.3 286.7 1052.1 286.7L1052.1 286.7Z',
    'M1197.2 287.1Q1178.3 287.1 1163.2 278.7Q1148.0 270.3 1139.4 255.0Q1130.8 239.6 1130.8 219.5L1130.8 219.5Q1130.8 199.4 1139.6 184.1Q1148.5 168.7 1163.9 160.3Q1179.2 151.9 1198.1 151.9L1198.1 151.9Q1217.1 151.9 1232.4 160.3Q1247.8 168.7 1256.6 184.1Q1265.5 199.4 1265.5 219.5L1265.5 219.5Q1265.5 239.6 1256.4 255.0Q1247.3 270.3 1231.8 278.7Q1216.3 287.1 1197.2 287.1L1197.2 287.1ZM1197.2 258.3Q1206.2 258.3 1214.1 253.9Q1222.0 249.5 1226.7 240.8Q1231.5 232.0 1231.5 219.5L1231.5 219.5Q1231.5 200.8 1221.7 190.8Q1211.9 180.8 1197.7 180.8L1197.7 180.8Q1183.5 180.8 1173.9 190.8Q1164.3 200.8 1164.3 219.5L1164.3 219.5Q1164.3 238.2 1173.7 248.2Q1183.0 258.3 1197.2 258.3L1197.2 258.3Z',
    'M1349.9 154.0L1349.9 181.2L1327.0 181.2L1327.0 285L1293.4 285L1293.4 181.2L1278.5 181.2L1278.5 154.0L1293.4 154.0L1293.4 147.4Q1293.4 123.3 1307.1 112.0Q1320.8 100.6 1348.5 101.3L1348.5 101.3L1348.5 129.2Q1336.4 129.0 1331.7 133.2Q1327.0 137.5 1327.0 148.6L1327.0 148.6L1327.0 154.0L1349.9 154.0Z',
    'M1439.3 181.2L1409.9 181.2L1409.9 244.6Q1409.9 251.2 1413.1 254.2Q1416.3 257.1 1423.9 257.1L1423.9 257.1L1439.3 257.1L1439.3 285L1418.5 285Q1376.6 285 1376.6 244.3L1376.6 244.3L1376.6 181.2L1361.0 181.2L1361.0 154.0L1376.6 154.0L1376.6 121.7L1409.9 121.7L1409.9 154.0L1439.3 154.0L1439.3 181.2Z'
  ];

  // How many letters to skip, where to put the rest, and the logo width. The ribbon already reads
  // as "MB", so by default only "Soft" follows it, enlarged and standing on the ribbon's baseline.
  const VARIANTS = {
    short: { skip: 2, x: -740, y: -39.5, scale: 1.3, width: 1113 },
    full: { skip: 0, x: 0, y: 0, scale: 1, width: 1424.8 },
    mark: { skip: WORD.length, width: 474 },
  };

  // Each ribbon segment: mask id, mask strokes (drawn during the animation), filled shapes
  const RIBBON = [
    ['stem', [['M53 345V90', 66]], [['a', 'M30 100L76 140V262C76 296 58 319 30 331Z']]],
    ['fold', [['M18 97H60L140 210', 66]], [['b', 'M30 74H56Q77.2 74 90 91L127 140.3C143 162 138 188 121.6 210L76 149C64 133 49 123 30 119Z']]],
    ['leg', [['M152 238L288 56', 56], ['M271 70V345', 50]], [['c', 'M223.7 103.4A38.5 38.5 0 0 1 293 126.5V331C262 319 247 296 247 268V149L187 229A23 23 0 0 1 150.2 201.4Z']]],
    ['low', [['M404 202.5H420A52.75 52.75 0 0 1 420 308H290', 66]], [
      ['e', 'M412 179.5H420.25A75.75 75.75 0 0 1 420.25 331H304V285H420.25A29.75 29.75 0 0 0 420.25 225.5H412Z'],
      ['f', 'M304 285H420.25Q468 281 496 254V255.25A75.75 75.75 0 0 1 420.25 331H304Z'],
    ]],
    ['up', [['M255 97H412A52.75 52.75 0 0 1 412 202.5H290', 66]], [['d', 'M268 74H412.25A75.75 75.75 0 0 1 412.25 225.5H327Q304 225.5 304 202.5V179.5H412.25A29.75 29.75 0 0 0 412.25 120H303.6A49.5 49.5 0 0 0 268 78.9Z']]],
  ];

  // Gradient: x1, y1, x2, y2, three evenly spaced colours
  const GRADIENTS = {
    a: [0, 110, 0, 331, '#142C8C', '#2446D8', '#2E5CFF'],
    b: [30, 80, 135, 200, '#2FB4F5', '#2E6BFF', '#2A3FC4'],
    c: [165, 220, 293, 300, '#3F55F5', '#6440F2', '#7A35E8'],
    d: [268, 0, 488, 0, '#4A1FA8', '#8B2BE8', '#C92BF0'],
    e: [0, 185, 0, 275, '#C92BF0', '#A524DE', '#6A17A8'],
    f: [304, 0, 496, 0, '#5A22C2', '#8E32EC', '#DB45F0'],
  };

  const CSS = `
    :host { display: inline-block; vertical-align: middle; max-width: 100%; }
    :host([hidden]) { display: none; }
    a {
      --ink: #0F1123; --soft: #4A5068;
      display: inline-flex; align-items: center; gap: .6em; box-sizing: border-box;
      min-height: 32px; padding: 4px; margin: 0; border-radius: 6px;
      color: var(--soft); text-decoration: none; text-transform: none; text-indent: 0;
      font-size: 13px; font-style: normal; font-weight: 400; line-height: 1;
      letter-spacing: normal; word-spacing: normal; white-space: nowrap; cursor: pointer;
    }
    a[data-theme=dark] { --ink: #FFFFFF; --soft: #B4BACB; }
    a[data-theme=white] { --ink: #FFFFFF; --soft: #FFFFFF; }
    a[data-theme=black] { --ink: #0F1123; --soft: #0F1123; }
    a:hover { color: var(--ink); }
    a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
    .logo { position: relative; display: block; flex: none; }
    canvas { position: absolute; pointer-events: none; transition: opacity .2s .15s; }
    canvas.done { opacity: 0; }
    svg { display: block; height: var(--size, 22px); width: auto; overflow: visible; }
    .word { fill: var(--ink); transition: opacity .2s; }
    .dots .word { opacity: 0; }
    a[data-theme=white] .shape, a[data-theme=black] .shape { fill: var(--ink); }
    .waiting svg { opacity: 0; }

    ${RIBBON.map(([id]) => `.draw .${id} { mask: url(#m-${id}); }`).join(' ')}
    .stroke { fill: none; stroke: #fff; stroke-dasharray: 1 1; }
    .draw .stroke { animation: draw .45s cubic-bezier(.6,.05,.25,1) both; }
    .draw .s1 { animation-delay: .25s; } .draw .s2 { animation-delay: .45s; }
    .draw .s3 { animation-delay: .65s; } .draw .s4 { animation-delay: 1.15s; animation-duration: .5s; }
    .draw .s5 { animation-delay: .8s; }
    @keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
    @media print { .waiting svg, .dots .word { opacity: 1; } canvas { display: none; } }`;

  const logo = ({ skip, x, y, scale, width }) => {
    let stroke = 0;
    const masks = RIBBON.map(([id, strokes]) =>
      `<mask id="m-${id}" maskUnits="userSpaceOnUse" x="0" y="40" width="520" height="320">${strokes.map(([d, thickness]) =>
        `<path class="stroke s${stroke++}" pathLength="1" d="${d}" stroke-width="${thickness}"/>`).join('')}</mask>`).join('');
    const gradients = Object.entries(GRADIENTS).map(([id, [x1, y1, x2, y2, ...stops]]) =>
      `<linearGradient id="g-${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map((color, i) =>
        `<stop offset="${i / 2}" stop-color="${color}"/>`).join('')}</linearGradient>`).join('');
    const ribbon = RIBBON.map(([id, , shapes]) =>
      `<g class="${id}">${shapes.map(([fill, d]) => `<path class="shape" fill="url(#g-${fill})" d="${d}"/>`).join('')}</g>`).join('');
    const letters = WORD.slice(skip).map((d) => `<path d="${d}"/>`).join('');
    const word = letters && `<g class="word" transform="translate(${x} ${y}) scale(${scale})">${letters}</g>`;
    return `<svg viewBox="26 70 ${width} 265" aria-hidden="true" focusable="false"><defs>${gradients}${masks}</defs>${ribbon}${word}</svg>`;
  };

  // Reads any CSS colour (rgb, oklch, color()...) as [r, g, b, alpha] by painting one pixel
  let pixel;
  const readColor = (color) => {
    pixel = pixel || Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    pixel.clearRect(0, 0, 1, 1);
    pixel.fillStyle = 'rgba(0,0,0,0)';
    pixel.fillStyle = color;
    pixel.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = pixel.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };

  const luminance = ([r, g, b]) => {
    const [x, y, z] = [r, g, b].map((v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };

  // Dots that build the word, in the same manner as the ones on mbsoft.pl.
  // Coordinates are those of the logo's viewBox.
  const STEP = 11;
  const BLEED = 110;
  const VIOLET = [168, 48, 236];
  const samples = {};
  const samplePoints = (key, paths, { x, y, scale }) => {
    if (samples[key]) return samples[key];
    const canvas = Object.assign(document.createElement('canvas'), { width: 713, height: 133 });
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.setTransform(scale / 2, 0, 0, scale / 2, (x - 26) / 2, (y - 70) / 2);
    paths.forEach((d) => context.fill(new Path2D(d)));
    const { data } = context.getImageData(0, 0, 713, 133);
    const points = [];
    for (let row = 0, py = STEP / 2; py < 265; py += STEP * 0.866, row++) {
      for (let px = row % 2 ? STEP : STEP / 2; px < 1425; px += STEP) {
        if (data[((py >> 1) * 713 + (px >> 1)) * 4 + 3] > 110) points.push([px + 26, py + 70]);
      }
    }
    return (samples[key] = points);
  };

  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);

  // intro: dots leave the "B" of the ribbon and settle into the word; otherwise the word scatters and returns
  const dotPainter = (canvas, variant, name, intro) => {
    const targets = samplePoints(name, WORD.slice(variant.skip), variant);
    const ribbon = samplePoints('ribbon', RIBBON.slice(3).flatMap(([, , shapes]) => shapes.map(([, d]) => d)), { x: 0, y: 0, scale: 1 });
    const left = Math.min(...targets.map(([x]) => x));
    const span = Math.max(...targets.map(([x]) => x)) - left;
    const dots = targets.map(([x, y]) => {
      const random = Math.random();
      const [fromX, fromY] = intro ? ribbon[Math.floor(Math.random() * ribbon.length)] : [x, y];
      return { x, y, fromX, fromY, random, delay: ((x - left) / span) * 0.45 + random * 0.25, reach: intro ? 15 + random * 45 : 25 + random * 60 };
    });
    const context = canvas.getContext('2d');
    const unit = canvas.height / (265 + 2 * BLEED);

    return (progress, ink, accent) => {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(unit, 0, 0, unit, (BLEED - 26) * unit, (BLEED - 70) * unit);
      const byColor = {};
      for (const dot of dots) {
        const e = ease(clamp(progress * 1.7 - dot.delay));
        if (intro && !e) continue;
        const flight = Math.sin(e * Math.PI);
        const angle = dot.random * 6.283;
        const x = dot.fromX + (dot.x - dot.fromX) * e + Math.cos(angle + dot.y * 0.02) * flight * dot.reach;
        const y = dot.fromY + (dot.y - dot.fromY) * e + Math.sin(angle + dot.x * 0.02) * flight * dot.reach;
        const shade = Math.round((intro ? e : 1 - flight * 0.8) * 8);
        (byColor[shade] = byColor[shade] || []).push(x, y, STEP * 0.5 * (1 - flight * 0.3) * (intro ? Math.min(1, e * 12) : 1));
      }
      for (const shade in byColor) {
        const list = byColor[shade];
        context.fillStyle = `rgb(${accent.map((v, i) => Math.round(v + (ink[i] - v) * (shade / 8)))})`;
        context.beginPath();
        for (let i = 0; i < list.length; i += 3) {
          context.moveTo(list[i] + list[i + 2], list[i + 1]);
          context.arc(list[i], list[i + 1], list[i + 2], 0, 6.2832);
        }
        context.fill();
      }
    };
  };

  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Full-colour logo on clearly light or dark backgrounds, one-colour logo on anything in between
  const detectTheme = (host) => {
    const lightText = luminance(readColor(getComputedStyle(host).color)) > 0.4;
    for (let node = host; node; node = node.assignedSlot || node.parentNode || node.host) {
      if (node.nodeType !== 1) continue;
      const style = getComputedStyle(node);
      if (style.backgroundImage !== 'none') return lightText ? 'white' : 'black';
      const background = readColor(style.backgroundColor);
      if (background[3] < 0.5) continue;
      const l = luminance(background);
      if (l > 0.55) return 'light';
      if (l < 0.03) return 'dark';
      return l > 0.18 ? 'black' : 'white';
    }
    return lightText ? 'dark' : 'light';
  };

  const badges = new Set();
  const refreshAll = () => badges.forEach((badge) => badge.applyTheme());
  let watching = false;
  const watchPage = () => {
    if (watching) return;
    watching = true;
    let timer;
    // The second pass catches backgrounds that fade during a theme switch
    const refresh = () => { refreshAll(); clearTimeout(timer); timer = setTimeout(refreshAll, 500); };
    addEventListener('load', refresh);
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', refresh);
    const observer = new MutationObserver(refresh);
    [document.documentElement, document.body].forEach((node) => node && observer.observe(node, {
      attributes: true, attributeFilter: ['class', 'style', 'data-theme', 'data-mode', 'data-bs-theme'],
    }));
  };

  class MBSoftBadge extends HTMLElement {
    static get observedAttributes() { return ['theme', 'variant', 'label', 'size', 'lang']; }

    connectedCallback() {
      badges.add(this);
      watchPage();
      if (!this.shadowRoot) this.build();
      this.render();
      if (!this.shown && window.IntersectionObserver && !reducedMotion()) this.link.classList.add('waiting', 'dots');
      const start = () => {
        if (this.isConnected && this.link.classList.contains('waiting')) this.waitUntilSeen();
      };
      if (document.readyState !== 'loading') return start();
      // While the page is still being parsed, the link inside may not exist yet
      document.addEventListener('DOMContentLoaded', () => { this.render(); start(); }, { once: true });
    }

    disconnectedCallback() {
      badges.delete(this);
      this.seen?.disconnect();
      cancelAnimationFrame(this.frame);
    }

    attributeChangedCallback() {
      if (this.isConnected && this.shadowRoot) this.render();
    }

    build() {
      const root = this.attachShadow({ mode: 'open' });
      // Constructed stylesheets also work on sites whose CSP forbids inline styles
      try {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(CSS);
        root.adoptedStyleSheets = [sheet];
      } catch {
        root.appendChild(document.createElement('style')).textContent = CSS;
      }
      this.link = root.appendChild(document.createElement('a'));
      this.link.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') this.play(false); });
      this.link.addEventListener('animationend', (event) => {
        if (event.target.matches('.s4')) this.link.classList.remove('draw');
      });
    }

    render() {
      const lang = (this.closest('[lang]')?.lang || 'pl').toLowerCase().startsWith('pl') ? 'pl' : 'en';
      const source = this.querySelector('a[href]');
      const label = this.getAttribute('label') ?? LABELS[lang];
      const target = source ? source.target : '_blank';
      const link = this.link;

      link.href = source ? source.href : HOME;
      link.target = target;
      link.rel = source ? source.rel : 'nofollow noopener';
      link.setAttribute('aria-label', `${label ? `${label} ` : ''}MB Soft${target === '_blank' ? ` (${NEW_TAB[lang]})` : ''}`);

      const size = parseFloat(this.getAttribute('size'));
      if (size) this.style.setProperty('--size', `${Math.min(64, Math.max(14, size))}px`);
      else this.style.removeProperty('--size');

      const variant = this.getAttribute('variant');
      this.variant = VARIANTS[variant] ? variant : 'short';
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      link.classList.remove('draw');
      if (!link.classList.contains('waiting')) link.classList.remove('dots');
      link.innerHTML = `<span class="logo">${logo(VARIANTS[this.variant])}</span>`;
      if (label) {
        const text = document.createElement('span');
        text.textContent = label;
        link.prepend(text);
      }
      this.applyTheme();
    }

    applyTheme() {
      const theme = this.getAttribute('theme');
      this.link.dataset.theme = THEMES.includes(theme) ? theme : detectTheme(this);
    }

    waitUntilSeen() {
      this.seen?.disconnect();
      this.seen = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        this.seen.disconnect();
        this.shown = true;
        this.applyTheme();
        this.link.classList.remove('waiting');
        this.play(true);
      }, { threshold: 0.1 });
      this.seen.observe(this);
    }

    play(intro) {
      const { link } = this;
      if (this.frame || link.matches('.draw, .waiting') || reducedMotion()) {
        if (intro) link.classList.remove('dots');
        return;
      }
      link.classList.add('draw');
      if (this.variant !== 'mark') this.playDots(intro);
    }

    playDots(intro) {
      const { link } = this;
      const box = link.querySelector('.logo');
      const unit = box.offsetHeight / 265;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const variant = VARIANTS[this.variant];
      const width = (variant.width + 2 * BLEED) * unit;
      const height = (265 + 2 * BLEED) * unit;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      Object.assign(canvas.style, { left: `${-BLEED * unit}px`, top: `${-BLEED * unit}px`, width: `${width}px`, height: `${height}px` });

      const paintDots = dotPainter(canvas, variant, this.variant, intro);
      let theme, ink;
      const paint = (progress) => {
        // The page may switch themes while the dots are in flight
        if (theme !== link.dataset.theme) {
          theme = link.dataset.theme;
          ink = readColor(getComputedStyle(link.querySelector('.word')).fill).slice(0, 3);
        }
        paintDots(progress, ink, theme === 'white' || theme === 'black' ? ink : VIOLET);
      };
      const delay = intro ? 850 : 0;
      const duration = intro ? 1700 : 1400;
      let begin;
      const tick = (now) => {
        begin = begin ?? now;
        const elapsed = now - begin - delay;
        paint(clamp(elapsed / duration));
        if (elapsed >= duration) {
          // Hand over to the sharp vector letters
          link.classList.remove('dots');
          canvas.className = 'done';
        }
        if (elapsed >= duration + 400) {
          canvas.remove();
          this.frame = 0;
        } else {
          this.frame = requestAnimationFrame(tick);
        }
      };
      paint(0);
      box.append(canvas);
      link.classList.add('dots');
      this.frame = requestAnimationFrame(tick);
    }
  }

  customElements.define('mbsoft-badge', MBSoftBadge);
})();
