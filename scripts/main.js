// Portfolio interactions + EmailJS contact form

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');

// =====================================================
// MOBILE MENU
// =====================================================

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

  document.body.classList.toggle(
    'menu-open',
    !isOpen
  );
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');

    menuToggle.setAttribute(
      'aria-expanded',
      'false'
    );

    menuToggle.setAttribute(
      'aria-label',
      'Open navigation menu'
    );

    document.body.classList.remove(
      'menu-open'
    );
  });
});

// =====================================================
// ACTIVE NAVIGATION
// =====================================================

const sections =
  document.querySelectorAll(
    'main section[id]'
  );

const updateActiveLink = () => {
  let current = 'home';

  sections.forEach((section) => {
    if (
      window.scrollY >=
      section.offsetTop - 160
    ) {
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

window.addEventListener(
  'scroll',
  updateActiveLink,
  { passive: true }
);

updateActiveLink();

// =====================================================
// SCROLL REVEAL
// =====================================================

const revealItems =
  document.querySelectorAll('.reveal');

const observer =
  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(
            'visible'
          );

          observer.unobserve(
            entry.target
          );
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

// =====================================================
// EMAILJS CONTACT FORM
// =====================================================

contactForm.addEventListener(
  'submit',
  async (event) => {
    event.preventDefault();

    const submitButton =
      contactForm.querySelector(
        'button[type="submit"]'
      );

    const originalButtonHTML =
      submitButton.innerHTML;

    // =================================================
    // EMAILJS IDs
    // =================================================

    const SERVICE_ID =
      'service_kvh3h7o';

    const TEMPLATE_ID =
      'template_xm4jffb';

    // =================================================
    // SENDING STATE
    // =================================================

    submitButton.disabled = true;

    submitButton.innerHTML =
      '<span>⏳</span> Sending...';

    formNote.classList.remove(
      'success'
    );

    formNote.innerHTML =
      '<span>♙</span> Sending your message...';

    try {

      // =================================================
      // SEND FORM THROUGH EMAILJS
      // =================================================

      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        contactForm
      );

      // =================================================
      // SUCCESS
      // =================================================

      formNote.innerHTML =
        '<span>✓</span> Message sent successfully! I\'ll get back to you soon.';

      formNote.classList.add(
        'success'
      );

      contactForm.reset();

    } catch (error) {

      console.error(
        'EmailJS error:',
        error
      );

      // =================================================
      // ERROR
      // =================================================

      formNote.innerHTML =
        '<span>!</span> Sorry, your message could not be sent. Please try again or email me directly.';

      formNote.classList.remove(
        'success'
      );

    } finally {

      // =================================================
      // RESTORE BUTTON
      // =================================================

      submitButton.disabled = false;

      submitButton.innerHTML =
        originalButtonHTML;
    }
  }
);

// =====================================================
// FOOTER YEAR
// =====================================================

document.querySelector(
  '#year'
).textContent =
  new Date().getFullYear();