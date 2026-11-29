// Shree Interior Civil Contractor - GSAP & Cinematic Architectural Animations
document.addEventListener('DOMContentLoaded', () => {
  // Ensure GSAP and ScrollTrigger are loaded
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 1. Hero Entrance Timeline with Smooth Stagger
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .from('.site-header', {
        y: -30,
        opacity: 0,
        duration: 0.8
      })
      .from('.hero-content h1', {
        y: 40,
        opacity: 0,
        duration: 0.9
      }, '-=0.4')
      .from('.hero-text', {
        y: 25,
        opacity: 0,
        duration: 0.8
      }, '-=0.6')
      .from('.hero-actions .btn', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15
      }, '-=0.5')
      .from('.hero-media', {
        scale: 0.94,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
      }, '-=0.8');

    // 2. Interactive Tilt / Subtle 3D Depth on Hero Image
    const heroImg = document.querySelector('.hero-flat-img');
    const heroMedia = document.querySelector('.hero-media');

    if (heroMedia && heroImg) {
      heroMedia.addEventListener('mousemove', (e) => {
        const rect = heroMedia.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(heroImg, {
          rotationY: x * 0.035,
          rotationX: -y * 0.035,
          transformPerspective: 800,
          ease: 'power1.out',
          duration: 0.4
        });
      });

      heroMedia.addEventListener('mouseleave', () => {
        gsap.to(heroImg, {
          rotationY: 0,
          rotationX: 0,
          ease: 'power2.out',
          duration: 0.6
        });
      });
    }

    // 3. Staggered ScrollTrigger for Services Grid
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out'
      });

      // 4. Staggered ScrollTrigger for Work Gallery Cards
      gsap.from('.work-card', {
        scrollTrigger: {
          trigger: '.work-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out'
      });

      // 5. ScrollTrigger for Client Feedback Notes
      gsap.from('.note-card', {
        scrollTrigger: {
          trigger: '.notes-grid',
          start: 'top 88%',
          toggleActions: 'play none none none'
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out'
      });

      // 6. Contact Section Reveal
      gsap.from('.contact-details, .contact-form-box', {
        scrollTrigger: {
          trigger: '.contact-layout',
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
      });
    }
  }

  // 7. Direct Message Form Action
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
