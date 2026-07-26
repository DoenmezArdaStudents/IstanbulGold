// =====================================================
// ISTANBUL GOLD — Interaktions-Logik
// =====================================================
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sticky Navigation ---- */
  const nav = document.querySelector('.site-nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile Menu ---- */
  const burger = document.querySelector('.nav-burger');
  const panel = document.querySelector('.mobile-panel');
  burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    panel?.classList.toggle('open');
    document.body.style.overflow = panel?.classList.contains('open') ? 'hidden' : '';
  });
  panel?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger?.classList.remove('open');
    panel?.classList.remove('open');
    document.body.style.overflow = '';
  }));

  /* ---- Scroll Reveal ---- */
  const revealEls = document.querySelectorAll('.reveal, .thread');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---- Contact Form (demo submit) ---- */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      const original = btn.textContent;
      btn.textContent = 'Wird gesendet …';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Anfrage gesendet ✓';
        form.reset();
        setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 3200);
      }, 900);
    });
  }

});
