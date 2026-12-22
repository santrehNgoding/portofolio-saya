document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle Menu Navigasi Mobile
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. Active Link saat Scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const targetLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (targetLink && scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        targetLink.classList.add('active');
      }
    });
  });

  // 3. Filter Kategori Karya
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Modal Pratinjau Sertifikat
  const certModal = document.getElementById('certModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const previewButtons = document.querySelectorAll('.btn-cert-preview');

    previewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const { title, issuer, id, url, image } = btn.dataset;

      modalTitle.textContent = title || 'Sertifikat';
      modalIssuer.textContent = issuer || '';
      modalId.textContent = `ID Kredensial: ${id || '-'}`;

      if (url) {
        modalVerifyLink.href = url;
        modalVerifyLink.hidden = false;
      } else {
        modalVerifyLink.hidden = true;
      }

      if (image) {
        modalImage.hidden = true;
        modalFallback.hidden = false;
        modalImage.onload = () => {
          modalImage.hidden = false;
          modalFallback.hidden = true;
        };
        modalImage.onerror = () => {
          modalImage.hidden = true;
          modalFallback.hidden = false;
        };
        modalImage.alt = `Pratinjau sertifikat ${title}`;
        modalImage.src = image;
      } else {
        modalImage.removeAttribute('src');
        modalImage.hidden = true;
        modalFallback.hidden = false;
      }

      certModal.classList.add('show');
      certModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // <-- di sini
    });
  });

  const closeModal = () => {
    certModal.classList.remove('show');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // <-- di sini
  };


  closeModalBtn.addEventListener('click', closeModal);
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeModal();
  });

  
});

  // 4. Modal Pratinjau Sertifikat (Gambar + Fallback + Link Verifikasi)
  const certModal = document.getElementById('certModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const previewButtons = document.querySelectorAll('.btn-cert-preview');
  const modalTitle = document.getElementById('modalTitle');
  const modalIssuer = document.getElementById('modalIssuer');
  const modalId = document.getElementById('modalId');
  const modalImage = document.getElementById('modalImage');
  const modalFallback = document.getElementById('modalFallback');
  const modalVerifyLink = document.getElementById('modalVerifyLink');

  previewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const { title, issuer, id, url, image } = btn.dataset;

      modalTitle.textContent = title || 'Sertifikat';
      modalIssuer.textContent = issuer || '';
      modalId.textContent = `ID Kredensial: ${id || '-'}`;

      if (url) {
        modalVerifyLink.href = url;
        modalVerifyLink.hidden = false;
      } else {
        modalVerifyLink.hidden = true;
      }

      if (image) {
        modalImage.hidden = true;
        modalFallback.hidden = false;
        modalImage.onload = () => {
          modalImage.hidden = false;
          modalFallback.hidden = true;
        };
        modalImage.onerror = () => {
          modalImage.hidden = true;
          modalFallback.hidden = false;
        };
        modalImage.alt = `Pratinjau sertifikat ${title}`;
        modalImage.src = image;
      } else {
        modalImage.removeAttribute('src');
        modalImage.hidden = true;
        modalFallback.hidden = false;
      }

      certModal.classList.add('show');
      certModal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    certModal.classList.remove('show');
    certModal.setAttribute('aria-hidden', 'true');
  };

  closeModalBtn.addEventListener('click', closeModal);
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('show')) {
      closeModal();
    }
  });

