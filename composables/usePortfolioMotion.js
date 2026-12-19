import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const MOTION = '(prefers-reduced-motion: no-preference)';
const DESKTOP = `(min-width: 768px) and ${MOTION}`;
const MOBILE = `(max-width: 767px) and ${MOTION}`;

/**
 * Every scroll-driven animation on the home page.
 * gsap.matchMedia keeps desktop/mobile variants separate, rebuilds them when the
 * breakpoint changes, and does nothing at all for reduced-motion visitors.
 */
export function usePortfolioMotion(rootRef) {
  let mm;

  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger);
    window.__motionReady = true;

    const root = rootRef.value;
    const q = gsap.utils.selector(root);
    mm = gsap.matchMedia();

    // The pinned section goes first: triggers further down depend on the space its pin adds.
    mm.add(DESKTOP, () => workHorizontal(q));
    mm.add(MOBILE, () => workStacked(q));
    mm.add(`(hover: hover) and (pointer: fine) and ${MOTION}`, () => idCardTilt(q));

    mm.add(MOTION, () => {
      heroIntro(q);
      heroScroll(q);
      marquee(q);
      titles(q);
      reveals(q);
      aboutWords(q);
      counters(q);
      stackCards(q);
      github(q);
      contact(q);
    });

    // Font swap changes text metrics, which moves trigger points.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });

  onBeforeUnmount(() => mm?.revert());
}

/* ---------- Hero ---------- */

function heroIntro(q) {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
  tl.fromTo(q('.hero-char'), { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.035 })
    .fromTo(q('[data-hero-fade]'), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.1 }, 0.45)
    // ID card drops in on its lanyard, then swings until it settles.
    .fromTo(q('.id-drop'), { yPercent: -110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.3, ease: 'power4.out' }, 0.25)
    .fromTo(q('.id-swing'), { rotation: -9 }, { rotation: 0, duration: 2.8, ease: 'elastic.out(1, 0.25)' }, 0.95)
    .fromTo(q('.hero-photo-img'), { scale: 1.35 }, { scale: 1, duration: 1.8 }, 0.45);
  // Inline styles now own the start state, so the pre-paint CSS hide can go.
  document.documentElement.classList.remove('motion-ok');
}

function heroScroll(q) {
  const hero = q('#top')[0];
  const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };

  q('.hero-line').forEach((line, i) => {
    gsap.to(line, { xPercent: i % 2 ? 12 : -12, ease: 'none', scrollTrigger: scrub });
  });
  gsap.to(q('.hero-photo'), { yPercent: 14, ease: 'none', scrollTrigger: scrub });

  // Pendulum: scroll speed kicks the card sideways, then it swings back to rest.
  const swing = q('.id-swing')[0];
  if (swing) {
    ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        const kick = gsap.utils.clamp(-12, 12, self.getVelocity() / -160);
        gsap.to(swing, {
          rotation: kick,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true,
          onComplete: () => gsap.to(swing, { rotation: 0, duration: 2.4, ease: 'elastic.out(1, 0.22)' }),
        });
      },
    });
  }
  gsap.to(q('.hero-inner'), { autoAlpha: 0.15, ease: 'none', scrollTrigger: { ...scrub, start: 'center top' } });
  gsap.to(q('.hero-badge'), { rotate: 300, ease: 'none', scrollTrigger: scrub });

  q('[data-speed]').forEach((el) => {
    const speed = parseFloat(el.dataset.speed);
    gsap.to(el, { y: (1 - speed) * 400, ease: 'none', scrollTrigger: scrub });
  });
}

// Desktop only: the card tilts toward the pointer and its holographic sheen slides with it.
function idCardTilt(q) {
  const tilt = q('.id-tilt')[0];
  const card = q('.id-card')[0];
  if (!tilt || !card) return;

  gsap.set(tilt, { transformPerspective: 900 });
  const rotX = gsap.quickTo(tilt, 'rotationX', { duration: 0.6, ease: 'power3.out' });
  const rotY = gsap.quickTo(tilt, 'rotationY', { duration: 0.6, ease: 'power3.out' });

  const onMove = (e) => {
    const r = tilt.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0..1
    const y = (e.clientY - r.top) / r.height;
    rotY((x - 0.5) * 22);
    rotX((0.5 - y) * 16);
    card.style.setProperty('--sx', `${x * 100}%`);
    card.style.setProperty('--sy', `${y * 100}%`);
  };
  const onLeave = () => {
    rotX(0);
    rotY(0);
    card.style.removeProperty('--sx');
    card.style.removeProperty('--sy');
  };

  tilt.addEventListener('pointermove', onMove);
  tilt.addEventListener('pointerleave', onLeave);
  return () => {
    tilt.removeEventListener('pointermove', onMove);
    tilt.removeEventListener('pointerleave', onLeave);
    onLeave();
  };
}

/* ---------- Generic reveals ---------- */

function titles(q) {
  q('[data-title]').forEach((title) => {
    gsap.from(title.querySelectorAll('.title-line'), {
      yPercent: 110,
      rotate: 3,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: title, start: 'top 88%' },
    });
  });
}

function reveals(q) {
  const items = q('[data-reveal]');
  if (!items.length) return;
  gsap.set(items, { y: 50, autoAlpha: 0 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });
}

/* ---------- Sections ---------- */

function marquee(q) {
  const band = q('.marquee')[0];
  q('.marquee-row').forEach((row) => {
    const forward = row.dataset.dir === '1';
    gsap.fromTo(
      row,
      { xPercent: forward ? -25 : 0 },
      {
        xPercent: forward ? 0 : -25,
        ease: 'none',
        scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      }
    );
  });
}

function aboutWords(q) {
  const text = q('.about-text')[0];
  gsap.fromTo(
    q('.about-word'),
    { opacity: 0.12 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.05,
      scrollTrigger: { trigger: text, start: 'top 80%', end: 'bottom 50%', scrub: true },
    }
  );
}

function counters(q) {
  q('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const state = { value: 0 };
    gsap.to(state, {
      value: end,
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onStart: () => (el.textContent = '0'),
      onUpdate: () => (el.textContent = Math.round(state.value)),
    });
  });
}

function stackCards(q) {
  const cards = q('.stack-card');
  gsap.set(cards, { y: 70, rotateX: -55, autoAlpha: 0, transformPerspective: 900, transformOrigin: '50% 0%' });
  ScrollTrigger.batch(cards, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        y: 0,
        rotateX: 0,
        autoAlpha: 1,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.07,
        overwrite: true,
        clearProps: 'transform',
      }),
  });
}

function github(q) {
  const card = q('.github-card')[0];
  if (!card) return;
  gsap.fromTo(
    card,
    { clipPath: 'inset(0% 100% 0% 0% round 24px)' },
    {
      clipPath: 'inset(0% 0% 0% 0% round 24px)',
      ease: 'none',
      scrollTrigger: { trigger: card, start: 'top 90%', end: 'top 50%', scrub: true },
    }
  );
}

function contact(q) {
  const heading = q('.contact-heading')[0];
  q('.contact-line').forEach((line, i) => {
    gsap.fromTo(
      line,
      { xPercent: i % 2 ? 18 : -18, opacity: 0.1 },
      {
        xPercent: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: heading, start: 'top bottom', end: 'center 55%', scrub: true },
      }
    );
  });
}

/* ---------- Work: desktop horizontal pin ---------- */

function workHorizontal(q) {
  const section = q('#work')[0];
  const track = q('.work-track')[0];
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
  section.classList.add('is-pinned');

  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      refreshPriority: 1,
      invalidateOnRefresh: true,
    },
  });

  gsap.to(q('.work-progress'), {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
  });

  q('.work-card').forEach((card) => {
    const container = { containerAnimation: tween, trigger: card };

    // Image drifts inside its frame as the card crosses the screen.
    gsap.fromTo(
      card.querySelector('.work-img'),
      { xPercent: -7, scale: 1.2 },
      { xPercent: 7, ease: 'none', scrollTrigger: { ...container, start: 'left right', end: 'right left', scrub: true } }
    );

    // Cards that start off-screen rise and straighten as they slide in.
    if (card.offsetLeft > window.innerWidth) {
      gsap.fromTo(
        card.querySelector('.work-card-inner'),
        { y: 80, rotate: 3, opacity: 0.4 },
        { y: 0, rotate: 0, opacity: 1, ease: 'none', scrollTrigger: { ...container, start: 'left 105%', end: 'left 55%', scrub: true } }
      );
    }
  });

  return () => section.classList.remove('is-pinned');
}

/* ---------- Work: mobile stacked sticky cards ---------- */

function workStacked(q) {
  const cards = q('.work-card');
  // Sticky cards report their stuck position, so triggers use the non-sticky marker in front of each card.
  const markers = q('.work-marker');
  cards.forEach((card, i) => {
    gsap.fromTo(
      card.querySelector('.work-img'),
      { scale: 1.3 },
      { scale: 1, ease: 'none', scrollTrigger: { trigger: markers[i], start: 'top bottom', end: 'top 25%', scrub: true } }
    );

    const next = markers[i + 1];
    if (!next) return;
    // As the next card slides over, this one shrinks back and dims, like a deck.
    const trigger = { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true };
    gsap.to(card.querySelector('.work-card-inner'), { scale: 0.88, ease: 'none', scrollTrigger: trigger });
    gsap.to(card.querySelector('.work-shade'), { opacity: 0.55, ease: 'none', scrollTrigger: trigger });
  });
}
