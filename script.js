/* ==========================================================================
   RT Real Estate & Establishment — site behaviour (vanilla JS)
   ========================================================================== */
(() => {
  'use strict';

  const WA_NUMBER = '923132593688';
  const COMPANY = 'RT Real Estate & Establishment';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // Enables the reveal styles in CSS (pages stay fully visible without JS).
  document.documentElement.classList.add('js');

  /* ---- Sticky header state ---------------------------------------------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile navigation ------------------------------------------------- */
  const toggle = $('.nav-toggle');
  const nav = $('#primary-nav');
  const setNav = (open) => {
    nav.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
  window.matchMedia('(min-width: 981px)').addEventListener('change', (e) => { if (e.matches) setNav(false); });

  /* ---- Scroll reveal ------------------------------------------------------ */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => { el.style.setProperty('--d', `${(i % 4) * 0.08}s`); io.observe(el); });
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---- Active navigation link while scrolling ----------------------------- */
  const links = $$('.nav-list a[href^="#"]');
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---- Contact form -> WhatsApp ------------------------------------------- */
  const form = $('#contact-form');
  const status = $('#form-status');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const name = (data.name || '').trim();
      const phone = (data.phone || '').trim();
      const message = (data.message || '').trim();
      let valid = true;
      [['name', name.length >= 2], ['phone', phone.replace(/\D/g, '').length >= 10], ['message', message.length >= 5]].forEach(([id, ok]) => {
        const field = $(`#${id}`, form);
        field.classList.toggle('invalid', !ok);
        field.setAttribute('aria-invalid', String(!ok));
        if (!ok) valid = false;
      });
      if (!valid) {
        status.textContent = 'Please enter your name, a phone number with at least 10 digits, and a short message.';
        return;
      }
      const text = [
        `Hello ${COMPANY},`,
        `My name is ${name} and my phone number is ${phone}.`,
        data.service ? `Service needed: ${data.service}.` : '',
        `Message: ${message}`
      ].filter(Boolean).join('\n');
      status.textContent = 'Opening WhatsApp with your message…';
      const win = window.open(waLink(text), '_blank', 'noopener');
      if (!win) window.location.href = waLink(text); // popup blocked fallback
      form.reset();
    });
    $$('input, textarea', form).forEach((el) => el.addEventListener('input', () => el.classList.remove('invalid')));
  }

  /* ---- Footer year --------------------------------------------------------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
