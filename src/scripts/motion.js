/**
 * UNITED INFRACORE LIMITED — MOTION DESIGN & SMOOTH SCROLL CONTROLLER
 * High-precision viewport observer, numerical count-up runtime, and Lenis smooth scrolling.
 * Robust integration with Astro View Transitions / ClientRouter lifecycle.
 */
import Lenis from 'lenis';

let lenisInstance = null;
let rafId = null;

function isReducedMotionPreferred() {
  return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Initializes Lenis Smooth Scrolling
 */
function initLenis() {
  if (typeof window === 'undefined') return;

  if (isReducedMotionPreferred()) {
    if (lenisInstance) {
      try { lenisInstance.destroy(); } catch (e) {}
      lenisInstance = null;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    document.documentElement.classList.remove('lenis-stopped');
    document.body.style.overflow = '';
    return;
  }

  // Cancel any existing RAF loop
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  // Cleanly destroy previous instance if navigating between Astro pages
  if (lenisInstance) {
    try { lenisInstance.destroy(); } catch (e) {}
    lenisInstance = null;
  }

  // Ensure scroll is not locked
  document.documentElement.classList.remove('lenis-stopped');
  document.body.style.overflow = '';

  try {
    lenisInstance = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
    });

    function raf(time) {
      if (lenisInstance) {
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(raf);
      }
    }

    rafId = requestAnimationFrame(raf);
    window.lenis = lenisInstance;
  } catch (err) {
    console.warn('Lenis smooth scroll initialization skipped:', err);
  }
}

/**
 * Setup smooth scroll for anchor links using single event delegation
 */
function setupAnchorScrolling() {
  if (typeof window === 'undefined' || window.__uilAnchorScrollInitialized) return;
  window.__uilAnchorScrollInitialized = true;

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"], a[href^="/#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href) return;

    let hash = '';
    if (href.startsWith('/#')) {
      // If we are not on home, let normal router navigation proceed to home with hash
      if (window.location.pathname !== '/') return;
      hash = href.substring(1);
    } else if (href.startsWith('#')) {
      hash = href;
    }

    if (!hash || hash === '#') return;

    if (hash === '#top') {
      e.preventDefault();
      if (window.lenis) {
        window.lenis.scrollTo(0, { duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    try {
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        e.preventDefault();
        if (window.lenis) {
          window.lenis.scrollTo(targetEl, { offset: -70 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } catch (err) {
      // In case of invalid selector, let browser default handle it
    }
  });
}

/**
 * Initializes Viewport Scroll Reveals
 * Guarantees elements in the initial viewport are immediately visible and never get stuck
 */
function initScrollReveals() {
  if (typeof document === 'undefined') return;

  const revealElements = Array.from(
    document.querySelectorAll('.reveal, .reveal-group, .text-reveal-wrap, .image-reveal, [data-reveal]')
  );

  if (!revealElements.length) return;

  if (isReducedMotionPreferred()) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  // 1. Immediately reveal all elements already within or near the current viewport
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 800;
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= viewportHeight + 60 && rect.bottom >= -60) {
      el.classList.add('is-revealed');
    }
  });

  const unrevealedElements = revealElements.filter((el) => !el.classList.contains('is-revealed'));
  if (!unrevealedElements.length) return;

  // 2. Observe remaining elements with a generous rootMargin
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '60px 0px 60px 0px',
      threshold: [0, 0.05]
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.intersectionRatio > 0) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    unrevealedElements.forEach((el) => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    unrevealedElements.forEach((el) => el.classList.add('is-revealed'));
  }

  // 3. Failsafe timeout: guarantee that NO element is ever permanently invisible
  setTimeout(() => {
    revealElements.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        el.classList.add('is-revealed');
      }
    });
  }, 1200);
}

/**
 * Easing function for smooth numerical count-up (ease-out cubic)
 */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Initializes Numerical Count-Up Animations for statistics & metrics
 */
function initCountUp() {
  if (typeof document === 'undefined') return;

  const countElements = Array.from(document.querySelectorAll('[data-count-up]'));
  if (!countElements.length) return;

  if (isReducedMotionPreferred()) {
    countElements.forEach((el) => {
      const targetStr = el.getAttribute('data-count-up') || el.innerText.trim();
      el.innerText = targetStr;
      el.setAttribute('data-counted', 'true');
    });
    return;
  }

  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 800;

  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            const el = entry.target;
            observer.unobserve(el);
            animateCountUp(el);
          }
        });
      },
      { rootMargin: '40px 0px 40px 0px', threshold: [0, 0.1] }
    );

    countElements.forEach((el) => {
      if (el.getAttribute('data-counted') === 'true') return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportHeight + 40 && rect.bottom >= -40) {
        animateCountUp(el);
      } else {
        countObserver.observe(el);
      }
    });
  } else {
    countElements.forEach((el) => animateCountUp(el));
  }

  // Failsafe for count up
  setTimeout(() => {
    countElements.forEach((el) => {
      if (!el.hasAttribute('data-counted')) {
        const targetStr = el.getAttribute('data-count-up');
        if (targetStr) el.innerText = targetStr;
        el.setAttribute('data-counted', 'true');
      }
    });
  }, 1800);
}

function animateCountUp(el) {
  if (!el || el.getAttribute('data-counted') === 'true') return;
  el.setAttribute('data-counted', 'true');

  const rawTarget = el.getAttribute('data-count-up') || el.innerText.trim();
  const numericMatch = rawTarget.match(/[\d,.]+/);
  if (!numericMatch) return;

  const cleanNumStr = numericMatch[0].replace(/,/g, '');
  const targetVal = parseFloat(cleanNumStr);
  if (isNaN(targetVal)) return;

  const hasCommas = numericMatch[0].includes(',');
  const prefix = rawTarget.substring(0, numericMatch.index);
  const suffix = rawTarget.substring(numericMatch.index + numericMatch[0].length);

  const duration = 1200; // ms
  const startTime = performance.now();

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutCubic(progress);

    const currentVal = Math.floor(easedProgress * targetVal);

    let formattedVal = currentVal.toString();
    if (hasCommas) {
      formattedVal = currentVal.toLocaleString('en-US');
    }

    el.innerText = `${prefix}${formattedVal}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      let finalFormatted = targetVal.toString();
      if (hasCommas) {
        finalFormatted = targetVal.toLocaleString('en-US');
      }
      el.innerText = `${prefix}${finalFormatted}${suffix}`;
    }
  }

  requestAnimationFrame(updateCount);
}

/**
 * Master initialization function
 */
export function initMotion() {
  initLenis();
  setupAnchorScrolling();
  initScrollReveals();
  initCountUp();
}

// Auto-run on standard load and Astro View Transitions
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotion);
  } else {
    initMotion();
  }

  // Runs on each View Transition page load
  document.addEventListener('astro:page-load', initMotion);

  // Clean state when DOM swaps
  document.addEventListener('astro:after-swap', () => {
    document.documentElement.classList.remove('lenis-stopped');
    document.body.style.overflow = '';
  });
}
