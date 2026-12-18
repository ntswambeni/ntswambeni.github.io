'use client';

import { useEffect } from 'react';

/** Scroll needed before moving one section (a mouse notch is ~100, so about two notches). */
const THRESHOLD = 150;
/** Gap in wheel events after which a half-finished scroll is forgotten. */
const RESET_MS = 220;
/** Minimum time a section move takes before another one can start. */
const LOCK_MS = 750;
/** While locked, each new wheel event (e.g. trackpad inertia) extends the lock this long. */
const INERTIA_MS = 260;

/**
 * Section-by-section scrolling on the home page.
 *
 * - Mouse / trackpad (desktop): a small controller instead of CSS
 *   `scroll-snap: mandatory`, which jumped a whole section on the slightest
 *   wheel touch. Scroll adds up until it passes THRESHOLD, then moves exactly
 *   one section; the rest of that gesture (trackpad inertia) is ignored.
 *   Sections taller than the screen scroll normally until their edge.
 * - Touch screens: CSS scroll snap (class `snap`), which feels natural there.
 */
export function SnapScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const desktop = window.matchMedia('(pointer: fine) and (min-width: 900px) and (min-height: 620px)');

    if (!desktop.matches) {
      root.classList.add('snap');
      return () => root.classList.remove('snap');
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sections = () => Array.from(document.querySelectorAll<HTMLElement>('main > section.panel'));

    /** The section that holds the middle of the screen. */
    const currentIndex = (list: HTMLElement[]) => {
      const middle = window.innerHeight / 2;
      const i = list.findIndex((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= middle && r.bottom > middle;
      });
      return i === -1 ? 0 : i;
    };

    let acc = 0;
    let resetTimer = 0;
    let lockedUntil = 0;

    const goTo = (index: number) => {
      const list = sections();
      // Past the first or last section there is nowhere to go: stay put.
      // (Clamping here used to scroll a tall last section back to its top
      // when the visitor kept scrolling at the very bottom of the page.)
      if (index < 0 || index >= list.length) return;
      const target = list[index];
      if (!target) return;
      lockedUntil = performance.now() + LOCK_MS;
      window.scrollTo({ top: target.offsetTop, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    /** True when the current section is taller than the screen and still has room in this direction. */
    const insideTallSection = (dir: 1 | -1) => {
      const list = sections();
      const r = list[currentIndex(list)]?.getBoundingClientRect();
      if (!r) return false;
      return dir > 0 ? r.bottom > window.innerHeight + 2 : r.top < -2;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch / browser zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal scroll (e.g. a carousel)
      const dir = e.deltaY > 0 ? 1 : -1;
      if (insideTallSection(dir)) return; // let it scroll normally inside the section

      e.preventDefault();
      const now = performance.now();
      if (now < lockedUntil) {
        lockedUntil = Math.max(lockedUntil, now + INERTIA_MS); // swallow inertia of the same gesture
        acc = 0;
        return;
      }

      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      acc += delta;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => (acc = 0), RESET_MS);

      if (Math.abs(acc) >= THRESHOLD) {
        const step = acc > 0 ? 1 : -1;
        acc = 0;
        goTo(currentIndex(sections()) + step);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (el?.closest('input, textarea, select, [contenteditable="true"]')) return;
      const down = e.key === 'PageDown' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey);
      const up = e.key === 'PageUp' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey);
      if (!down && !up) return;
      if (e.key === ' ' && el?.closest('button, a, summary')) return; // Space activates focused controls
      const dir = down ? 1 : -1;
      if (insideTallSection(dir)) return;
      e.preventDefault();
      if (performance.now() < lockedUntil) return;
      goTo(currentIndex(sections()) + dir);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(resetTimer);
    };
  }, []);

  return null;
}
