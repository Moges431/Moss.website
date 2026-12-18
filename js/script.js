// Theme switching interaction
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-mode');
  themeToggle.textContent = isLight ? 'Dark mode' : 'Light mode';
  themeToggle.setAttribute('aria-pressed', String(isLight));
});

// Project category filtering interaction
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projectItems.forEach((project) => {
      project.classList.toggle('d-none', selected !== 'all' && project.dataset.category !== selected);
    });
  });
});

// Client-side contact form validation (no backend/email delivery is connected)
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  event.stopPropagation();
  contactForm.classList.add('was-validated');
  if (!contactForm.checkValidity()) {
    formMessage.textContent = 'Please correct the highlighted fields and try again.';
    return;
  }
  const senderName = document.getElementById('name').value.trim();
  formMessage.textContent = `Thank you, ${senderName}. Your form is valid. This demo does not send messages yet.`;
  contactForm.reset();
  contactForm.classList.remove('was-validated');
});

// Keep the footer year current
 document.getElementById('year').textContent = new Date().getFullYear();
