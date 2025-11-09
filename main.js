// Basic interactivity: mobile nav toggle, form validation, year update.
document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', function () {
    if (!nav) return;
    const visible = nav.style.display === 'flex' || nav.style.display === 'block';
    nav.style.display = visible ? 'none' : 'flex';
  });

  // Simple booking form handling (client-side only)
  const form = document.getElementById('booking-form');
  const resp = document.getElementById('booking-response');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Basic validation
      const name = document.getElementById('name').value.trim();
      const contact = document.getElementById('contact').value.trim();
      const service = document.getElementById('service').value;

      if (!name || !contact || !service) {
        resp.textContent = 'Please fill in your name, contact, and selected service.';
        resp.style.color = 'crimson';
        return;
      }

      // Here you would submit to your backend. For demo we just show success.
      resp.style.color = '';
      resp.textContent = 'Thanks! We received your request and will contact you to confirm your appointment.';
      form.reset();
    });
  }

  // Smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav if open
        if (nav && window.innerWidth < 980) nav.style.display = 'none';
      }
    });
  });
});