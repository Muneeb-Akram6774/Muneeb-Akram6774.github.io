export function initMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');

  navToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !mobileNav.contains(e.target)) {
      mobileNav.classList.remove('active');
    }
  });
}
