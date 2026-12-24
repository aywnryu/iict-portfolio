// Spotlight opening: search -> gather -> squeeze -> burst into the homepage

// ===== Things you can tweak =====
const DARK = [83, 27, 36];    // #531B24, the darkest wine in the palette
const STAGE = '#E7D8C3';      // what the light falls on (same as the page)
const SEARCH_END = 3.8;       // seconds: lights wander
const GATHER_END = 4.9;       // lights meet in the middle
const HOLD_END = 5.5;         // pause on the full logo
const SQUEEZE_END = 5.85;     // circle shrinks a little
const BURST_END = 7.1;        // circle rushes toward us, logo settles into place

let logo, shade, startTime = null, finished = false;

function preload() {
  if (document.documentElement.classList.contains('no-intro')) return;
  logo = loadImage('images/logo.png', undefined, endIntro);
}

function setup() {
  if (!logo) { noLoop(); return; }
  const c = createCanvas(windowWidth, windowHeight);
  c.parent('intro');
  shade = createGraphics(windowWidth, windowHeight);
  document.getElementById('intro').classList.add('playing');
  window.scrollTo(0, 0);
}

function draw() {
  if (!logo || finished) return;
  if (startTime === null) startTime = millis();
  const t = (millis() - startTime) / 1000;
  if (t >= BURST_END) { endIntro(); return; }

  const logoW = min(width * 0.94, 860, height * 1.3);
  const logoH = logoW * logo.height / logo.width;
  const cx = width / 2, cy = height / 2;

  const small = max(logoW * 0.16, 70);   // wandering light
  const full = logoW * 0.53;             // just big enough for the whole logo

  // the stage and logo (they fade away during the burst, revealing the page)
  const burst = constrain((t - SQUEEZE_END) / (BURST_END - SQUEEZE_END), 0, 1);
  clear();
  push();
  drawingContext.globalAlpha = 1 - constrain((burst - 0.65) / 0.35, 0, 1);
  background(STAGE);
  pop();
  imageMode(CENTER);
  if (burst === 0) image(logo, cx, cy, logoW, logoH);   // hidden in the dark until lit

  // the darkness, with holes cut out for the lights
  shade.clear();
  shade.background(DARK[0], DARK[1], DARK[2], 255 * (1 - constrain((burst - 0.7) / 0.3, 0, 1)));

  if (t < GATHER_END) {
    const g = constrain((t - SEARCH_END) / (GATHER_END - SEARCH_END), 0, 1);
    const meet = easeInOut(constrain(g / 0.7, 0, 1));              // first the lights find each other...
    const bloom = easeInOut(constrain((g - 0.3) / 0.7, 0, 1));     // ...then the pool of light widens
    // thin each light as they overlap, so three stacked look exactly like one
    const strength = lerp(1, 1 / 3, meet);
    for (let i = 0; i < 3; i++) {
      const on = t - (0.4 + i * 0.45);        // lights switch on one by one
      if (on < 0) continue;
      if (on < 0.35 && floor(on * 20) % 2 === 1) continue;  // flicker
      // each light sweeps along its own looping path
      const x = cx + sin(t * (1.7 + i * 0.45) + i * 2.1) * logoW * 0.44;
      const y = cy + sin(t * (2.6 - i * 0.35) + i * 4.0) * logoH * 0.55;
      spotlight(lerp(x, cx, meet), lerp(y, cy, meet), lerp(small, full, bloom), strength);
    }
  } else {
    let r = full;
    if (t > HOLD_END) r = lerp(full, full * 0.85, easeInOut(constrain((t - HOLD_END) / (SQUEEZE_END - HOLD_END), 0, 1)));
    if (burst > 0) r = lerp(full * 0.85, dist(0, 0, width, height) * 0.85, burst * burst * burst);
    spotlight(cx, cy, r);
  }

  imageMode(CORNER);
  image(shade, 0, 0);

  // during the burst the logo stays on top and shrinks into the homepage logo
  if (burst > 0) {
    const home = document.querySelector('.hero img').getBoundingClientRect();
    const m = easeInOut(burst);
    const w = lerp(logoW, home.width, m);
    imageMode(CENTER);
    image(logo,
      lerp(cx, home.left + home.width / 2, m),
      lerp(cy, home.top + home.height / 2, m),
      w, w * logo.height / logo.width);
  }
}

// a circle of light with a soft edge (strength below 1 = a fainter rim)
function spotlight(x, y, r, strength = 1) {
  const ctx = shade.drawingContext;
  const inner = r * 0.82, outer = r * 1.08;
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  const g = ctx.createRadialGradient(x, y, inner, x, y, outer);
  for (let i = 0; i <= 10; i++) {
    const k = i / 10;
    g.addColorStop(k, `rgba(0,0,0,${1 - Math.pow(k, strength)})`);
  }
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, outer, 0, TWO_PI);
  ctx.fill();
  ctx.restore();
}

function easeInOut(x) { return x * x * (3 - 2 * x); }

function endIntro() {
  if (finished) return;
  finished = true;
  document.documentElement.classList.remove('intro-on');
  document.getElementById('intro')?.remove();
  try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
  document.dispatchEvent(new Event('introdone'));   // tells cards.js to deal
}

// click anywhere or press a key to skip
document.getElementById('intro').addEventListener('click', endIntro);
addEventListener('keydown', endIntro, { once: true });

function windowResized() {
  if (finished || !shade) return;
  resizeCanvas(windowWidth, windowHeight);
  shade.resizeCanvas(windowWidth, windowHeight);
}

// safety net: never leave a visitor stuck on a dark screen
setTimeout(() => { if (startTime === null) endIntro(); }, 6000);
