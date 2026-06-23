// Close the mobile navbar after a link is tapped
document.querySelectorAll('#mainNav .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const navEl = document.getElementById('mainNav');
    const nav = bootstrap.Collapse.getInstance(navEl) || new bootstrap.Collapse(navEl, { toggle: false });
    if (navEl.classList.contains('show')) nav.hide();
  });
});

// Contact form: this site has no backend yet, so we confirm receipt locally
// and prevent an actual page reload / network request.
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add('was-validated');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = 'Message sent ✓';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = originalLabel;
      submitBtn.disabled = false;
      contactForm.reset();
      contactForm.classList.remove('was-validated');
    }, 2500);
  });
}
