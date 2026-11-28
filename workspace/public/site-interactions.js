(() => {
  const header = document.querySelector('.sitehead');
  const menu = document.querySelector('.menu');
  let queued = false;
  const updateHeader = () => {
    const isScrolled = (window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0) > 24;
    header?.classList.toggle('is-scrolled', isScrolled);
    queued = false;
  };
  updateHeader();
  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateHeader);
    }
  }, { passive: true });
  const closeMenu = () => menu?.setAttribute('aria-expanded', 'false');
  document.querySelector('#nav')?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  const approach = document.querySelector('.approach-editorial');
  if (approach) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            approach.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      observer.observe(approach);
    } else {
      approach.classList.add('is-visible');
    }
  }
})();
