(() => {
  const progress = document.getElementById('progress');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  document.getElementById('year').textContent = new Date().getFullYear();
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeButton = document.getElementById('lightboxClose');
  let previousFocus = null;
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    previousFocus = document.activeElement;
    lightboxImage.src = item.dataset.full;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    closeButton.focus();
  }));
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.removeAttribute('src');
    if (previousFocus) previousFocus.focus();
  }
  closeButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox(); });

  document.querySelectorAll('[data-plan]').forEach(link => link.addEventListener('click', () => {
    const select = document.querySelector('#enquiryForm select[name="interest"]');
    const plan = link.dataset.plan;
    const option = [...select.options].find(item => item.textContent === plan);
    if (option) select.value = option.value;
  }));

  document.getElementById('enquiryForm').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Hello LIFE FITNESS, I would like to make an enquiry.',
      `Name: ${data.get('name')}`,
      `Mobile: ${data.get('phone')}`,
      `Interested in: ${data.get('interest')}`,
      `Message: ${data.get('message') || 'Not provided'}`
    ].join('\n');
    const whatsappUrl = `https://wa.me/917208144431?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
})();
