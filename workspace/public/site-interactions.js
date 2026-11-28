(() => {
  const header = document.querySelector('.sitehead');
  const menu = document.querySelector('.menu');
  let queued = false;
  const updateHeader = () => {
    header?.classList.toggle('is-scrolled', scrollY > 48);
    queued = false;
  };
  updateHeader();
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(updateHeader); }
  }, { passive: true });
  const closeMenu = () => menu?.setAttribute('aria-expanded', 'false');
  document.querySelector('#nav')?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menu.focus();
    }
  });

})();
