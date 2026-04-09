/**
 * GSAP ScrollTrigger animations + count-up utility
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Fade-up utility ─── */
function fadeUp(selector, options = {}) {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;
  gsap.fromTo(
    els,
    { opacity: 0, y: options.y ?? 40 },
    {
      opacity: 1,
      y: 0,
      duration: options.duration ?? 0.8,
      ease: 'power3.out',
      stagger: options.stagger ?? 0.12,
      scrollTrigger: {
        trigger: options.trigger ?? els[0],
        start: options.start ?? 'top 82%',
        once: true,
      },
    }
  );
}

/* ─── Count-up utility ─── */
function countUp(el, target, suffix = '') {
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration: 1.8,
    ease: 'power2.out',
    roundProps: 'val',
    onUpdate() {
      el.textContent = obj.val.toLocaleString() + suffix;
    },
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      once: true,
    },
  });
}

/* ─── Dashboard bar chart ─── */
function animateBars() {
  const bars = document.querySelectorAll('.dash-bar');
  if (!bars.length) return;
  bars.forEach((bar) => {
    const target = bar.dataset.width;
    gsap.fromTo(
      bar,
      { width: '0%' },
      {
        width: target + '%',
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });
}

/* ─── Dashboard anomaly feed ─── */
function animateAnomalyFeed() {
  const items = document.querySelectorAll('.anomaly-item');
  if (!items.length) return;
  items.forEach((item, i) => {
    gsap.fromTo(
      item,
      { opacity: 0, x: 20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.55,
        ease: 'power2.out',
        delay: i * 0.4,
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });
}

/* ─── Dashboard platform counter ─── */
function animatePlatformCounters() {
  const rows = document.querySelectorAll('.platform-row');
  if (!rows.length) return;
  rows.forEach((row, i) => {
    const numEl = row.querySelector('.platform-num');
    if (!numEl) return;
    const target = parseInt(numEl.dataset.target, 10);
    gsap.fromTo(
      row,
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: row,
          start: 'top 88%',
          once: true,
        },
      }
    );
    countUp(numEl, target, numEl.dataset.suffix ?? '');
  });
}

/* ─── Dashboard card entrance ─── */
function animateDashCard() {
  const card = document.querySelector('#dashboard-card');
  if (!card) return;
  gsap.fromTo(
    card,
    { opacity: 0, y: 50, scale: 0.97 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
        once: true,
      },
    }
  );
}

/* ─── Services items ─── */
function animateServices() {
  fadeUp('.service-item', { stagger: 0.08, start: 'top 85%' });
}

/* ─── Manifesto stats ─── */
function animateManifestoStats() {
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach((el) => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix ?? '';
    const isFloat = !Number.isInteger(target);
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate() {
        el.textContent = isFloat ? obj.val.toFixed(1) + suffix : Math.round(obj.val) + suffix;
      },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    });
  });
}

/* ─── Section headings generic fade ─── */
function animateSectionHeadings() {
  fadeUp('.section-title', { y: 30, duration: 0.7 });
  fadeUp('.section-subtitle', { y: 20, duration: 0.65, stagger: 0 });
}

/* ─── Pricing cards ─── */
function animatePricingCards() {
  const cards = document.querySelectorAll('.pricing-card');
  if (!cards.length) return;
  gsap.fromTo(
    cards,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: cards[0],
        start: 'top 82%',
        once: true,
      },
    }
  );
}

/* ─── Contact section ─── */
function animateContact() {
  fadeUp('.contact-content', { y: 40, stagger: 0.1 });
}

/* ─── Init all ─── */
export function initAnimations() {
  animateSectionHeadings();
  animateDashCard();
  animateBars();
  animateAnomalyFeed();
  animatePlatformCounters();
  animateServices();
  animateManifestoStats();
  animatePricingCards();
  animateContact();

  // Hero buttons
  fadeUp('.hero-buttons', { y: 20, stagger: 0 });
}
