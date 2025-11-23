(function () {
  const listElements = document.querySelectorAll('.menu__item--show');
  const menuToggle = document.querySelector('.menu__hamburguer');
  const menuList = document.querySelector('.menu__links');

  function toggleSubMenu(element) {
    const subMenu = element.children[1];
    let height = 0;
    element.classList.toggle('menu__item--active');

    if (subMenu.clientHeight === 0) {
      height = subMenu.scrollHeight;
    }

    subMenu.style.height = `${height}px`;
  }

  function addClickEventsToMenuItems() {
    listElements.forEach(element => {
      element.addEventListener('click', () => toggleSubMenu(element));
    });
  }

  function resetSubMenuStyles() {
    listElements.forEach(element => {
      if (element.children[1].getAttribute('style')) {
        element.children[1].removeAttribute('style');
        element.classList.remove('menu__item--active');
      }
    });
  }

  function closeMenu() {
    menuList.classList.remove('menu__links--show');
  }

  function toggleMenu() {
    menuList.classList.toggle('menu__links--show');
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 800) {
      resetSubMenuStyles();
      closeMenu();
    } else {
      addClickEventsToMenuItems();
    }
  });

  if (window.innerWidth <= 800) {
    addClickEventsToMenuItems();
  }

  menuToggle.addEventListener('click', toggleMenu);

  // ========================
  // CARRUSEL DE IMÁGENES
  // ========================
  const track = document.querySelector('.carrusel-track');
  const prevBtn = document.querySelector('.carrusel-btn.prev');
  const nextBtn = document.querySelector('.carrusel-btn.next');
  const images = document.querySelectorAll('.carrusel-track img');
  let currentIndex = 0;

  function updateCarousel() {
    images.forEach((img, index) => {
      img.classList.toggle('active', index === currentIndex);
    });
  }

  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateCarousel();
  });

  prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateCarousel();
  });

  window.addEventListener('load', updateCarousel);

  // ========================
  // ANIMACIÓN DE CIFRAS
  // ========================
  const els = document.querySelectorAll('.cifra__value');
  if (!els.length) return;

  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const formatNumber = n => new Intl.NumberFormat('es-VE').format(n);

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const prefix = el.dataset.prefix || '';
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(t);
      const value = Math.round(target * eased);
      el.textContent = `${prefix}${formatNumber(value)}`;
      if (t < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const once = new WeakSet();
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !once.has(entry.target)) {
        once.add(entry.target);
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.3 });

  els.forEach(el => io.observe(el));
})();
