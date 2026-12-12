/* ===================================================
   main.js — Elies.dev Portfolio
   Shared visual effects (cursor glow, scroll progress,
   scroll reveal, counters, magnetic buttons)
   =================================================== */
(function () {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const page = document.body.dataset.page || '';

  // ── Cursor glow (mouse only) ──
  if (finePointer && !reducedMotion) {
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    document.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });
  }

  // ── Scroll progress ──
  const prog = document.createElement('div');
  prog.className = 'scroll-progress';
  prog.setAttribute('aria-hidden', 'true');
  document.body.appendChild(prog);
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // ── Scroll reveal ──
  const revealConf = {
    index: { sel: '.svc, .proc-item, .home-proj-card, .cta-inner', mod: 4, step: 0.09, margin: '0px 0px -40px 0px' },
    skills: { sel: '.sk-card, .ap, .tool', mod: 6, step: 0.06, margin: '0px' }
  }[page];
  if (revealConf && !reducedMotion && 'IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: revealConf.margin });
    document.querySelectorAll(revealConf.sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % revealConf.mod) * revealConf.step + 's';
      revObs.observe(el);
    });
  }

  // ── Animated counters (plain numbers, "+" or "%") ──
  function countUp(el) {
    const m = el.textContent.trim().match(/^(\d+)([+%]?)$/);
    if (!m) return;
    const num = parseInt(m[1], 10), suf = m[2];
    if (num <= 1) return;
    let s = null;
    const tick = ts => {
      if (!s) s = ts;
      const p = Math.min((ts - s) / 1600, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(ease * num) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const cntObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { countUp(e.target); cntObs.unobserve(e.target); } });
    }, { threshold: 0.8 });
    document.querySelectorAll('.stat-n').forEach(el => cntObs.observe(el));
  }

  // ── Magnetic buttons (mouse only) ──
  if (finePointer && !reducedMotion) {
    const sel = page === 'index' ? '.btn-p, .btn-s, .cta-hdr' : page === 'skills' ? '.btn-p' : '';
    if (sel) document.querySelectorAll(sel).forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.18;
        btn.style.transform = `translate(${x}px,${y}px) translateY(-2px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }
})();
