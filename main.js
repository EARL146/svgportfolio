// =====================================================
// PORTFOLIO INTERACTIONS + EMAILJS CONTACT FORM
// =====================================================

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');

// =====================================================
// MOBILE MENU
// =====================================================

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen =
      menuToggle.getAttribute('aria-expanded') === 'true';

    menuToggle.setAttribute(
      'aria-expanded',
      String(!isOpen)
    );

    menuToggle.setAttribute(
      'aria-label',
      isOpen
        ? 'Open navigation menu'
        : 'Close navigation menu'
    );

    navMenu.classList.toggle('open');
    document.body.classList.toggle('menu-open', !isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu) {
      navMenu.classList.remove('open');
    }

    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute(
        'aria-label',
        'Open navigation menu'
      );
    }

    document.body.classList.remove('menu-open');
  });
});

// =====================================================
// ACTIVE NAVIGATION
// =====================================================

const sections = document.querySelectorAll('main section[id]');

const updateActiveLink = () => {
  let current = 'home';

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
};

window.addEventListener('scroll', updateActiveLink, {
  passive: true
});

updateActiveLink();

// =====================================================
// SCROLL REVEAL
// =====================================================

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealItems.forEach((item) => {
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => {
    item.classList.add('visible');
  });
}

// =====================================================
// EMAILJS CONTACT FORM
// =====================================================

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    if (!submitButton) {
      return;
    }

    const originalButtonHTML = submitButton.innerHTML;

    const SERVICE_ID = 'service_kvh3h7o';
    const TEMPLATE_ID = 'template_xm4jffb';

    submitButton.disabled = true;
    submitButton.innerHTML =
      '<span>⏳</span> Sending...';

    if (formNote) {
      formNote.classList.remove('success');
      formNote.innerHTML =
        '<span>♙</span> Sending your message...';
    }

    try {
      if (typeof emailjs === 'undefined') {
        throw new Error(
          'EmailJS SDK is not loaded.'
        );
      }

      const response = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        contactForm
      );

      console.log(
        'EmailJS SUCCESS:',
        response.status,
        response.text
      );

      if (formNote) {
        formNote.innerHTML =
          "<span>✓</span> Message sent successfully! I'll get back to you soon.";
        formNote.classList.add('success');
      }

      contactForm.reset();

    } catch (error) {
      console.error('EmailJS ERROR:', error);

      if (formNote) {
        formNote.innerHTML =
          '<span>!</span> Sorry, your message could not be sent. Please try again or email me directly.';
        formNote.classList.remove('success');
      }

    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHTML;
    }
  });
}

// =====================================================
// FOOTER YEAR
// =====================================================

const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
