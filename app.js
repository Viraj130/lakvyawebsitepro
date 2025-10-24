// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');

// Carousel DOM Elements
const carousel3D = document.getElementById('carousel3d');
const carouselPrevBtn = document.querySelector('.carousel-3d-btn.prev');
const carouselNextBtn = document.querySelector('.carousel-3d-btn.next');

// Carousel Rotation State & Function
let currentRotation3D = 0;
function rotate3DCarousel(direction) {
  currentRotation3D += direction * 60; // 60 degrees per slide assuming 6 slides
  if (carousel3D) {
    carousel3D.style.transform = `rotateY(${currentRotation3D}deg)`;
  }
}

// Loading Screen
window.addEventListener('load', () => {
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 800);
  }, 2000);
});

// Navigation Functionality
let lastScrollTop = 0;
let ticking = false;

function updateNavbar() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (scrollTop > lastScrollTop && scrollTop > 200) {
    navbar.classList.add('hidden');
  } else {
    navbar.classList.remove('hidden');
  }

  lastScrollTop = scrollTop;
  ticking = false;
}

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateNavbar);
    ticking = true;
  }
}

window.addEventListener('scroll', requestTick);

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
  document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on navigation links
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Active Navigation Link - Improved Reliability
function setActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 150;

  let currentSection = '';

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      currentSection = id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveNavLink);

// Improved Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      const navbarHeight = navbar.offsetHeight;
      const offsetTop = targetSection.offsetTop - navbarHeight - 20;

      window.scrollTo({
        top: Math.max(0, offsetTop),
        behavior: 'smooth'
      });

      setTimeout(() => {
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        link.classList.add('active');
      }, 500);
    }
  });
});

// Typewriter Effect
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = '';
  element.style.borderRight = '2px solid var(--color-primary)';

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      setTimeout(() => {
        element.style.borderRight = 'none';
      }, 2000);
    }
  }
  type();
}

window.addEventListener('load', () => {
  setTimeout(() => {
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
      const text = typewriterElement.getAttribute('data-text');
      typeWriter(typewriterElement, text, 80);
    }
  }, 2500);
});

// Intersection Observer for Animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.getAttribute('data-delay')) || 0;
      setTimeout(() => {
        entry.target.classList.add('in-view');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const animatedElements = document.querySelectorAll(
  '.animate-fade-in, .animate-slide-up, .animate-slide-left, .animate-slide-right, .animate-scale-in, .animate-float'
);
animatedElements.forEach(element => observer.observe(element));

// Counter Animation for Statistics
function animateCounter(element, target, duration = 2000) {
  const start = parseInt(element.textContent) || 0;
  const increment = (target - start) / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'));
          animateCounter(stat, target);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statsObserver.observe(statsSection);
}

// Parallax Effect for Hero Section
function updateParallax() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.floating-element');

  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + (index * 0.1);
    const yPos = -(scrolled * speed);
    element.style.transform = `translateY(${yPos}px)`;
  });
}

let parallaxTicking = false;

function requestParallaxTick() {
  if (!parallaxTicking) {
    requestAnimationFrame(() => {
      updateParallax();
      parallaxTicking = false;
    });
    parallaxTicking = true;
  }
}

window.addEventListener('scroll', requestParallaxTick);

// Service Cards Hover Effects
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(-10px) scale(1)';
  });
});

// Technology Cards Interactive Animation
const techCards = document.querySelectorAll('.tech-card');
techCards.forEach((card, index) => {
  card.addEventListener('mouseenter', function() {
    const rotation = Math.random() * 10 - 5; // Random between -5 and 5 degrees
    this.style.transform = `translateY(-10px) rotate(${rotation}deg) scale(1.1)`;
    this.style.zIndex = '10';
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(-5px) rotate(2deg) scale(1)';
    this.style.zIndex = '1';
  });
});

// Portfolio Items Lightbox Effect
const portfolioItems = document.querySelectorAll('.portfolio-item');
portfolioItems.forEach(item => {
  item.addEventListener('click', function() {
    this.style.boxShadow = '0 0 30px rgba(33, 128, 141, 0.6)';
    setTimeout(() => {
      this.style.boxShadow = '';
    }, 300);
  });
});

// Contact Form Handling
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const formData = new FormData(this);
  const name = formData.get('name');
  const email = formData.get('email');
  const subject = formData.get('subject');
  const message = formData.get('message');

  if (!name || !email || !subject || !message) {
    showNotification('Please fill in all fields.', 'error');
    return;
  }
  if (!isValidEmail(email)) {
    showNotification('Please enter a valid email address.', 'error');
    return;
  }

  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;

  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    this.reset();
    showNotification('Thank you! Your message has been sent successfully.', 'success');
  }, 2000);
});

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => notification.remove());

  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-message">${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `;

  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: var(--space-16);
    box-shadow: var(--shadow-lg);
    z-index: 10000;
    min-width: 300px;
    transform: translateX(400px);
    transition: transform 0.3s ease;
  `;

  if (type === 'error') {
    notification.style.borderColor = 'var(--color-error)';
    notification.style.background = `rgba(var(--color-error-rgb), 0.1)`;
  } else if (type === 'success') {
    notification.style.borderColor = 'var(--color-success)';
    notification.style.background = `rgba(var(--color-success-rgb), 0.1)`;
  }

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 10);

  const closeBtn = notification.querySelector('.notification-close');
  closeBtn.addEventListener('click', () => {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => notification.remove(), 300);
  });

  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Scroll to Top Button
function createScrollToTopButton() {
  const scrollBtn = document.createElement('button');
  scrollBtn.className = 'scroll-to-top';
  scrollBtn.innerHTML = '↑';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');

  scrollBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--color-primary);
    color: white;
    border: none;
    font-size: var(--font-size-xl);
    font-weight: bold;
    cursor: pointer;
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    opacity: 0;
    transform: scale(0);
    transition: all 0.3s ease;
  `;

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function toggleScrollButton() {
    if (window.pageYOffset > 500) {
      scrollBtn.style.opacity = '1';
      scrollBtn.style.transform = 'scale(1)';
    } else {
      scrollBtn.style.opacity = '0';
      scrollBtn.style.transform = 'scale(0)';
    }
  }

  window.addEventListener('scroll', toggleScrollButton);
  document.body.appendChild(scrollBtn);
}

createScrollToTopButton();

// Preload Animations
function preloadAnimations() {
  document.body.offsetHeight; // trigger reflow
  document.body.classList.add('loaded');
}

// Keyboard Navigation Support
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && navMenu.classList.contains('active')) {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Performance Optimization: Throttle Scroll Events
function throttle(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);              
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

const throttledSetActiveNavLink = throttle(setActiveNavLink, 100);
window.removeEventListener('scroll', setActiveNavLink);
window.addEventListener('scroll', throttledSetActiveNavLink);

document.addEventListener('DOMContentLoaded', function () {
  preloadAnimations();

  setTimeout(() => {
    setActiveNavLink();
  }, 100);

  if (carouselPrevBtn) {
    carouselPrevBtn.addEventListener('click', () => rotate3DCarousel(-1));
  }
  if (carouselNextBtn) {
    carouselNextBtn.addEventListener('click', () => rotate3DCarousel(1));
  }

  setTimeout(() => {
    const heroElements = document.querySelectorAll('.hero .animate-slide-up');
    heroElements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('in-view');
      }, index * 200);
    });
  }, 2500);
});