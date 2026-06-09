/* ===========================
   Navigation
   =========================== */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');
const allNavLinks = document.querySelectorAll('.nav__links a');

// Sticky nav + active link on scroll
window.addEventListener('scroll', () => {
  // Scrolled class for background
  nav.classList.toggle('scrolled', window.scrollY > 20);

  // Highlight active section link
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  allNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu on link click
allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ===========================
   Scroll Reveal
   =========================== */
const revealElements = document.querySelectorAll(
  '.skill-card, .project-card, .about__grid, .contact__grid, .hero__content, .hero__visual'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children of grids
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * i);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => observer.observe(el));

/* ===========================
   Contact Form
   =========================== */
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function validateField(id, errorId, message) {
  const field = document.getElementById(id);
  const error = document.getElementById(errorId);
  const value = field.value.trim();

  if (!value) {
    field.classList.add('error');
    error.textContent = message;
    return false;
  }

  if (id === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      field.classList.add('error');
      error.textContent = 'Please enter a valid email address.';
      return false;
    }
  }

  field.classList.remove('error');
  error.textContent = '';
  return true;
}

['name', 'email', 'message'].forEach(id => {
  const field = document.getElementById(id);
  field.addEventListener('input', () => {
    field.classList.remove('error');
    document.getElementById(`${id}Error`).textContent = '';
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameValid    = validateField('name',    'nameError',    'Name is required.');
  const emailValid   = validateField('email',   'emailError',   'Email is required.');
  const messageValid = validateField('message', 'messageError', 'Message is required.');

  if (!nameValid || !emailValid || !messageValid) return;

  // Simulate form submission
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
    formSuccess.textContent = '✅ Message sent! I\'ll get back to you soon.';
    setTimeout(() => { formSuccess.textContent = ''; }, 5000);
  }, 1200);
});

/* ===========================
   Footer Year
   =========================== */
document.getElementById('year').textContent = new Date().getFullYear();
