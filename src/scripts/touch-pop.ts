// Touch screens have no hover, so `.pop` cards would never pop on a phone.
// Here a tap gives the touched card the same light pop-up as a mouse hover
// (the `is-touched` class in global.css). It shows as soon as the finger is
// down, stays after a tap like a hover would, and clears when another spot is
// touched. A touch that turns into a scroll drops it straight away, so swiping
// past the cards never leaves one stuck up.

const MOVE_LIMIT = 10; // px a finger can drift and still count as a tap

let active: HTMLElement | null = null;
let startX = 0;
let startY = 0;
let pressing = false;

const clear = () => {
  active?.classList.remove('is-touched');
  active = null;
  pressing = false;
};

document.addEventListener(
  'pointerdown',
  (e) => {
    if (e.pointerType === 'mouse') return;
    const card = (e.target as Element | null)?.closest<HTMLElement>('.pop') ?? null;
    if (card !== active) clear();
    if (!card) return;
    active = card;
    pressing = true;
    startX = e.clientX;
    startY = e.clientY;
    card.classList.add('is-touched');
  },
  { passive: true },
);

document.addEventListener(
  'pointermove',
  (e) => {
    if (!pressing || e.pointerType === 'mouse') return;
    if (Math.abs(e.clientX - startX) > MOVE_LIMIT || Math.abs(e.clientY - startY) > MOVE_LIMIT) clear();
  },
  { passive: true },
);

// The browser cancels the pointer when a touch becomes a scroll.
document.addEventListener('pointercancel', clear, { passive: true });

document.addEventListener(
  'pointerup',
  () => {
    pressing = false;
  },
  { passive: true },
);

// Back/forward cache: a card tapped before leaving the page shouldn't still be
// up when the person comes back.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) clear();
});
