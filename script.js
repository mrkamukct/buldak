(() => {
  const SITE_PAGES = [
    {
      title: 'BULDAK GUGARWAR',
      url: 'index.html',
      keywords: 'buldak gugarwar kuchaman city gallery photos facade systems',
      description: 'BULDAK GUGARWAR, GUGARWAR , KUCHAMAN CITY. Gallery photos and overview.'
    },
    {
      title: 'WIFI — JIO AIR FIBER',
      url: 'wifi.html',
      keywords: 'wifi jio air fiber password qr support customercare faq',
      description: 'JIO AIR FIBER information and frequently asked Wi-Fi support questions.'
    },
    {
      title: 'Contact Us — BULDAK GUGARWAR',
      url: 'contactus.html',
      keywords: 'contact us message email phone company subject visit',
      description: 'Send a message to BULDAK GUGARWAR or view visitor information.'
    },
    {
      title: 'Privacy Policy — BULDAK GUGARWAR',
      url: 'privacy.html',
      keywords: 'privacy policy terms data',
      description: 'Privacy policy page for BULDAK GUGARWAR.'
    }
  ];

  // Sticky header shadow on scroll + subtle hero parallax matching data-scroll-background-ratio="1.5"
  const header = document.querySelector('.o_header_standard');
  const parallaxBg = document.querySelector('.s_parallax_bg');

  const onScroll = () => {
    const y = window.scrollY || 0;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }
    if (parallaxBg) {
      const offset = Math.min(y * 0.25, 140);
      parallaxBg.style.transform = `translate3d(0, ${offset}px, 0)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile offcanvas drawer
  const mobileToggle = document.querySelector('[data-mobile-open]');
  const mobileClose = document.querySelector('[data-mobile-close]');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileDrawerBackdrop');

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.toggle('open', open);
    mobileBackdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  mobileToggle?.addEventListener('click', () => setDrawerOpen(true));
  mobileClose?.addEventListener('click', () => setDrawerOpen(false));
  mobileBackdrop?.addEventListener('click', () => setDrawerOpen(false));

  // Search Modal
  const searchOpenBtn = document.querySelector('[data-search-open]');
  const searchModalBackdrop = document.getElementById('searchModalBackdrop');
  const searchModalClose = document.querySelector('[data-search-close]');
  const searchInput = document.getElementById('siteSearchInput');
  const searchResults = document.getElementById('siteSearchResults');

  const renderSearch = (query) => {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? SITE_PAGES.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.keywords.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
      : SITE_PAGES;

    const countHtml = `<div class="search-result-meta">${matches.length} result(s)</div>`;
    const itemsHtml = matches
      .map(
        (p) => `
        <a class="search-result-item" href="${p.url}">
          <div class="search-result-title">${p.title}</div>
          <div class="search-result-desc">${p.description}</div>
        </a>`
      )
      .join('');
    searchResults.innerHTML = countHtml + itemsHtml;
  };

  const setSearchOpen = (open) => {
    if (!searchModalBackdrop) return;
    searchModalBackdrop.classList.toggle('open', open);
    if (open) {
      renderSearch(searchInput?.value || '');
      setTimeout(() => searchInput?.focus(), 50);
    }
  };

  searchOpenBtn?.addEventListener('click', () => setSearchOpen(true));
  searchModalClose?.addEventListener('click', () => setSearchOpen(false));
  searchModalBackdrop?.addEventListener('click', (e) => {
    if (e.target === searchModalBackdrop) setSearchOpen(false);
  });
  searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setSearchOpen(false);
      setDrawerOpen(false);
      setQrOpen(false);
    }
  });

  const mobileSearchForm = document.getElementById('mobileSearchForm');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  mobileSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    setDrawerOpen(false);
    if (searchInput && mobileSearchInput) {
      searchInput.value = mobileSearchInput.value;
    }
    setSearchOpen(true);
  });

  // FAQ Accordion on /wifi and /contactus
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Contact form handler on /contactus
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactFormStatus');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    const name = contactForm.querySelector('[name="name"]')?.value?.trim() || 'Guest';
    if (contactStatus) {
      contactStatus.textContent = `Thank you, ${name}. Your message has been recorded locally.`;
      contactStatus.classList.add('visible');
    }
    contactForm.reset();
  });

  // Wi-Fi QR Modal on /wifi.html
  const qrOpenBtns = document.querySelectorAll('[data-qr-open]');
  const qrCloseBtns = document.querySelectorAll('[data-qr-close]');
  const qrModalBackdrop = document.getElementById('qrModalBackdrop');

  function setQrOpen(open) {
    if (!qrModalBackdrop) return;
    qrModalBackdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  qrOpenBtns.forEach((btn) => btn.addEventListener('click', () => setQrOpen(true)));
  qrCloseBtns.forEach((btn) => btn.addEventListener('click', () => setQrOpen(false)));
  qrModalBackdrop?.addEventListener('click', (e) => {
    if (e.target === qrModalBackdrop) setQrOpen(false);
  });
})();
