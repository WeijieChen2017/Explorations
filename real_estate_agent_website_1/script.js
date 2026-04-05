// ========================================
// Header scroll effect
// ========================================

const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
});

// ========================================
// Mobile menu toggle
// ========================================

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-menu__link');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('header__menu-btn--active');
  mobileMenu.classList.toggle('mobile-menu--open');
  document.body.style.overflow = mobileMenu.classList.contains('mobile-menu--open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('header__menu-btn--active');
    mobileMenu.classList.remove('mobile-menu--open');
    document.body.style.overflow = '';
  });
});

// ========================================
// Smooth scroll for anchor links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

// ========================================
// Scroll reveal animations
// ========================================

const revealElements = document.querySelectorAll(
  '.about__image-col, .about__content, ' +
  '.services__card, ' +
  '.listings__card, ' +
  '.testimonials__card, ' +
  '.contact__content, .contact__form-col'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal--visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ========================================
// Contact form handling
// ========================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData.entries());

  // Show success message
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = 'Message Sent!';
  btn.style.backgroundColor = '#4a7c59';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.backgroundColor = '';
    btn.disabled = false;
    contactForm.reset();
  }, 3000);
});

// ========================================
// Active nav link on scroll
// ========================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.header__link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--color-gold)';
    }
  });
});
