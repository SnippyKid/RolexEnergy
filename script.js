/* ============================================
   ROLEX ENERGY — GSAP Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  try {
    if (typeof gsap === 'undefined') {
      document.body.classList.add('no-gsap');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    initHeroAnimations();
    initProductSwiper();
    initScrollAnimations();
    initFlavourCards();
    initMagneticButtons();
    initFooter();
  } catch (e) {
    document.body.classList.add('no-gsap');
    console.warn('Rolex Energy: Animation init failed', e);
  }
});

/* ========== HERO ENTRANCE ========== */
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo('[data-animate="label"]', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 })
    .fromTo('[data-animate="title"] .title-word', { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }, '-=0.4')
    .fromTo('[data-animate="tagline"]', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .fromTo('[data-animate="desc"]', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .fromTo('[data-animate="actions"]', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
    .fromTo('[data-animate="product"]', { opacity: 0, x: 80, scale: 0.95 }, { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'power3.out' }, '-=1.2')
    .fromTo('[data-animate="scroll"]', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.6');

  // Scroll line fills as user scrolls
  const scrollLine = document.querySelector('.scroll-line');
  if (scrollLine) {
    gsap.to(scrollLine, {
      scaleY: 0,
      transformOrigin: 'top',
      ease: 'none',
      scrollTrigger: {
        trigger: '.page',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      },
    });
  }
}

/* ========== PRODUCT SWIPER ========== */
function initProductSwiper() {
  const swiper = new Swiper('.product-swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 0,
    autoplay: { delay: 5000, disableOnInteraction: false },
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: 1200,
    grabCursor: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    on: {
      init() {
        animateSlide(this.slides[this.activeIndex]);
      },
      slideChangeTransitionStart() {
        animateSlide(this.slides[this.activeIndex]);
      },
    },
  });

  swiper.on('slideChange', () => {
    gsap.to('.product-swiper .swiper-slide-active .product-img-wrap img', {
      scale: 1.02,
      duration: 1,
      ease: 'power2.out',
    });
  });
}

function animateSlide(slide) {
  if (!slide) return;
  const img = slide.querySelector('.product-img-wrap img');
  const caption = slide.querySelector('.product-caption');
  if (img) {
    gsap.fromTo(img, 
      { scale: 0.96, opacity: 0.8 }, 
      { scale: 1.02, opacity: 1, duration: 1.4, ease: 'power2.out' }
    );
  }
  if (caption) {
    gsap.fromTo(caption, 
      { y: 25, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
    );
  }
}

/* ========== SCROLL ANIMATIONS ========== */
function initScrollAnimations() {
  // Parallax background
  gsap.to('.bg-glow-1', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
    y: 150,
    opacity: 0.1,
  });

  gsap.to('.bg-glow-2', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
    y: -100,
    opacity: 0.05,
  });

  // Hero content parallax
  gsap.to('.hero-text', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    },
    y: -120,
    opacity: 0.1,
  });

  gsap.to('.hero-product', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    },
    y: -60,
    scale: 0.95,
  });

  // CTA section - staggered luxury reveal
  gsap.fromTo('.cta-badge', { y: 40, opacity: 0 }, {
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 80%',
      end: 'top 55%',
      scrub: 1.5,
    },
    y: 0,
    opacity: 1,
  });

  gsap.fromTo('.cta-title', { y: 60, opacity: 0 }, {
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 75%',
      end: 'top 48%',
      scrub: 1.5,
    },
    y: 0,
    opacity: 1,
  });

  gsap.fromTo('.cta-divider', { scaleX: 0 }, {
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 72%',
      end: 'top 45%',
      scrub: 1.5,
    },
    scaleX: 1,
  });

  gsap.fromTo('.cta-text', { y: 40, opacity: 0 }, {
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 68%',
      end: 'top 42%',
      scrub: 1.5,
    },
    y: 0,
    opacity: 1,
  });

  gsap.fromTo('.cta-actions', { y: 40, opacity: 0 }, {
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 65%',
      end: 'top 38%',
      scrub: 1.5,
    },
    y: 0,
    opacity: 1,
  });

  gsap.fromTo('.cta-tagline', { y: 20, opacity: 0 }, {
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 62%',
      end: 'top 35%',
      scrub: 1.5,
    },
    y: 0,
    opacity: 1,
  });
}

/* ========== FLAVOUR CARDS - Full viewport horizontal scroll ========== */
function initFlavourCards() {
  const track = document.querySelector('.flavours-track');
  const section = document.querySelector('.flavours-section');
  if (!track || !section) return;

  // Desktop: vertical scroll drives horizontal movement (pin + scrub)
  // Mobile: native horizontal swipe (no pin)
  const isDesktop = window.innerWidth > 1024;
  const cardCount = track.querySelectorAll('.flavour-card').length;
  const trackWidth = (cardCount - 1) * window.innerWidth;

  if (trackWidth > 0 && isDesktop) {
    gsap.to(track, {
      x: -trackWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${cardCount * 100}%`,
        scrub: 1.2,
        pin: true,
      },
    });
  }

  // Fade in header
  gsap.fromTo('.flavours-header', { y: 30, opacity: 0 }, {
    scrollTrigger: {
      trigger: section,
      start: 'top 90%',
      end: 'top 70%',
      scrub: 1,
    },
    y: 0,
    opacity: 1,
  });

  // Progress bar fills as user scrolls through flavours
  const progressBar = document.querySelector('.flavours-progress-bar');
  if (progressBar) {
    gsap.to(progressBar, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      },
    });
  }
}

/* ========== FOOTER ========== */
function initFooter() {
  gsap.fromTo('.footer', { opacity: 0 }, {
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 95%',
      end: 'top 75%',
      scrub: 1,
    },
    opacity: 1,
  });

  gsap.fromTo('.footer-brand', { y: 20, opacity: 0 }, {
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 90%',
      end: 'top 70%',
      scrub: 1,
    },
    y: 0,
    opacity: 1,
  });

  gsap.fromTo('.footer-nav', { y: 15, opacity: 0 }, {
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 85%',
      end: 'top 65%',
      scrub: 1,
    },
    y: 0,
    opacity: 1,
  });
}

/* ========== MAGNETIC BUTTONS ========== */
function initMagneticButtons() {
  const btns = document.querySelectorAll('.btn');
  btns.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      gsap.to(btn, {
        x: x * 12,
        y: y * 6,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });
}
