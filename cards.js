// Sizes the card table, then deals the cards from the bottom centre of the screen

// ===== Things you can tweak =====
const WAIT_AFTER_INTRO = 2200; // ms after the intro: curtains part first, then the deal
const DEAL_GAP = 160;          // ms between one card and the next
const DEAL_TIME = 800;         // ms each card takes to fly

const root = document.documentElement;
const items = [...document.querySelectorAll('.deck li')];
let dealt = !root.classList.contains('waiting-deal');

// pick one row of 6 or two rows of 3, whichever makes the cards bigger
function layout() {
  const vw = root.clientWidth, vh = window.innerHeight;
  let cols = 2, w = Math.min((vw - 56) / 2, 220);
  const side = parseFloat(root.style.getPropertyValue('--side')) || 0;
  if (vw >= 700) {
    const top = document.querySelector('main').offsetTop;
    const availH = vh - top - 144;                // leave room for the button and footer
    w = 0;
    for (const c of [6, 3]) {
      const rows = 6 / c, gap = 24;
      const byWidth = (Math.min(vw - 2 * side - 48, 1500) - (c - 1) * gap) / c;
      const byHeight = ((availH - (rows - 1) * gap) / rows - 46) * 600 / 840;
      const fit = Math.min(byWidth, byHeight, 260);
      if (fit > w) { w = fit; cols = c; }
    }
    if (w < 130) cols = 3;                        // too small in one row or short screen: two rows, scroll a bit
    w = Math.max(w, 140);
  }
  root.style.setProperty('--cols', cols);
  root.style.setProperty('--card-w', Math.floor(w) + 'px');
}

// move every card onto one stack, held at the bottom centre
function stack() {
  items.forEach((li, i) => {
    li.style.transition = 'none';
    li.style.transform = '';
    const r = li.querySelector('.card').getBoundingClientRect();
    const spread = i - (items.length - 1) / 2;
    const x = root.clientWidth / 2 + spread * 9 - (r.left + r.width / 2);
    const y = window.innerHeight - r.height * 0.45 + Math.abs(spread) * 5 - (r.top + window.scrollY + r.height / 2);
    li.style.transform = `translate(${x}px, ${y}px) rotate(${spread * 6}deg)`;
    li.style.zIndex = items.length - i;           // card 1 sits on top
  });
}

function deal() {
  if (dealt) return;
  dealt = true;
  items.forEach((li, i) => {
    li.style.transition = `transform ${DEAL_TIME}ms cubic-bezier(.22,.85,.25,1) ${i * DEAL_GAP}ms`;
    li.style.transform = '';
  });
  setTimeout(() => {
    root.classList.remove('waiting-deal');
    items.forEach(li => { li.style.transition = ''; li.style.zIndex = ''; });
  }, DEAL_TIME + DEAL_GAP * (items.length - 1) + 50);
}

layout();
if (!dealt) {
  stack();
  if (root.classList.contains('intro-on')) {
    document.addEventListener('introdone', () => setTimeout(deal, WAIT_AFTER_INTRO), { once: true });
  } else {
    setTimeout(deal, 500);                        // returning visitor: no intro to wait for
  }
}
window.addEventListener('resize', () => { layout(); if (!dealt) stack(); });
document.fonts?.ready.then(() => { layout(); if (!dealt) stack(); });

// touch screens have no hover: first tap flips the card, second tap opens it
const cards = [...document.querySelectorAll('.card')];
if (matchMedia('(hover: none)').matches) {
  cards.forEach(card => card.addEventListener('click', e => {
    if (card.classList.contains('flipped')) return;
    e.preventDefault();
    cards.forEach(c => c.classList.toggle('flipped', c === card));
  }));
}
// reveal / hide every card, rippling across the table like a dealer turning a spread
const reveal = document.querySelector('.reveal');
function showAll(show) {
  cards.forEach((card, i) => {
    card.style.setProperty('--delay', i * 90 + 'ms');
    card.classList.toggle('flipped', show);
  });
  reveal.textContent = show ? 'Hide all' : 'Reveal all';
  reveal.setAttribute('aria-pressed', show);
  setTimeout(() => cards.forEach(c => c.style.removeProperty('--delay')), 90 * cards.length + 650);
}
reveal.addEventListener('click', () => showAll(reveal.getAttribute('aria-pressed') !== 'true'));
window.addEventListener('pageshow', () => showAll(false));

document.querySelector('.replay').addEventListener('click', () => {
  try { sessionStorage.removeItem('introSeen'); } catch (e) {}
  location.reload();
});
