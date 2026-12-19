import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Smooth wheel scrolling kept in sync with ScrollTrigger.
// Touch devices keep native scrolling (Lenis default), and reduced-motion users get no smoothing.
export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Late-loading images change layout; recompute trigger positions once everything is in.
  window.addEventListener('load', () => ScrollTrigger.refresh());

  return { provide: { lenis } };
});
