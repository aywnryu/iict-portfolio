// Velvet curtains (closed during the intro, then they part) and twinkling sparkles

// ===== Things you can tweak =====
const PART_TIME = 1500;                      // ms the curtains take to open
const VELVET = ['#4a1620', '#7c2f3b', '#531B24', '#35101a'];
const GOLD = '#C9A24B';

(function () {
  const root = document.documentElement;
  const NS = 'http://www.w3.org/2000/svg';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let open = root.classList.contains('intro-on') ? 0 : 1;   // 0 = closed, 1 = open

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent?.appendChild(e);
    return e;
  }

  const stars = el('svg', { class: 'sparkles', 'aria-hidden': 'true' });
  const svg = el('svg', { class: 'curtains', 'aria-hidden': 'true' });
  document.body.prepend(stars, svg);

  const defs = el('defs', {}, svg);
  const velvet = el('linearGradient', { id: 'velvet', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 60, y2: 0, spreadMethod: 'repeat' }, defs);
  [0, .35, .68, .88, 1].forEach((at, i) => el('stop', { offset: at, 'stop-color': VELVET[i % 4] }, velvet));

  const cloth = { fill: 'url(#velvet)', stroke: GOLD, 'stroke-width': 2.5 };
  const left = el('path', cloth, svg);
  const rightGroup = el('g', {}, svg);
  const right = el('path', cloth, rightGroup);
  const ties = el('g', {}, svg);
  const valance = el('path', cloth, svg);

  const sideWidth = () => root.clientWidth < 700 ? 0 : Math.min(Math.max(root.clientWidth * .06, 44), 100);
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const mix = (a, b, t) => a + (b - a) * t;

  function draw() {
    const W = root.clientWidth;
    const H = Math.max(window.innerHeight, document.body.offsetHeight);
    const side = sideWidth();
    const logo = document.querySelector('.hero img').getBoundingClientRect();
    const tagline = document.querySelector('.hero p').offsetTop + document.querySelector('.hero p').offsetHeight;
    const t = ease(open);
    const slow = ease(Math.max(0, open * 1.25 - .25));      // the hem trails behind, like heavy cloth

    // closed: the two halves meet, leaving an opening around the title
    const h1 = tagline + mix(150, 24, t), tie = window.innerHeight * .64;
    const gone = side ? 0 : -30;
    const a = mix(Math.max(0, logo.left - 30), side ? side * 1.7 : gone, t);
    const b = mix(W / 2 + 1, side ? side * 1.05 : gone, t);
    const c = mix(W / 2 + 1, side ? side * .45 : gone, t);
    const d = mix(W / 2 + 1, side ? side * .95 : gone, slow);
    const y0 = mix(tagline - 30, -5, t);                    // closed: stay wide until below the tagline
    const path = `M-5 -5 L${a} -5 L${a} ${y0} C${a} ${y0 + mix(90, h1 * .7, t)} ${b} ${h1 - mix(90, h1 * .35, t)} ${b} ${h1}
      C${b} ${mix(h1, tie, .5)} ${c} ${mix(h1, tie, .7)} ${c} ${tie}
      C${c} ${mix(tie, H, .35)} ${d} ${mix(tie, H, .6)} ${d} ${H + 5} L-5 ${H + 5} Z`;
    left.setAttribute('d', path);
    right.setAttribute('d', path);
    rightGroup.setAttribute('transform', `translate(${W} 0) scale(-1 1)`);
    velvet.setAttribute('x2', mix(96, 38, t));              // folds bunch up as they open

    // gold tiebacks with tassels
    ties.replaceChildren();
    if (side) {
      for (const flip of [false, true]) {
        const g = el('g', flip ? { transform: `translate(${W} 0) scale(-1 1)` } : {}, ties);
        const x = side * .45;
        el('path', { d: `M0 ${tie - 16} Q${x * .7} ${tie + 14} ${x + 3} ${tie}`, fill: 'none', stroke: GOLD, 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
        el('circle', { cx: x + 3, cy: tie, r: 7, fill: GOLD }, g);
        el('path', { d: `M${x} ${tie + 6} L${x - 8} ${tie + 40} L${x + 15} ${tie + 40} L${x + 6} ${tie + 6} Z`, fill: GOLD }, g);
      }
      ties.style.opacity = Math.max(0, (open - .7) / .3);
    }

    // scalloped valance along the top
    const n = Math.max(4, Math.round(W / 120)), w = W / n;
    let v = `M-5 -5 H${W + 5} V14`;
    for (let i = n; i > 0; i--) v += ` Q${w * (i - .5)} 40 ${w * (i - 1)} 14`;
    valance.setAttribute('d', v + ' Z');
  }

  // little four-pointed stars beside the title and along the bottom
  function sparkle() {
    stars.replaceChildren();
    const W = root.clientWidth, H = window.innerHeight, side = sideWidth();
    // [distance in from the curtain, height on screen, size]  mirrored on both sides
    const spots = side
      ? [[.04, .12, 13], [.13, .22, 7], [.08, .33, 9], [.19, .09, 8], [.03, .84, 8], [.12, .91, 11]]
      : [[.02, .07, 6], [.05, .2, 5]];
    spots.forEach(([dx, fy, r], i) => {
      for (const flip of [false, true]) {
        const x = side * 1.2 + dx * W, y = fy * H + (flip ? 16 : 0);
        const g = el('g', { transform: `translate(${flip ? W - x : x} ${y})` }, stars);
        const s = el('path', { d: `M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r}Z`, fill: GOLD, class: 'star' }, g);
        s.style.animationDelay = `${(i * .7 + (flip ? 1.3 : 0)) % 3.2}s`;
      }
    });
  }

  function part() {
    if (calm) { open = 1; draw(); return; }
    const start = performance.now();
    (function step(now) {
      open = Math.min(1, Math.max(0, (now - start) / PART_TIME));
      draw();
      if (open < 1) requestAnimationFrame(step);
    })(start);
  }

  const redraw = () => { draw(); sparkle(); };
  root.style.setProperty('--side', sideWidth() + 'px');
  window.addEventListener('resize', () => { root.style.setProperty('--side', sideWidth() + 'px'); redraw(); });
  window.addEventListener('load', redraw);
  new ResizeObserver(redraw).observe(document.body);
  document.fonts?.ready.then(redraw);
  document.addEventListener('introdone', () => setTimeout(part, 200), { once: true });
  redraw();
})();
