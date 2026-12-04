// Sterling Memories: homepage interactions (no dependencies)
(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Hero video: only load a source once one is configured (data-src) ----
  const video = document.querySelector('.hero-media');
  if (video && video.dataset.src && !reduceMotion) {
    const src = document.createElement('source');
    src.src = video.dataset.src;
    src.type = 'video/mp4';
    video.appendChild(src);
    video.load();
    video.play().catch(() => {});
  }

  // ---- Mobile menu ----
  const toggle = document.querySelector('.menu-toggle');
  const toggleIcon = toggle?.querySelector('.icon');
  toggle?.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggleIcon.className = 'icon ' + (open ? 'icon-close' : 'icon-menu');
  });

  // ---- Services dropdown (click / keyboard; hover handled in CSS on desktop) ----
  document.querySelectorAll('.has-dropdown').forEach((item) => {
    const btn = item.querySelector('.dropdown-toggle');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.has-dropdown.open').forEach((i) => {
      i.classList.remove('open');
      i.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.body.click();
  });

  // ---- Scroll reveal ----
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // ---- Testimonial carousel ----
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const slides = [...root.querySelectorAll('.slide')];
    const dotsWrap = root.querySelector('.c-dots');
    let i = 0, timer;
    const dots = slides.map((_, n) => {
      const d = document.createElement('button');
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', `Testimonial ${n + 1}`);
      d.addEventListener('click', () => { go(n); restart(); });
      dotsWrap.appendChild(d);
      return d;
    });
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k !== i); });
      dots.forEach((d, k) => d.setAttribute('aria-selected', k === i));
    }
    function restart() {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(() => go(i + 1), 7000);
    }
    root.querySelector('[data-prev]').addEventListener('click', () => { go(i - 1); restart(); });
    root.querySelector('[data-next]').addEventListener('click', () => { go(i + 1); restart(); });
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', restart);
    go(0); restart();
  });

  // ---- Footer year ----
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
