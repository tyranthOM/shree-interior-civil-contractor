// Shree Interior Civil Contractor - Contact Form Direct Action
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const location = document.getElementById('location').value.trim();
      const message = document.getElementById('message').value.trim();

      let text = `*New Renovation Inquiry - Shree Interior*%0A%0A`;
      text += `*Name:* ${encodeURIComponent(name)}%0A`;
      text += `*Phone:* ${encodeURIComponent(phone)}%0A`;
      text += `*Location:* ${encodeURIComponent(location)}%0A`;
      text += `*Details:* ${encodeURIComponent(message)}`;

      const waUrl = `https://wa.me/918976676184?text=${text}`;
      window.open(waUrl, '_blank');
    });
  }
});
