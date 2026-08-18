document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo('[data-hw-anim="badge"]', 
      { y: -20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6 }
    );

    tl.fromTo('[data-hw-anim="title"]', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8 }, 
      '-=0.4'
    );

    tl.fromTo('[data-hw-anim="desc"]', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.7 }, 
      '-=0.5'
    );

    tl.fromTo('[data-hw-anim="actions"]', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6 }, 
      '-=0.4'
    );
  }
});







document.addEventListener('DOMContentLoaded', () => {
  const tiltWrappers = document.querySelectorAll('[data-tilt-card]');

  // Active 3D mouse parallax tracking
  if (window.innerWidth > 768) {
    tiltWrappers.forEach((wrapper) => {
      const card = wrapper.querySelector('.tilt-card-inner');
      const glare = wrapper.querySelector('.tilt-glare');

      wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -12;
        const rotateY = ((x - centerX) / centerX) * 12;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        if (glare) {
          const glareX = (x / rect.width) * 100;
          const glareY = (y / rect.height) * 100;
          glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.18) 0%, transparent 60%)`;
        }
      });

      wrapper.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-tilt-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tilt-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-tilt-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.tilt-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-tilt-reveal="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.tilt-header',
          start: 'top 85%'
        }
      }
    );

    gsap.utils.toArray('[data-tilt-card]').forEach((card, index) => {
      gsap.fromTo(card, 
        { y: 45, opacity: 0 },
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
  // Populate data-labels for mobile table view
  const table = document.querySelector('.hw-spec-table');
  if (table) {
    const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
    table.querySelectorAll('tbody tr').forEach(row => {
      row.querySelectorAll('td').forEach((td, index) => {
        if (headers[index] && index !== 0 && index !== headers.length - 1) {
          td.setAttribute('data-label', headers[index]);
        }
      });
    });
  }

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-spec-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hw-spec-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-spec-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.hw-spec-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-spec-reveal="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.hw-spec-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-spec-reveal="table"]', 
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.hw-spec-table-wrap',
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
});








document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-classy-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.atelier-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-classy-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.atelier-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-classy-reveal="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.atelier-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-classy-reveal="feature"]', 
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.atelier-editorial-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.utils.toArray('[data-classy-reveal="pillar"]').forEach((pillar, index) => {
      gsap.fromTo(pillar, 
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: pillar,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    gsap.fromTo('[data-classy-reveal="footer"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.atelier-footer-bar',
          start: 'top 90%'
        }
      }
    );
  }
});








document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-hw-final="shell"]', 
      { y: 40, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hw-final-section',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo('[data-hw-final="elem"]', 
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        delay: 0.15,
        scrollTrigger: {
          trigger: '.hw-final-section',
          start: 'top 85%'
        }
      }
    );
  }
});