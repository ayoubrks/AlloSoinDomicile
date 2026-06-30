/* 
   AlloSoinDomicile - JavaScript Interactivity
   Author: Antigravity AI
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (nav.classList.contains('active')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });
  }

  // Close nav on click link (for mobile menu smooth close)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        const icon = menuToggle?.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      }
    });
  });

  // --- FAQ Accordion Logic ---
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = header.nextElementSibling;
      const isActive = item.classList.contains('active');

      // Close all other FAQ items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-content').style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // --- Booking Form Submit via WhatsApp ---
  const bookingForm = document.getElementById('booking-form');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Gather form inputs
      const firstName = document.getElementById('first-name').value.trim();
      const lastName = document.getElementById('last-name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const serviceType = document.getElementById('service-type').value;
      const address = document.getElementById('address').value.trim();
      const appointmentDate = document.getElementById('appointment-date').value;
      const appointmentTime = document.getElementById('appointment-time').value;
      const medicalNotes = document.getElementById('medical-notes').value.trim() || 'Aucune note spécifique.';

      // Simple validation
      if (!firstName || !lastName || !phone || !serviceType || !address || !appointmentDate || !appointmentTime) {
        alert('Veuillez remplir tous les champs obligatoires.');
        return;
      }

      // Format WhatsApp message
      const message = 
`Bonjour AlloSoinDomicile ! Je souhaite planifier une consultation de soins à domicile.

👤 INFORMATIONS PERSONNELLES
- Nom : ${firstName} ${lastName}
- Téléphone : ${phone}
- Email : ${email || 'Non renseigné'}

🩺 SERVICE & LOCALISATION
- Service demandé : ${serviceType}
- Adresse à Rabat : ${address}

📅 DISPONIBILITÉS
- Date de rendez-vous : ${appointmentDate}
- Heure de rendez-vous : ${appointmentTime}

📝 NOTES MÉDICALES / BESOINS SPÉCIFIQUES
- ${medicalNotes}`;

      // WhatsApp URL configuration
      const phoneNumber = '212602697755'; // AlloSoinDomicile support number as shown in the mockup
      const encodedText = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedText}`;

      // Redirect user to WhatsApp
      window.open(whatsappUrl, '_blank');
    });
  }

  // --- Dynamic Map Marker Interaction (Mockup) ---
  const pins = document.querySelectorAll('.map-pin');
  pins.forEach(pin => {
    pin.addEventListener('click', () => {
      const area = pin.getAttribute('data-area');
      alert(`Notre équipe couvre entièrement le secteur : ${area}`);
    });
  });

  // --- Theme Switcher Logic ---
  const themeBtn = document.getElementById('theme-btn');
  const themeDropdown = document.getElementById('theme-dropdown');
  const themeOpts = document.querySelectorAll('.theme-opt');

  if (themeBtn && themeDropdown) {
    // Helper to apply the active class in dropdown UI
    const updateActiveThemeButton = (activeTheme) => {
      themeOpts.forEach(opt => {
        if (opt.getAttribute('data-theme') === activeTheme) {
          opt.classList.add('active');
        } else {
          opt.classList.remove('active');
        }
      });
    };

    // Initialize UI active button based on active theme
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'blue';
    updateActiveThemeButton(currentTheme);

    // Toggle dropdown visibility
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      themeDropdown.classList.toggle('show');
    });

    // Handle theme option selection
    themeOpts.forEach(opt => {
      opt.addEventListener('click', () => {
        const theme = opt.getAttribute('data-theme');
        if (theme) {
          // Set HTML attribute
          document.documentElement.setAttribute('data-theme', theme);
          // Persist selection
          localStorage.setItem('allosoindomicile-theme', theme);
          // Update dropdown active styling
          updateActiveThemeButton(theme);
        }
        themeDropdown.classList.remove('show');
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!themeBtn.contains(e.target) && !themeDropdown.contains(e.target)) {
        themeDropdown.classList.remove('show');
      }
    });
  }
});
