// =========================================================
// LAMOLINAIRIE — interactions du site
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Menu mobile ---- */
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Apparition douce des sections au scroll ---- */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---- Copie dans le presse-papier (téléphone / email) ---- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    try { document.execCommand('copy'); } catch (e) { /* silencieux */ }
    document.body.removeChild(el);
  }

  let toastEl = null;
  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.remove('is-visible');
    // force reflow pour pouvoir relancer l'animation si on clique plusieurs fois
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  document.querySelectorAll('.js-copy').forEach((el) => {
    el.addEventListener('click', () => {
      const value = el.getAttribute('data-copy');
      const message = el.getAttribute('data-copy-msg') || 'Copié';
      if (value) {
        copyText(value);
        showToast(message);
      }
    });
  });

  /* ---- Léger effet de tilt sur le mockup du hero (souris uniquement) ---- */
  const visual = document.getElementById('hero-visual');
  const mockWindow = visual ? visual.querySelector('.mock-window') : null;
  const canHover = window.matchMedia('(hover: hover)').matches;

  if (visual && mockWindow && canHover && !prefersReducedMotion) {
    visual.addEventListener('mousemove', (e) => {
      const rect = visual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * -10 - 6;
      const rotateX = y * 8 + 4;
      mockWindow.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    visual.addEventListener('mouseleave', () => {
      mockWindow.style.transform = 'rotateX(4deg) rotateY(-6deg)';
    });
  }
});
