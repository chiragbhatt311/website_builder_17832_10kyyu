document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for contacting Manu Hub! We will get back to you shortly.');
    form.reset();
  });
});