// Shree Interior Civil Contractor - Subtle Scroll Reveals & Form Direct Action
document.addEventListener('DOMContentLoaded', () => {
  // 1. Subtle, lightweight scroll-reveal observer for cards
  const animatedElements = document.querySelectorAll('.service-card, .work-card, .note-card, .contact-layout');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    animatedElements.forEach(el => {
      el.classList.add('reveal-on-scroll');
      revealObserver.observe(el);
    });
  }

  // 2. Direct message form handling
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const location = document.getElementById('location').value.trim();
      const message = document.getElementById('message').value.trim();

      let text = `*New Inquiry - Shree Interior*%0A%0A`;
      text += `*Name:* ${encodeURIComponent(name)}%0A`;
      text += `*Phone:* ${encodeURIComponent(phone)}%0A`;
      text += `*Location:* ${encodeURIComponent(location)}%0A`;
      text += `*Details:* ${encodeURIComponent(message)}`;

      const waUrl = `https://wa.me/918976676184?text=${text}`;
      window.open(waUrl, '_blank');
    });
  }
});
