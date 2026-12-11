/* =========================================================
   RT Real Estate & Establishment - Main Script
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Mobile menu toggle ---------- */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 2. Sticky navbar + scroll-to-top + active link ---------- */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top');
  const sections = document.querySelectorAll('main section[id]');

  function onScroll() {
    const y = window.scrollY;

    // Transparent -> solid navbar
    navbar.classList.toggle('scrolled', y > 60);

    // Scroll-to-top button visibility
    scrollTopBtn.classList.toggle('show', y > 500);

    // Highlight active nav link
    let current = 'home';
    sections.forEach(section => {
      const top = section.offsetTop - 140;
      if (y >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 3. Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Small stagger for grouped items
        const siblings = Array.from(entry.target.parentElement.children).filter(c => c.classList.contains('reveal'));
        const index = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (index * 0.1) + 's';
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- 4. Animated counters ---------- */
  const counters = document.querySelectorAll('.counter');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- 5. Project filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hide', !match);
      });
    });
  });

  /* ---------- 6. Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  let visibleItems = [];
  let currentIndex = 0;

  function getVisibleItems() {
    return Array.from(projectItems).filter(item => !item.classList.contains('hide'));
  }

  function showImage(index) {
    const img = visibleItems[index].querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    currentIndex = index;
  }

  function openLightbox(item) {
    visibleItems = getVisibleItems();
    showImage(visibleItems.indexOf(item));
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  projectItems.forEach(item => item.addEventListener('click', () => openLightbox(item)));
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  prevBtn.addEventListener('click', () => showImage((currentIndex - 1 + visibleItems.length) % visibleItems.length));
  nextBtn.addEventListener('click', () => showImage((currentIndex + 1) % visibleItems.length));

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'ArrowRight') nextBtn.click();
  });

  /* ---------- 7. Testimonial slider (auto-play + dots) ---------- */
  const slidesEl = document.getElementById('slides');
  const slideCount = slidesEl.children.length;
  const dotsEl = document.getElementById('dots');
  let slideIndex = 0;
  let autoPlay;

  // Create dots
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
    dot.addEventListener('click', () => { goToSlide(i); restartAutoPlay(); });
    dotsEl.appendChild(dot);
  }
  const dots = dotsEl.querySelectorAll('.dot');

  function goToSlide(i) {
    slideIndex = i;
    slidesEl.style.transform = 'translateX(-' + (i * 100) + '%)';
    dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
  }

  function nextSlide() { goToSlide((slideIndex + 1) % slideCount); }
  function startAutoPlay() { autoPlay = setInterval(nextSlide, 5000); }
  function restartAutoPlay() { clearInterval(autoPlay); startAutoPlay(); }
  startAutoPlay();

  // Pause on hover
  const slider = document.getElementById('slider');
  slider.addEventListener('mouseenter', () => clearInterval(autoPlay));
  slider.addEventListener('mouseleave', startAutoPlay);

  /* ---------- 8. "Inquire" buttons pre-fill the contact form ---------- */
  const messageField = document.getElementById('message');
  document.querySelectorAll('.inquire').forEach(btn => {
    btn.addEventListener('click', () => {
      const property = btn.dataset.property;
      messageField.value = 'I am interested in: ' + property + '. Please share more details.';
      document.getElementById('service').value = 'Real Estate (Buy / Sell / Rent)';
    });
  });

  /* ---------- 9. Contact form validation ---------- */
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const group = field.closest('.form-group');
    document.getElementById(fieldId + '-error').textContent = message;
    group.classList.toggle('invalid', !!message);
  }

  function validateForm() {
    let valid = true;
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    // Name
    if (name.length < 3) { setError('name', 'Please enter your full name (min 3 characters).'); valid = false; }
    else setError('name', '');

    // Pakistani phone: 03XXXXXXXXX, +923XXXXXXXXX or 923XXXXXXXXX
    const phonePattern = /^(03\d{9}|\+?923\d{9})$/;
    if (!phonePattern.test(phone.replace(/[\s-]/g, ''))) {
      setError('phone', 'Enter a valid phone number, e.g. 03132593688.'); valid = false;
    } else setError('phone', '');

    // Service
    if (!service) { setError('service', 'Please select a service.'); valid = false; }
    else setError('service', '');

    // Message
    if (message.length < 10) { setError('message', 'Message should be at least 10 characters.'); valid = false; }
    else setError('message', '');

    return valid;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    successMsg.classList.remove('show');

    if (validateForm()) {
      // NOTE: No backend is connected. To receive messages, connect a service
      // such as Formspree, EmailJS or your own server here.
      successMsg.classList.add('show');
      form.reset();
      setTimeout(() => successMsg.classList.remove('show'), 7000);
    }
  });

  // Clear errors while typing
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => setError(field.id, ''));
  });

});