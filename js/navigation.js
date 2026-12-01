(() => {
  const navigationToggle = document.querySelector('.site-nav .menu-icon');
  if (!navigationToggle) return;

  const navigation = navigationToggle.closest('.site-nav');
  document.body.classList.add('has-menu-toggle');

  navigationToggle.addEventListener('click', () => {
    const expanded = navigationToggle.getAttribute('aria-expanded') === 'true';
    navigationToggle.setAttribute('aria-expanded', String(!expanded));
  });

  navigation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigationToggle.offsetWidth &&
        navigationToggle.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      navigationToggle.setAttribute('aria-expanded', 'false');
      navigationToggle.focus();
    }
  });
})();
