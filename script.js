  /* ─── GSAP SETUP ─── */
  gsap.registerPlugin(ScrollTrigger);
  /* Navbar scroll */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
  /* Mobile menu */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));

  function closeMobile() {
      mobileMenu.classList.remove('open');
  }
  document.addEventListener('click', e => {
      if (!navbar.contains(e.target)) closeMobile();
  });
  /* ─── HERO ANIMATIONS ─── */
  const heroTL = gsap.timeline({
      delay: 0.2
  });
  heroTL.to('#heroTitle', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      onStart() {
          document.getElementById('heroTitle').style.transform = 'translateY(40px)';
      }
  }).to('#heroSub', {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power2.out'
  }, '-=0.5').to('#heroActions', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out'
  }, '-=0.4').to('#heroVisual', {
      opacity: 1,
      x: 0,
      duration: 0.9,
      ease: 'power3.out',
      onStart() {
          document.getElementById('heroVisual').style.transform = 'translateX(60px)';
      }
  }, '-=0.7');
  /* Fix initial states */
  gsap.set('#heroTitle', {
      opacity: 0,
      y: 40
  });
  gsap.set('#heroSub', {
      opacity: 0,
      y: 30
  });
  gsap.set('#heroActions', {
      opacity: 0,
      y: 20
  });
  gsap.set('#heroVisual', {
      opacity: 0,
      x: 60
  });
  heroTL.restart();
  /* ─── SERVICE CARDS ─── */
  gsap.from('.service-card', {
      scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
      },
      opacity: 0,
      y: 50,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power2.out',
  });
  gsap.from('.services-header', {
      scrollTrigger: {
          trigger: '#services',
          start: 'top 78%'
      },
      opacity: 0,
      y: 30,
      duration: 0.7,
      ease: 'power2.out',
  });
  /* ─── ABOUT ─── */
  gsap.from('.about-img-wrap', {
      scrollTrigger: {
          trigger: '#about',
          start: 'top 75%'
      },
      opacity: 0,
      x: -60,
      duration: 0.85,
      ease: 'power3.out',
  });
  gsap.from('.about-text', {
      scrollTrigger: {
          trigger: '#about',
          start: 'top 75%'
      },
      opacity: 0,
      x: 60,
      duration: 0.85,
      ease: 'power3.out',
  });
  /* ─── STATS COUNTER ─── */
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  let countersStarted = false;
  ScrollTrigger.create({
      trigger: '#stats',
      start: 'top 72%',
      onEnter() {
          if (countersStarted) return;
          countersStarted = true;
          statNums.forEach(el => {
              const target = +el.dataset.target;
              const suffix = target >= 1000 ? '+' : '+';
              gsap.to({
                  val: 0
              }, {
                  val: target,
                  duration: 2.2,
                  ease: 'power2.out',
                  onUpdate() {
                      const v = Math.round(this.targets()[0].val);
                      el.textContent = target >= 1000 ? (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v) + '+' : v + '+';
                  }
              });
          });
      }
  });
  gsap.from('.stat-card', {
      scrollTrigger: {
          trigger: '#stats',
          start: 'top 75%'
      },
      opacity: 0,
      y: 40,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power2.out',
  });
  /* ─── CTA ─── */
  gsap.from('.cta-box', {
      scrollTrigger: {
          trigger: '#cta',
          start: 'top 78%'
      },
      opacity: 0,
      y: 40,
      scale: 0.97,
      duration: 0.8,
      ease: 'power3.out',
  });
  /* ─── FOOTER ─── */
  gsap.from('footer', {
      scrollTrigger: {
          trigger: 'footer',
          start: 'top 90%'
      },
      opacity: 0,
      y: 30,
      duration: 0.7,
      ease: 'power2.out',
  });