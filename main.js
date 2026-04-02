// ===========================
//  HOPKINS INVESTMENT GROUP
//  main.js
// ===========================

// NAV SCROLL BEHAVIOR
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// MOBILE HAMBURGER
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// FADE-IN ON SCROLL
const fadeEls = document.querySelectorAll(
  '.value-card, .team-card, .listing-card-full, .form-block, .contact-detail-item, .intro-stat, .mission-body p, .more-listings, .listing-card-full'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// CONTACT FORM SUBMIT
function submitContact() {
  const firstName = document.getElementById('cFirstName')?.value.trim();
  const lastName = document.getElementById('cLastName')?.value.trim();
  const email = document.getElementById('cEmail')?.value.trim();
  const message = document.getElementById('cMessage')?.value.trim();

  if (!firstName || !email || !message) {
    alert('Please fill in your first name, email, and message.');
    return;
  }
  if (!validateEmail(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Hide form, show success
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('contactSuccess').style.display = 'flex';

  // Log submission data (for manual review or future backend hookup)
  console.log('Contact Form Submission:', { firstName, lastName, email, message });
}

// NEWSLETTER FORM SUBMIT
function submitNewsletter() {
  const firstName = document.getElementById('nFirstName')?.value.trim();
  const email = document.getElementById('nEmail')?.value.trim();
  const consent = document.getElementById('nConsent')?.checked;

  if (!firstName || !email) {
    alert('Please enter your first name and email.');
    return;
  }
  if (!validateEmail(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  if (!consent) {
    alert('Please check the consent box to subscribe.');
    return;
  }

  // Hide form, show success
  document.getElementById('newsletterForm').style.display = 'none';
  document.getElementById('newsletterSuccess').style.display = 'flex';

  // Log submission (ready for future Mailchimp / RealNex / backend hookup)
  const interest = document.getElementById('nInterest')?.value;
  const lastName = document.getElementById('nLastName')?.value.trim();
  console.log('Newsletter Subscription:', { firstName, lastName, email, interest });
}

// EMAIL VALIDATOR
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
