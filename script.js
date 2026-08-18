const header = document.querySelector('.header');
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const allNavLinks = document.querySelectorAll('[data-nav-link]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

function toggleMenu() {
  const isOpen = hamburgerBtn.classList.toggle('is-active');
  hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  mobileDrawer.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
}

function closeMenu() {
  hamburgerBtn.classList.remove('is-active');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  mobileDrawer.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

hamburgerBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleMenu();
});

document.addEventListener('click', (e) => {
  if (!header.contains(e.target)) {
    closeMenu();
  }
});

function highlightCurrentPage() {
  let currentPath = window.location.pathname.split('/').pop();
  if (!currentPath || currentPath === '') {
    currentPath = 'index.html';
  }

  allNavLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', highlightCurrentPage);

const newsletterForm = document.getElementById('newsletter-form');
const newsletterEmail = document.getElementById('newsletter-email');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (newsletterForm.checkValidity()) {
      newsletterEmail.value = '';
      window.location.href = 'error.html';
    } else {
      newsletterForm.reportValidity();
    }
  });
}






document.addEventListener('DOMContentLoaded', () => {
  const words = [
    "Modern Workspaces.",
    "Acoustic Ecosystems.",
    "Kinetic Peripherals.",
    "Hardware Blueprints."
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingTarget = document.getElementById('hero-typing');
  const typingSpeed = 100;
  const eraseSpeed = 50;
  const delayBetweenWords = 1800;

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      typingTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, delayBetweenWords);
        return;
      }
    } else {
      typingTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(typeEffect, isDeleting ? eraseSpeed : typingSpeed);
  }

  typeEffect();

  const slides = document.querySelectorAll('.carousel-slide');
  const indicators = document.querySelectorAll('.indicator-dot');
  const nextBtn = document.getElementById('hero-next');
  const prevBtn = document.getElementById('hero-prev');

  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove('active'));
    indicators.forEach((dot) => dot.classList.remove('active'));

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (indicators[currentSlide]) {
      indicators[currentSlide].classList.add('active');
    }
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });
  }

  indicators.forEach((dot) => {
    dot.addEventListener('click', function () {
      const targetIndex = parseInt(this.getAttribute('data-slide-index'), 10);
      showSlide(targetIndex);
      resetAutoSlide();
    });
  });

  startAutoSlide();

  if (typeof gsap !== 'undefined') {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo('.hero-badge', 
      { y: -30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, delay: 0.2 }
    );

    tl.fromTo('.hero-headline', 
      { y: 40, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1 }, 
      '-=0.5'
    );

    tl.fromTo('.hero-action-row', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8 }, 
      '-=0.6'
    );

    tl.fromTo('.hero-slider-controls', 
      { opacity: 0, scale: 0.9 }, 
      { opacity: 1, scale: 1, duration: 0.6 }, 
      '-=0.4'
    );
  }
});








document.addEventListener('DOMContentLoaded', () => {
  const marqueeTrack = document.getElementById('marquee-track');

  if (marqueeTrack) {
    const marqueeTween = gsap.to(marqueeTrack, {
      xPercent: -50,
      ease: 'none',
      duration: 22,
      repeat: -1
    });

    marqueeTrack.addEventListener('mouseenter', () => marqueeTween.pause());
    marqueeTrack.addEventListener('mouseleave', () => marqueeTween.play());
  }
});







document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('[data-reveal="badge"]', {
      y: -20,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.features-header',
        start: 'top 85%'
      }
    });

    gsap.from('[data-reveal="title"]', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.1,
      scrollTrigger: {
        trigger: '.features-header',
        start: 'top 85%'
      }
    });

    gsap.from('[data-reveal="subtitle"]', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2,
      scrollTrigger: {
        trigger: '.features-header',
        start: 'top 85%'
      }
    });

    gsap.utils.toArray('[data-feature-card]').forEach((card, index) => {
      gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: index * 0.15,
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      });
    });
  }
});







document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    // Reveal left content elements sequentially
    tl.from('[data-about-anim="element"]', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });

    // Reveal list items individually
    tl.from('[data-about-anim="list"]', {
      x: -20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out'
    }, '-=0.4');

    // Reveal the image container with a slight scale effect
    tl.from('[data-about-anim="image"]', {
      scale: 0.9,
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power4.out'
    }, '-=0.8');
    
    // Parallax effect on the image when scrolling
    gsap.to('.about-image', {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }
});







document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.features-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.features-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-reveal="subtitle"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.features-header',
          start: 'top 85%'
        }
      }
    );

    // Continuous kinetic laser trace using strokeDashoffset
    gsap.to('.border-path', {
      strokeDashoffset: -600,
      duration: 10,
      repeat: -1,
      ease: 'none'
    });

    gsap.utils.toArray('[data-feature-card]').forEach((card, index) => {
      gsap.fromTo(card, 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }
});







document.addEventListener('DOMContentLoaded', () => {
  const flipCards = document.querySelectorAll('[data-flip-card]');

  flipCards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.catalogue-header',
          start: 'top 90%'
        }
      }
    );

    gsap.fromTo('[data-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.catalogue-header',
          start: 'top 90%'
        }
      }
    );

    gsap.fromTo('[data-reveal="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.catalogue-header',
          start: 'top 90%'
        }
      }
    );

    gsap.utils.toArray('[data-flip-card]').forEach((card, index) => {
      gsap.fromTo(card, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }
});








document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.cine-slide');
  const dots = document.querySelectorAll('.cine-dot');
  const prevBtn = document.getElementById('cine-prev');
  const nextBtn = document.getElementById('cine-next');
  const progressBar = document.getElementById('cine-progress');

  let currentIdx = 0;
  const slideDuration = 6000;
  let progressTween;

  function runProgressBar() {
    if (typeof gsap !== 'undefined') {
      if (progressTween) progressTween.kill();
      gsap.set(progressBar, { width: '0%' });
      progressTween = gsap.to(progressBar, {
        width: '100%',
        duration: slideDuration / 1000,
        ease: 'none',
        onComplete: nextSlide
      });
    }
  }

  function displaySlide(index) {
    slides.forEach((s) => s.classList.remove('active'));
    dots.forEach((d) => d.classList.remove('active'));

    currentIdx = (index + slides.length) % slides.length;
    slides[currentIdx].classList.add('active');
    if (dots[currentIdx]) dots[currentIdx].classList.add('active');

    runProgressBar();
  }

  function nextSlide() {
    displaySlide(currentIdx + 1);
  }

  function prevSlide() {
    displaySlide(currentIdx - 1);
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', function () {
      const targetIndex = parseInt(this.getAttribute('data-index'), 10);
      displaySlide(targetIndex);
    });
  });

  displaySlide(0);

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-cine-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cine-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-cine-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.cine-header',
          start: 'top 85%'
        }
      }
    );
  }
});








document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('[data-faq-item]');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-answer-panel');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('is-active');

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-active');
          otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          otherItem.querySelector('.faq-answer-panel').style.maxHeight = null;
        }
      });

      if (!isActive) {
        item.classList.add('is-active');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else {
        item.classList.remove('is-active');
        trigger.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      }
    });
  });

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-faq-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.faq-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-faq-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.faq-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-faq-reveal="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.faq-header',
          start: 'top 85%'
        }
      }
    );

    gsap.utils.toArray('[data-faq-item]').forEach((card, index) => {
      gsap.fromTo(card, 
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          delay: (index % 3) * 0.12,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }
});








document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-cta-anim="card"]', 
      { y: 50, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cta-section',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo('[data-cta-anim="elem"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power2.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.cta-section',
          start: 'top 85%'
        }
      }
    );
  }
});
