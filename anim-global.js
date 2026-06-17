// ===================== SHARED ANIMATIONS FOR ALL PAGES =====================

// AOS Init
document.addEventListener('DOMContentLoaded', function() {
  AOS.init({ duration: 750, once: true, offset: 80, easing: 'ease-out-cubic' });

  // Dark mode restore
  if (localStorage.getItem('darkMode') === '1') {
    document.body.classList.add('dark-mode');
    const icon = document.getElementById('darkIcon');
    if (icon) icon.className = 'bi bi-sun-fill';
  }

  // Counter animation
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2200;
    const start = performance.now();
    function update(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = Math.round(ease * target);
      if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
  const counterObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting && !e.target.dataset.animated) {
        e.target.dataset.animated = '1';
        animateCounter(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(function(el) { counterObs.observe(el); });

  // Progress bars
  const progObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting && !e.target.dataset.animated) {
        e.target.dataset.animated = '1';
        setTimeout(function() { e.target.style.width = e.target.getAttribute('data-width') + '%'; }, 300);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.prog-fill').forEach(function(el) { progObs.observe(el); });

  // Navbar scroll + scroll-to-top
  window.addEventListener('scroll', function() {
    const nb = document.getElementById('mainNavbar');
    const st = document.getElementById('scrollTop');
    if (nb) nb.classList.toggle('scrolled', window.scrollY > 50);
    if (st) st.classList.toggle('visible', window.scrollY > 400);
  });

  // FAQ (kontak)
  document.querySelectorAll('.faq-header').forEach(function(h) {
    h.addEventListener('click', function() {
      const item = this.parentElement;
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(function(i) { i.classList.remove('active'); });
      if (!wasActive) item.classList.add('active');
    });
  });

  // Gallery filter
  window.filterGaleri = function(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    document.querySelectorAll('.galeri-col').forEach(function(col) {
      if (cat === 'semua' || col.getAttribute('data-cat') === cat) {
        col.style.display = '';
        col.style.animation = 'fadeInUp 0.4s ease both';
      } else {
        col.style.display = 'none';
      }
    });
  };

  // Lightbox
  window.bukaLightbox = function(src, caption) {
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;
    document.getElementById('lbImg').src = src;
    document.getElementById('lbCaption').textContent = caption || '';
    new bootstrap.Modal(modal).show();
  };

  // Ripple keyframe
  const st2 = document.createElement('style');
  st2.textContent = '@keyframes rippleAnim{to{transform:scale(20);opacity:0;}} @keyframes fadeInUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}';
  document.head.appendChild(st2);
});

// Dark mode toggle (global)
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const icon = document.getElementById('darkIcon');
  if (icon) {
    if (document.body.classList.contains('dark-mode')) {
      icon.className = 'bi bi-sun-fill';
      localStorage.setItem('darkMode', '1');
    } else {
      icon.className = 'bi bi-moon-fill';
      localStorage.setItem('darkMode', '0');
    }
  }
}
