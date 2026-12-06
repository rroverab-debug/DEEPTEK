// Site-wide scroll animations. Kept deliberately restrained: short fades,
// line reveals and a few scroll-linked effects. Everything here is skipped
// when the visitor prefers reduced motion, and the content is fully usable
// without it.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// On phones the address bar shows and hides while scrolling, which resizes the
// window. Recalculating every trigger each time made scrolling stutter.
ScrollTrigger.config({ ignoreMobileResize: true });

// Touch screens and small windows get lighter, time-based versions of the
// scroll-linked effects, so the browser does less work on every scroll frame.
const lite = window.matchMedia('(hover: none), (max-width: 63.99rem)').matches;

const root = document.documentElement;
const EASE = 'power3.out';

function lineReveals() {
  // The first screen ([data-intro]) is animated by CSS; see global.css.
  gsap.utils.toArray<HTMLElement>('[data-split]').filter((el) => !el.closest('[data-intro]')).forEach((el) => {
    const immediate = el.dataset.split === 'now';
    // Right-to-left (Arabic): SplitText breaks the line before the orange
    // highlighted word even when the heading fits on one line, so Arabic
    // headings rise in as one block and keep their natural line breaks.
    if (getComputedStyle(el).direction === 'rtl') {
      gsap.set(el, { visibility: 'visible' });
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: 'power4.out',
        delay: immediate ? 0.1 : 0,
        scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 95%', once: true },
      });
      return;
    }
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      aria: 'auto',
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 0.7,
          ease: 'power4.out',
          stagger: 0.05,
          delay: immediate ? 0.1 : 0,
          scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 95%', once: true },
        });
      },
    });
  });
}

function fades() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').filter((el) => !el.closest('[data-intro]')).forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: EASE,
        // Authored delays are for the hero; keep them short so nothing waits.
        delay: Number(el.dataset.delay ?? 0) * 0.5,
        scrollTrigger: { trigger: el, start: 'top 97%', once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
    gsap.fromTo(
      group.children,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: EASE,
        stagger: 0.04,
        // Hand the transform back to CSS once in, so card hover lifts work.
        clearProps: 'transform',
        scrollTrigger: { trigger: group, start: 'top 95%', once: true },
      },
    );
  });
}

// Words brighten from faint to full as the paragraph scrolls through view.
function progressiveText() {
  gsap.utils.toArray<HTMLElement>('[data-scrub-text]').forEach((el) => {
    // Screen readers get one plain copy of the paragraph; the split words are
    // hidden from them. (An aria-label on a <p> is not allowed, so SplitText's
    // default labelling would be ignored by some screen readers.)
    const copy = document.createElement('p');
    copy.className = 'sr-only';
    copy.textContent = el.textContent;
    el.after(copy);
    SplitText.create(el, {
      type: 'words',
      tag: 'span',
      aria: 'hidden',
      autoSplit: true,
      onSplit(self) {
        return gsap.fromTo(
          self.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: lite
              ? { trigger: el, start: 'top 85%', once: true }
              : { trigger: el, start: 'top 90%', end: 'top 40%', scrub: 0.2 },
            ...(lite ? { duration: 0.8, stagger: 0.02 } : {}),
          },
        );
      },
    });
  });
}

// Horizontal service rail: pinned and moved sideways on larger screens.
function rails(mm: gsap.MatchMedia) {
  mm.add('(min-width: 64rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray<HTMLElement>('[data-rail]').forEach((rail) => {
      const viewport = rail.querySelector<HTMLElement>('[data-rail-viewport]');
      const track = rail.querySelector<HTMLElement>('[data-rail-track]');
      const bar = rail.querySelector<HTMLElement>('[data-rail-progress]');
      const count = rail.querySelector<HTMLElement>('[data-rail-count]');
      if (!viewport || !track) return;
      // Count services only: the last card is the "Talk to us" card.
      const cards = Math.max(1, track.querySelectorAll('.card:not(.card--end)').length);
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      // Right-to-left pages lay the cards out leftwards, so the track moves the other way.
      const dir = getComputedStyle(rail).direction === 'rtl' ? 1 : -1;

      rail.classList.add('is-pinned');
      const tween = gsap.to(track, {
        x: () => dir * distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: rail,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.3,
          invalidateOnRefresh: true,
          onUpdate(self) {
            if (bar) bar.style.transform = `scaleX(${self.progress})`;
            if (count) {
              const current = Math.min(cards, Math.floor(self.progress * cards) + 1);
              count.textContent = String(current).padStart(2, '0');
            }
          },
        },
      });

      return () => {
        rail.classList.remove('is-pinned');
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });
  });
}

// Project images open from a slightly inset frame as they enter. Plays on
// its own clock once triggered, so it never waits for the visitor to scroll.
function showcases() {
  gsap.utils.toArray<HTMLElement>('[data-showcase]').forEach((el) => {
    const media = el.querySelector<HTMLElement>('[data-showcase-media]');
    const inner = el.querySelector<HTMLElement>('[data-showcase-inner]');
    if (!media) return;
    const tl = gsap.timeline({
      defaults: { duration: 0.8, ease: 'power3.out' },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
    tl.fromTo(media, { clipPath: 'inset(6% 5% 6% 5%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0);
    if (inner) tl.fromTo(inner, { scale: 1.06 }, { scale: 1 }, 0);
  });
}

type Batch = { rows: string[][]; total: [string, number] };
const batchIndex = new WeakMap<HTMLElement, number>();

function nextBatch(stage: HTMLElement) {
  if (!stage.dataset.batches) return;
  const batches = JSON.parse(stage.dataset.batches) as Batch[];
  const i = ((batchIndex.get(stage) ?? 0) + 1) % batches.length;
  batchIndex.set(stage, i);
  const batch = batches[i];
  stage.querySelectorAll<HTMLElement>('[data-row]').forEach((row, n) => {
    const cells = row.children;
    batch.rows[n]?.forEach((text, j) => {
      if (cells[j]) cells[j].textContent = text;
    });
  });
  const label = stage.querySelector<HTMLElement>('[data-total-label]');
  if (label) label.textContent = batch.total[0];
  const count = stage.querySelector<HTMLElement>('[data-fx="count"]');
  if (count) {
    count.dataset.to = String(batch.total[1]);
    count.textContent = '0';
  }
}

// Wipes reveal in reading direction: from the right on Arabic pages.
const hiddenClip = (el: Element) =>
  el.closest('[dir]')?.getAttribute('dir') === 'rtl' ? 'inset(0 0% 0 100%)' : 'inset(0 100% 0 0%)';

// Product scenes: each [data-step] group plays in order, holds, fades and
// loops. Only runs while the scene is on screen.
function scenes() {
  gsap.utils.toArray<HTMLElement>('[data-scene]').forEach((scene) => {
    const stage = scene.querySelector<HTMLElement>('[data-stage]');
    if (!stage) return;
    const groups = new Map<number, HTMLElement[]>();
    scene.querySelectorAll<HTMLElement>('[data-step]').forEach((el) => {
      const n = Number(el.dataset.step);
      groups.set(n, [...(groups.get(n) ?? []), el]);
    });

    const loops = Boolean(stage.dataset.batches);
    const tl = gsap.timeline({
      // Only scenes with rotating batches (the hero feed) loop. Project demos
      // build up once and then stay complete, like a real screen.
      repeat: loops ? -1 : 0,
      repeatDelay: 0.1,
      paused: true,
      defaults: { ease: EASE },
      // Scenes with several batches of example content show the next one on
      // each loop, while the stage is faded out.
      onRepeat: () => nextBatch(stage),
    });
    tl.fromTo(stage, { opacity: 0 }, { opacity: 1, duration: 0.25 });

    [...groups.keys()]
      .sort((a, b) => a - b)
      .forEach((n) => {
        const at = `>-0.3`;
        groups.get(n)!.forEach((el, i) => {
          const pos = i === 0 ? at : '<0.08';
          const fx = el.dataset.fx;
          if (fx === 'pop') {
            tl.from(el, { opacity: 0, scale: 0.85, duration: 0.45, ease: 'back.out(2)' }, pos);
          } else if (fx === 'wipe') {
            tl.fromTo(
              el,
              { clipPath: hiddenClip(el) },
              { clipPath: 'inset(0 0% 0 0%)', duration: 1.6, ease: 'power1.inOut' },
              pos,
            );
          } else if (fx === 'grow-y') {
            tl.from(el, { scaleY: 0, duration: 0.7, ease: 'power2.out' }, pos);
          } else if (fx === 'grow-x') {
            tl.from(el, { scaleX: 0, duration: 0.9, ease: 'power2.inOut' }, pos);
          } else {
            tl.from(el, { opacity: 0, y: 10, duration: 0.55 }, pos);
          }
          // Effects on children that run once their parent is visible. Only
          // children whose nearest step is this one: a step nested in another
          // would otherwise get the same effect twice and end up stuck at its
          // start value.
          const own = <T extends Element>(sel: string) =>
            [...el.querySelectorAll<T>(sel)].filter((c) => c.parentElement?.closest('[data-step]') === el);
          own<HTMLElement>('[data-fx="type"]').forEach((t) => {
            tl.fromTo(t, { clipPath: hiddenClip(t) }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.3, ease: 'none' }, '>-0.1');
          });
          own<HTMLElement>('[data-fx="grow-x"]:not([data-step])').forEach((g) => {
            tl.from(g, { scaleX: 0, duration: 0.9, ease: 'power2.inOut' }, '<');
          });
          own<HTMLElement>('[data-fx="grow-y"]').forEach((g, j) => {
            tl.from(g, { scaleY: 0, duration: 0.6, ease: 'power2.out' }, j === 0 ? '<' : '<0.06');
          });
          own<SVGElement>('[data-fx="draw"]').forEach((d) => {
            tl.fromTo(d, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut' }, '<');
          });
          own<SVGElement>('[data-fx="fade"]').forEach((f) => {
            tl.from(f, { opacity: 0, duration: 0.8 }, '<0.6');
          });
          own<HTMLElement>('[data-fx="count"]').forEach((c) => {
            const decimals = Number(c.dataset.decimals ?? 0);
            const obj = { p: 0 };
            tl.fromTo(
              obj,
              { p: 0 },
              {
                p: 1,
                duration: 1.1,
                ease: 'power2.out',
                onUpdate: () => {
                  // Read the target each frame: rotating batches change it.
                  const v = obj.p * Number(c.dataset.to ?? 0);
                  c.textContent = v.toLocaleString('en-US', {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals,
                  });
                },
              },
              '<',
            );
          });
        });
      });

    if (loops) {
      tl.to({}, { duration: 6 });
      tl.to(stage, { opacity: 0, duration: 0.3, ease: 'power1.in' });
    }
    // Looping scenes play at double speed (hold about 3s); one-off demos at triple.
    tl.timeScale(loops ? 2 : 3);

    ScrollTrigger.create({
      trigger: scene,
      start: 'top bottom',
      end: 'bottom 10%',
      onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
    });
  });
}

function parallax() {
  if (lite) return;
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax || 12);
    gsap.fromTo(
      el,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

// Live website demos: the page inside each device frame auto-scrolls with a
// CSS animation. Tell it how far it can scroll, and only run it on screen.
function liveSites() {
  document.querySelectorAll<HTMLElement>('[data-live-view]').forEach((view) => {
    const page = view.querySelector<HTMLElement>('[data-live-page]');
    if (!page) return;
    const measure = () => page.style.setProperty('--max', `${Math.max(0, page.scrollHeight - view.clientHeight)}px`);
    measure();
    new ResizeObserver(measure).observe(view);
    new IntersectionObserver(([entry]) => view.toggleAttribute('data-live-on', entry.isIntersecting)).observe(view);
  });
}

function init() {
  const mm = gsap.matchMedia();

  // Pinned sections first: a pin adds scroll space, and every trigger further
  // down the page must be measured after that space exists. Created later,
  // they fired far too early or late (scenes below the rail stayed blank).
  rails(mm);

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    root.classList.add('motion-ok');
    lineReveals();
    fades();
    progressiveText();
    showcases();
    scenes();
    liveSites();
    parallax();
  });

  mm.add('(prefers-reduced-motion: reduce)', () => {
    // Show everything immediately if the preference switches mid-visit.
    root.classList.remove('motion-ok');
  });

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

// The bundle has loaded, so cancel the head script's failsafe.
root.classList.add('motion-ready');

if (document.fonts?.ready) {
  document.fonts.ready.then(init, init);
} else {
  init();
}
