(function () {
  const focusables = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

  document.querySelectorAll('.lang-trigger').forEach((btn) => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.lang').forEach((w) => {
      if (!w.contains(e.target)) w.classList.remove('open');
    });
  });

  const drawer = document.getElementById('drawer');
  const openBtn = document.getElementById('openMenu');
  const closeBtn = document.getElementById('closeMenu');
  let lastFocus = null;

  function trap(container, event) {
    if (event.key !== 'Tab') return;
    const nodes = [...container.querySelectorAll(focusables)];
    if (!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      last.focus(); event.preventDefault();
    }
    if (!event.shiftKey && document.activeElement === last) {
      first.focus(); event.preventDefault();
    }
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add('show');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawer.querySelector('a,button,input')?.focus();
  }
  function closeDrawer() {
    drawer.classList.remove('show');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  openBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  drawer?.querySelector('.backdrop')?.addEventListener('click', closeDrawer);

  const privacyModal = document.getElementById('privacyModal');
  const openPrivacy = document.querySelectorAll('[data-open-privacy]');
  const closePrivacyBtns = document.querySelectorAll('[data-close-privacy]');

  function openModal() {
    lastFocus = document.activeElement;
    privacyModal.classList.add('open');
    privacyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    privacyModal.querySelector('.icon-btn')?.focus();
  }
  function closeModal() {
    privacyModal.classList.remove('open');
    privacyModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  openPrivacy.forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
  closePrivacyBtns.forEach((el) => el.addEventListener('click', closeModal));
  privacyModal?.querySelector('.backdrop')?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer?.classList.contains('show')) closeDrawer();
      if (privacyModal?.classList.contains('open')) closeModal();
      document.querySelectorAll('.lang').forEach((w) => w.classList.remove('open'));
    }
    if (drawer?.classList.contains('show')) trap(drawer, e);
    if (privacyModal?.classList.contains('open')) trap(privacyModal, e);
  });

  document.querySelectorAll('.faq-item .faq-q').forEach((q) => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wrap = item.parentElement;
      wrap.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      item.classList.add('open');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll('.card, .form-card').forEach((el) => {
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'transform .45s ease';
    observer.observe(el);
  });
})();
