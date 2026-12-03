// Cregrowth - Pure Static Multi-Page Navigation (Zero Database / Zero Customer Data Collection)
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      menuBtn.textContent = isOpen ? 'Close' : 'Menu';
    });
  }
});
