// ===== Set the current year in the footer =====
function setYear() {
  const year = new Date().getFullYear();
  const yearElements = document.querySelectorAll('.year');
  yearElements.forEach(el => el.textContent = year);
}
setYear();

// ===== Highlight current page in navigation =====
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (location.pathname.endsWith(href) || 
      (href === 'index.html' && (location.pathname === '/' || location.pathname.endsWith('index.html')))) {
    link.classList.add('active');
  }
});

// ===== Contact form validation and demo submit =====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop form from submitting

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const status = document.getElementById('formStatus');
    status.textContent = '';

    if (name.length < 2) {
      status.textContent = 'Please enter your name.';
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      status.textContent = 'Please enter a valid email.';
      return;
    }

    if (message.length < 10) {
      status.textContent = 'Message should be at least 10 characters.';
      return;
    }

    // Fake submit message
    status.textContent = 'Thanks! Your message has been sent (demo).';
    form.reset();
  });
}
