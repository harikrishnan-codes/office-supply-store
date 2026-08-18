document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-ergo-anim="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ergon-split-section',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-ergo-anim="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.ergon-split-section',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-ergo-anim="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.ergon-split-section',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-ergo-anim="metrics"]', 
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power2.out',
        delay: 0.3,
        scrollTrigger: {
          trigger: '.ergon-split-section',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-ergo-anim="actions"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        delay: 0.4,
        scrollTrigger: {
          trigger: '.ergon-split-section',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-ergo-anim="visual"]', 
      { scale: 0.95, opacity: 0, x: 30 },
      {
        scale: 1,
        opacity: 1,
        x: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.ergon-split-section',
          start: 'top 85%'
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

    gsap.fromTo('[data-aurora-reveal="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.aurora-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-aurora-reveal="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.aurora-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-aurora-reveal="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.aurora-header',
          start: 'top 85%'
        }
      }
    );

    gsap.utils.toArray('[data-aurora-card]').forEach((card, index) => {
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
  const coordBtns = document.querySelectorAll('.hud-coord-btn');
  const streamId = document.getElementById('hud-stream-id');
  const gaugeCircle = document.getElementById('hud-gauge-circle');
  const metricVal = document.getElementById('hud-metric-val');
  const metricUnit = document.getElementById('hud-metric-unit');
  const focusTitle = document.getElementById('hud-focus-title');
  const focusDesc = document.getElementById('hud-focus-desc');
  const ms1 = document.getElementById('hud-ms-1');
  const ms2 = document.getElementById('hud-ms-2');

  const hudData = [
    {
      id: 'NODE // C-01 SIGHTLINE',
      val: '15°',
      unit: 'ARC DEFLECTION',
      offset: '140',
      stroke: 'var(--accent-green)',
      title: 'Cervical Trapezius De-Stressing',
      desc: 'Aligns primary optical gaze along a natural 15-degree downward sightline arc, eliminating chronic cervical tension across extended runtime windows.',
      m1: '-38%',
      m2: '99.4%'
    },
    {
      id: 'NODE // R-02 CARPAL',
      val: '-6°',
      unit: 'KEYBED DECLINE',
      offset: '90',
      stroke: 'var(--accent-yellow)',
      title: 'Ulnar Neutrality Alignment',
      desc: 'Negative keybed slope matches forearm resting tendons to eliminate sustained pressure on the median carpal tunnel nerve sheath.',
      m1: '0.02mm',
      m2: '100% NEUTRAL'
    },
    {
      id: 'NODE // L-03 LUMBAR',
      val: '105°',
      unit: 'TRUNK INCLINE',
      offset: '40',
      stroke: '#c95bf5',
      title: 'L4-L5 Vertebral Decompression',
      desc: 'Maintains open pelvic-femoral geometry through micro-cadence elevation cycles, avoiding static disc hydration loss.',
      m1: '-44%',
      m2: '240 KG STABLE'
    }
  ];

  coordBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      coordBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const index = parseInt(btn.getAttribute('data-point'), 10);
      const data = hudData[index];

      if (data) {
        streamId.textContent = data.id;
        metricVal.textContent = data.val;
        metricUnit.textContent = data.unit;
        gaugeCircle.style.strokeDashoffset = data.offset;
        gaugeCircle.style.stroke = data.stroke;
        focusTitle.textContent = data.title;
        focusDesc.textContent = data.desc;
        ms1.textContent = data.m1;
        ms2.textContent = data.m2;
        ms1.style.color = data.stroke;
      }
    });
  });

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-hud-anim="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hud-matrix-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-hud-anim="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.hud-matrix-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-hud-anim="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.hud-matrix-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-hud-anim="screen"]', 
      { scale: 0.96, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hud-interactive-workbench',
          start: 'top 88%'
        }
      }
    );
  }
});








document.addEventListener('DOMContentLoaded', () => {
  const panels = document.querySelectorAll('.accordion-panel');

  panels.forEach((panel) => {
    panel.addEventListener('click', () => {
      panels.forEach((p) => p.classList.remove('active'));
      panel.classList.add('active');
    });
  });

  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.fromTo('[data-acc-anim="badge"]', 
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.accordion-gallery-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-acc-anim="title"]', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '.accordion-gallery-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-acc-anim="desc"]', 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.accordion-gallery-header',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo('[data-acc-anim="strip"]', 
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        delay: 0.15,
        scrollTrigger: {
          trigger: '.accordion-strip',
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

    gsap.fromTo('[data-ergon-final="card"]', 
      { y: 40, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ergon-final-section',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo('[data-ergon-final="elem"]', 
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        delay: 0.15,
        scrollTrigger: {
          trigger: '.ergon-final-section',
          start: 'top 85%'
        }
      }
    );
  }
});