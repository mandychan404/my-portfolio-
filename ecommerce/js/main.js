/**
 * NOIR Atelier — E-commerce Homepage Interactions
 */

(function () {
  'use strict';

  // --- State ---
  let cartCount = 0;

  // --- DOM References ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const cartCountEl = document.getElementById('cart-count');
  const addToCartBtns = document.querySelectorAll('.add-to-cart');
  const newsletterForm = document.getElementById('newsletter-form');
  const toast = document.getElementById('toast');

  // --- Mobile Menu ---
  function openMenu() {
    mobileNav.classList.add('open');
    mobileOverlay.classList.remove('opacity-0', 'pointer-events-none');
    mobileOverlay.classList.add('opacity-100');
    iconOpen.classList.add('hidden');
    iconClose.classList.remove('hidden');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileNav.classList.remove('open');
    mobileOverlay.classList.add('opacity-0', 'pointer-events-none');
    mobileOverlay.classList.remove('opacity-100');
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (mobileNav.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMenu);
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMenu();
    }
  });

  // --- Cart ---
  function updateCartBadge() {
    cartCountEl.textContent = cartCount;
    cartCountEl.classList.remove('bump');
    void cartCountEl.offsetWidth; // reflow for animation restart
    cartCountEl.classList.add('bump');
  }

  addToCartBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('[data-product]');
      const name = card ? card.dataset.product : '商品';
      cartCount += 1;
      updateCartBadge();
      showToast(`已將「${name}」加入購物車`);
    });
  });

  // --- Toast ---
  let toastTimeout;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.remove('translate-y-full', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('translate-y-full', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2800);
  }

  // --- Newsletter ---
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.email.value.trim();
      if (!email) return;
      showToast('感謝訂閱！我們將寄送最新資訊至您的信箱。');
      newsletterForm.reset();
    });
  }

  // --- Header scroll shadow ---
  const header = document.querySelector('header');
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 10) {
        header.classList.add('shadow-sm');
      } else {
        header.classList.remove('shadow-sm');
      }
    },
    { passive: true }
  );
})();
