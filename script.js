/**
 * TIRAMISU MONTREAL - LUXURY ITALIAN DESSERT BOUTIQUE
 * Client-side Interactivity & Dynamics
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Copyright Year
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // 2. Sticky Header Effect
  const header = document.querySelector('.header');
  const backToTopBtn = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('active');
    } else {
      backToTopBtn?.classList.remove('active');
    }
  });

  // 3. Mobile Navigation Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    menuToggle?.classList.toggle('active');
    mobileDrawer?.classList.toggle('active');
    mobileOverlay?.classList.toggle('active');
    document.body.style.overflow = mobileDrawer?.classList.contains('active') ? 'hidden' : '';
  }

  menuToggle?.addEventListener('click', toggleMobileMenu);
  mobileOverlay?.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer?.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // 4. Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 5. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 6. Signature Collection Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 7. Lightbox Gallery Viewer
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('h4')?.textContent || 'Tiramisu Montreal';

      if (img && lightbox && lightboxImg && lightboxCaption) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = title;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox?.classList.remove('active');
    document.body.style.overflow = '';
  }

  // 8. Order Form Price & Flavor Calculation & Submission
  const orderForm = document.getElementById('order-form');
  const formSuccess = document.getElementById('form-success');
  const flavorSelect = document.getElementById('order-flavor');
  const sizeSelect = document.getElementById('order-size');
  const priceDisplay = document.getElementById('calculated-price');

  const basePrices = {
    'classic': { 'small': 38, 'medium': 65, 'party': 120 },
    'pistachio': { 'small': 45, 'medium': 75, 'party': 140 },
    'chocolate': { 'small': 42, 'medium': 70, 'party': 130 },
    'amaretto': { 'small': 44, 'medium': 72, 'party': 135 },
    'matcha': { 'small': 42, 'medium': 70, 'party': 130 },
    'limoncello': { 'small': 42, 'medium': 70, 'party': 130 }
  };

  function updateCalculatedPrice() {
    if (!flavorSelect || !sizeSelect || !priceDisplay) return;

    const flavor = flavorSelect.value || 'classic';
    const size = sizeSelect.value || 'medium';

    const price = basePrices[flavor]?.[size] || 65;
    priceDisplay.textContent = `$${price} CAD`;
  }

  flavorSelect?.addEventListener('change', updateCalculatedPrice);
  sizeSelect?.addEventListener('change', updateCalculatedPrice);

  orderForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = orderForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="lucide-loader-2"></i> Sending Inquiry...';
    }

    setTimeout(() => {
      orderForm.reset();
      updateCalculatedPrice();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Order Inquiry';
      }

      if (formSuccess) {
        formSuccess.style.display = 'block';
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 6000);
      }
    }, 1200);
  });

  // 9. Back To Top Action
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // 10. Button Ripple Effect
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function (e) {
      const circle = document.createElement('span');
      circle.classList.add('ripple-effect');

      const rect = this.getBoundingClientRect();
      const diameter = Math.max(rect.width, rect.height);

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
      circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;

      this.appendChild(circle);

      setTimeout(() => circle.remove(), 600);
    });
  });
});
