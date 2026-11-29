/* ==========================================================================
   Shree Interior Civil Contractor - Interactive Engine
   Handles:
   - Sticky navbar & active scroll spy
   - Mobile navigation toggle
   - Portfolio category filtering
   - Interactive Before vs After draggable slider (touch & mouse)
   - WhatsApp quick inquiry form serialization
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Current Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close menu when clicking any nav item
    allNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 3. Scroll Spy for Active Navigation Link
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNav = document.querySelector(`.nav-links a[href*='${sectionId}']`);

      if (targetNav) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          allNavLinks.forEach(l => l.classList.remove('active'));
          targetNav.classList.add('active');
        }
      }
    });
  });

  // 4. Portfolio Filter Buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button style
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === cardCategory) {
          card.style.display = 'block';
          // Trigger slight fade-in
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. Interactive Before vs After Slider
  const slider = document.getElementById('comparisonSlider');
  const imgBeforeWrapper = document.getElementById('imgBeforeWrapper');
  const sliderHandle = document.getElementById('sliderHandle');
  const imgBefore = document.querySelector('.img-before');

  if (slider && imgBeforeWrapper && sliderHandle) {
    let isDragging = false;

    const syncImgWidth = () => {
      if (imgBefore && slider) {
        imgBefore.style.width = `${slider.offsetWidth}px`;
      }
    };
    syncImgWidth();
    window.addEventListener('resize', syncImgWidth);

    const setPosition = (x) => {
      const rect = slider.getBoundingClientRect();
      let offsetX = x - rect.left;
      
      // Clamp values between 0% and 100%
      if (offsetX < 0) offsetX = 0;
      if (offsetX > rect.width) offsetX = rect.width;

      const percentage = (offsetX / rect.width) * 100;
      
      imgBeforeWrapper.style.width = `${percentage}%`;
      sliderHandle.style.left = `${percentage}%`;
    };

    // Mouse events
    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      setPosition(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch events for mobile phones & tablets
    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      if (e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // 6. Direct WhatsApp Inquiry Form Integration
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const projectType = document.getElementById('projectType').value;
      const location = document.getElementById('location').value.trim();
      const details = document.getElementById('projectDetails').value.trim();

      // Construct WhatsApp pre-filled message text
      let waMessage = `*New Renovation Inquiry - Shree Interior Website*%0A%0A`;
      waMessage += `*Client Name:* ${encodeURIComponent(name)}%0A`;
      waMessage += `*Phone / WhatsApp:* ${encodeURIComponent(phone)}%0A`;
      waMessage += `*Requirement:* ${encodeURIComponent(projectType)}%0A`;
      waMessage += `*Project Location:* ${encodeURIComponent(location)}%0A`;
      if (details) {
        waMessage += `*Area / Budget / Notes:* ${encodeURIComponent(details)}%0A`;
      }
      waMessage += `%0A_Please share quotation and schedule an on-site visit._`;

      const contractorWhatsAppNumber = '918976676184';
      const waUrl = `https://wa.me/${contractorWhatsAppNumber}?text=${waMessage}`;

      // Open WhatsApp directly in new tab / application
      window.open(waUrl, '_blank');
    });
  }
});
