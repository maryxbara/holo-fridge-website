"use client";
import { useEffect } from 'react';

/**
 * Lux motion for glass cards (2 Dec 2026).
 * - Cards arrive one by one as they enter the screen: a soft rise out of a light blur.
 * - On a mouse or trackpad, a quiet turquoise light follows the pointer inside the card.
 * Reduced motion: cards are simply shown, no light (see the lux-* rules in the stylesheet).
 */
export function LuxCards({ selector, arrive = true }: { selector: string; arrive?: boolean }) {
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!cards.length) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // stagger by position among sibling cards
    cards.forEach((el) => {
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(selector)) : [el];
      el.style.setProperty('--lux-i', String(Math.max(0, sibs.indexOf(el))));
      el.classList.add('lux');
    });

    let io: IntersectionObserver | undefined;
    if (!arrive) cards.forEach((el) => el.classList.add('lux-in', 'lux-still'));
    else if (still || !('IntersectionObserver' in window)) cards.forEach((el) => el.classList.add('lux-in'));
    else {
      io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add('lux-in'); io!.unobserve(e.target); }
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
      cards.forEach((el) => io!.observe(el));
    }

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const off: Array<() => void> = [];
    if (fine && !still) {
      cards.forEach((el) => {
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        const light = document.createElement('span');
        light.className = 'lux-light';
        light.setAttribute('aria-hidden', 'true');
        el.appendChild(light);
        let raf = 0;
        const move = (ev: PointerEvent) => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--lux-x', `${ev.clientX - r.left}px`);
            el.style.setProperty('--lux-y', `${ev.clientY - r.top}px`);
          });
        };
        el.addEventListener('pointermove', move);
        off.push(() => { el.removeEventListener('pointermove', move); light.remove(); });
      });
    }
    return () => { io?.disconnect(); off.forEach((f) => f()); };
  }, [selector, arrive]);
  return null;
}
