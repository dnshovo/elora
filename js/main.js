/* ==========================================================================
   ÉLORA | Luxury Perfume Brand — Interactive Frontend Logic
   Features:
     - Sticky navigation & active scroll spy
     - Responsive mobile drawer menu
     - Scroll reveal animations (IntersectionObserver)
     - Interactive Fragrance Experience (3 note levels x 3 signature scents)
     - Product detail modal & Maison Story modal
     - Shopping bag drawer with localStorage persistence & cart counter
     - Category card smooth highlight interaction
     - Newsletter form validation with accessible feedback
     - Back-to-top button
   ========================================================================== */

(function initEloraApp() {
  'use strict';

  /* ===================== PRODUCT CATALOG DATA ===================== */
  const PRODUCTS = {
    'elora-rose': {
      id: 'elora-rose',
      name: 'ÉLORA ROSE',
      category: 'Floral Elegance',
      price: 89,
      image: 'assets/images/elora-rose.jpg',
      description: 'A delicate floral fragrance inspired by timeless romance. Crafted from hand-picked Grasse Damask roses veiled in sparkling pink pepper and cashmere musk.',
      notes: {
        top: {
          summary: 'Pink Pepper, Calabrian Bergamot, Dewy Lychee',
          desc: 'A sparkling veil of pink peppercorn, crisp Calabrian bergamot, and dewy lychee that captivates the senses at first touch.',
          tags: ['Pink Pepper', 'Calabrian Bergamot', 'Dewy Lychee']
        },
        heart: {
          summary: 'Damask Rose, Midnight Jasmine, Blush Peony',
          desc: 'Velvet Damask rose absolute intertwined with midnight jasmine petals and soft blush peony, forming a poetic floral signature.',
          tags: ['Damask Rose', 'Midnight Jasmine', 'Blush Peony']
        },
        base: {
          summary: 'Cashmere Wood, Golden Amber, White Musk',
          desc: 'Warm cashmere woods, golden ambergris, and sheer white musk anchor the composition with an intimate, unforgettable trail.',
          tags: ['Cashmere Wood', 'Golden Amber', 'White Musk']
        }
      }
    },
    'elora-oud': {
      id: 'elora-oud',
      name: 'ÉLORA OUD',
      category: 'Woody Intensity',
      price: 120,
      image: 'assets/images/elora-oud.jpg',
      description: 'A rich and captivating scent with warm woody character. Sustainably aged Laotian oud harmonizes with smoky Atlas cedar and glowing amber resin.',
      notes: {
        top: {
          summary: 'Black Cardamom, Saffron Threads, Elemi Resin',
          desc: 'Warm spiced cardamom and crimson saffron threads awaken the palate with regal, incandescent radiance.',
          tags: ['Black Cardamom', 'Saffron Threads', 'Elemi Resin']
        },
        heart: {
          summary: 'Laotian Oud, Atlas Cedarwood, Smoked Leather',
          desc: 'Deep, velvety agarwood and sculptural Atlas cedar unfold with commanding poise and architectural warmth.',
          tags: ['Laotian Oud', 'Atlas Cedarwood', 'Smoked Leather']
        },
        base: {
          summary: 'Golden Labdanum, Mysore Sandalwood, Dark Vetiver',
          desc: 'Creamy sandalwood and resinous labdanum melt into skin for a magnetic, lingering nocturnal sillage.',
          tags: ['Golden Labdanum', 'Mysore Sandalwood', 'Dark Vetiver']
        }
      }
    },
    'elora-noir': {
      id: 'elora-noir',
      name: 'ÉLORA NOIR',
      category: 'Oriental Luxury',
      price: 105,
      image: 'assets/images/elora-noir.jpg',
      description: 'A mysterious fragrance with an unforgettable presence. Opulent black orchid, frankincense tears, and velvety tonka bean evoke Parisian midnight allure.',
      notes: {
        top: {
          summary: 'Black Plum, Sicilian Mandarin, Pink Saffron',
          desc: 'Juicy midnight plum and luminous mandarin ignite a dramatic, velvet-shadowed opening.',
          tags: ['Black Plum', 'Sicilian Mandarin', 'Pink Saffron']
        },
        heart: {
          summary: 'Black Orchid, Frankincense Tears, Turkish Rose',
          desc: 'Hypnotic black orchid and sacred frankincense weave an enigmatic heart of pure oriental luxury.',
          tags: ['Black Orchid', 'Frankincense Tears', 'Turkish Rose']
        },
        base: {
          summary: 'Roasted Tonka, Madagascar Vanilla, Smoked Patchouli',
          desc: 'Sensuous Madagascar vanilla and dark patchouli leave a signature trail that lingers long after midnight.',
          tags: ['Roasted Tonka', 'Madagascar Vanilla', 'Smoked Patchouli']
        }
      }
    },
    'elora-lumiere': {
      id: 'elora-lumiere',
      name: 'ÉLORA LUMIÈRE',
      category: 'Fresh & Citrus',
      price: 95,
      image: 'assets/images/elora-lumiere.jpg',
      description: 'Radiant sunlight bottled in cut crystal. Sun-drenched Calabrian bergamot and Tunisian neroli rest upon sheer golden amber and white tea.',
      notes: {
        top: {
          summary: 'Calabrian Bergamot, Amalfi Lemon, Mandarin Leaf',
          desc: 'Crisp Mediterranean citrus zests shimmer with effortless morning clarity.',
          tags: ['Calabrian Bergamot', 'Amalfi Lemon', 'Mandarin Leaf']
        },
        heart: {
          summary: 'Tunisian Neroli, White Tea, Orange Blossom',
          desc: 'Airy neroli petals and delicate silver-needle white tea bring poised, luminous elegance.',
          tags: ['Tunisian Neroli', 'White Tea', 'Orange Blossom']
        },
        base: {
          summary: 'Golden Amber, Ambrette Seed, Cedar Mist',
          desc: 'Sun-warmed ambrette and golden amber create a radiant, second-skin finish.',
          tags: ['Golden Amber', 'Ambrette Seed', 'Cedar Mist']
        }
      }
    }
  };

  const LEVEL_META = {
    top: { label: 'TOP NOTES', title: 'First Impression', time: '0 – 15 Minutes' },
    heart: { label: 'HEART NOTES', title: 'The Soul of the Scent', time: '15 Min – 4 Hours' },
    base: { label: 'BASE NOTES', title: 'Lasting Sillage', time: '4 – 14+ Hours' }
  };

  /* ===================== STATE ===================== */
  const STORAGE_KEY = 'elora_shopping_bag_v1';
  let bag = loadBag();
  let activeScentId = 'elora-rose';
  let activeNoteLevel = 'top';
  let currentModalProductId = null;
  let toastTimer = null;

  function loadBag() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      // Ignore storage errors
    }
    return [];
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch (e) {
      // Ignore storage errors
    }
  }

  /* ===================== DOM REFERENCES ===================== */
  const header = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.nav-link');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const backToTopBtn = document.getElementById('backToTop');

  // Bag Drawer
  const bagToggleBtn = document.getElementById('bagToggleBtn');
  const bagCloseBtn = document.getElementById('bagCloseBtn');
  const bagBackdrop = document.getElementById('bagBackdrop');
  const bagDrawer = document.getElementById('bagDrawer');
  const bagItemsEl = document.getElementById('bagItems');
  const bagCountEl = document.getElementById('bagCount');
  const bagSubtotalEl = document.getElementById('bagSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  // Product Modal
  const productModal = document.getElementById('productModal');
  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const productModalClose = document.getElementById('productModalClose');
  const modalAddToBagBtn = document.getElementById('modalAddToBagBtn');

  // Story Modal
  const storyModalBtn = document.getElementById('storyModalBtn');
  const storyModal = document.getElementById('storyModal');
  const storyModalBackdrop = document.getElementById('storyModalBackdrop');
  const storyModalClose = document.getElementById('storyModalClose');

  // Fragrance Experience
  const scentTabs = document.querySelectorAll('.scent-tab');
  const noteCards = document.querySelectorAll('.note-card');
  const auraRings = document.getElementById('auraRings');
  const auraCoreLabel = document.getElementById('auraCoreLabel');
  const auraCoreScent = document.getElementById('auraCoreScent');
  const auraCoreTime = document.getElementById('auraCoreTime');

  // Newsletter
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  // Toast
  const toastEl = document.getElementById('toast');

  /* ===================== TOAST NOTIFICATION ===================== */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastEl.setAttribute('aria-hidden', 'false');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 3200);
  }

  /* ===================== STICKY NAV, SCROLL SPY & BACK TO TOP ===================== */
  const trackedSections = Array.from(document.querySelectorAll('section[id]'));

  function handleScroll() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 520);
    }

    // Active navigation link spy
    const offset = scrollY + 180;
    let currentId = 'home';

    for (const section of trackedSections) {
      if (offset >= section.offsetTop && offset < section.offsetTop + section.offsetHeight) {
        const id = section.getAttribute('id');
        if (id === 'categories' || id === 'bestsellers') {
          currentId = 'collection';
        } else {
          currentId = id;
        }
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===================== MOBILE MENU ===================== */
  function toggleMobileMenu(forceClose) {
    if (!menuToggle || !mobileDrawer) return;
    const shouldOpen = forceClose === true ? false : !mobileDrawer.classList.contains('is-open');

    menuToggle.classList.toggle('is-open', shouldOpen);
    menuToggle.setAttribute('aria-expanded', String(shouldOpen));
    mobileDrawer.classList.toggle('is-open', shouldOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!shouldOpen));
    document.body.classList.toggle('no-scroll', shouldOpen);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => toggleMobileMenu());
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  /* ===================== SCROLL REVEAL ANIMATIONS ===================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ===================== CATEGORY INTERACTION ===================== */
  const categoryCards = document.querySelectorAll('.category-card');
  const bestSellerCards = document.querySelectorAll('.bestsellers-grid .product-card');

  categoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const selectedCat = card.getAttribute('data-category');
      bestSellerCards.forEach((pCard) => {
        const isMatch = pCard.getAttribute('data-category') === selectedCat;
        pCard.classList.toggle('is-highlighted', isMatch);
      });
      setTimeout(() => {
        bestSellerCards.forEach((pCard) => pCard.classList.remove('is-highlighted'));
      }, 3600);
    });
  });

  /* ===================== FRAGRANCE EXPERIENCE INTERACTION ===================== */
  function renderFragranceExperience() {
    const scent = PRODUCTS[activeScentId];
    if (!scent) return;

    ['top', 'heart', 'base'].forEach((level) => {
      const descEl = document.querySelector(`[data-note-desc="${level}"]`);
      const tagsEl = document.querySelector(`[data-note-tags="${level}"]`);
      if (descEl) descEl.textContent = scent.notes[level].desc;
      if (tagsEl) {
        tagsEl.innerHTML = scent.notes[level].tags.map((tag) => `<span>${tag}</span>`).join('');
      }
    });

    if (auraRings) {
      auraRings.setAttribute('data-active-level', activeNoteLevel);
    }

    const meta = LEVEL_META[activeNoteLevel];
    if (auraCoreLabel) auraCoreLabel.textContent = meta.label;
    if (auraCoreScent) auraCoreScent.textContent = scent.name;
    if (auraCoreTime) auraCoreTime.textContent = meta.time;

    noteCards.forEach((card) => {
      card.classList.toggle('active', card.getAttribute('data-level') === activeNoteLevel);
    });
  }

  scentTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeScentId = tab.getAttribute('data-scent');
      scentTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      renderFragranceExperience();
    });
  });

  noteCards.forEach((card) => {
    const activateLevel = () => {
      activeNoteLevel = card.getAttribute('data-level');
      renderFragranceExperience();
    };
    card.addEventListener('click', activateLevel);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateLevel();
      }
    });
  });

  renderFragranceExperience();

  /* ===================== SHOPPING BAG FUNCTIONALITY ===================== */
  function getTotalItems() {
    return bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function getSubtotal() {
    return bag.reduce((sum, item) => {
      const product = PRODUCTS[item.id];
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function renderBag() {
    const totalCount = getTotalItems();
    if (bagCountEl) {
      bagCountEl.textContent = String(totalCount);
    }
    if (bagSubtotalEl) {
      bagSubtotalEl.textContent = `$${getSubtotal()}`;
    }

    if (!bagItemsEl) return;

    if (bag.length === 0) {
      bagItemsEl.innerHTML = `
        <div class="bag-empty">
          <p>Your bag is currently empty.</p>
          <span>Discover our signature extraits to begin your olfactory wardrobe.</span>
        </div>
      `;
      return;
    }

    bagItemsEl.innerHTML = bag.map((item) => {
      const p = PRODUCTS[item.id];
      if (!p) return '';
      return `
        <div class="bag-item" data-item-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" class="bag-item-img" />
          <div>
            <div class="bag-item-top">
              <h3 class="bag-item-name">${p.name}</h3>
              <span class="bag-item-price">$${p.price * item.qty}</span>
            </div>
            <p class="bag-item-cat">${p.category}</p>
            <div class="bag-item-controls">
              <div class="qty-group">
                <button type="button" class="qty-btn" data-action="dec" data-id="${p.id}" aria-label="Decrease quantity of ${p.name}">&minus;</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${p.id}" aria-label="Increase quantity of ${p.name}">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-action="remove" data-id="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function addToBag(productId, triggerBtn) {
    const product = PRODUCTS[productId];
    if (!product) return;

    const existing = bag.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({ id: productId, qty: 1 });
    }

    saveBag();
    renderBag();

    if (bagCountEl) {
      bagCountEl.classList.remove('bump');
      void bagCountEl.offsetWidth;
      bagCountEl.classList.add('bump');
      setTimeout(() => bagCountEl.classList.remove('bump'), 320);
    }

    if (triggerBtn && triggerBtn.classList.contains('add-to-bag-btn')) {
      const label = triggerBtn.querySelector('.btn-bag-label');
      triggerBtn.classList.add('is-added');
      if (label) label.textContent = 'Added to Bag ✓';
      setTimeout(() => {
        triggerBtn.classList.remove('is-added');
        if (label) label.textContent = 'Add to Bag';
      }, 1500);
    }

    showToast(`${product.name} added to your shopping bag.`);
  }

  function openBagDrawer() {
    if (!bagDrawer || !bagBackdrop) return;
    bagDrawer.classList.add('is-open');
    bagBackdrop.classList.add('is-open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    bagBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeBagDrawer() {
    if (!bagDrawer || !bagBackdrop) return;
    bagDrawer.classList.remove('is-open');
    bagBackdrop.classList.remove('is-open');
    bagDrawer.setAttribute('aria-hidden', 'true');
    bagBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  if (bagToggleBtn) bagToggleBtn.addEventListener('click', openBagDrawer);
  if (bagCloseBtn) bagCloseBtn.addEventListener('click', closeBagDrawer);
  if (bagBackdrop) bagBackdrop.addEventListener('click', closeBagDrawer);

  if (bagItemsEl) {
    bagItemsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const id = btn.getAttribute('data-id');
      const action = btn.getAttribute('data-action');
      const index = bag.findIndex((i) => i.id === id);
      if (index === -1) return;

      if (action === 'inc') {
        bag[index].qty += 1;
      } else if (action === 'dec') {
        bag[index].qty -= 1;
        if (bag[index].qty <= 0) bag.splice(index, 1);
      } else if (action === 'remove') {
        bag.splice(index, 1);
      }

      saveBag();
      renderBag();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (bag.length === 0) {
        showToast('Your shopping bag is currently empty.');
        return;
      }
      const total = getSubtotal();
      bag = [];
      saveBag();
      renderBag();
      closeBagDrawer();
      showToast(`Thank you for your order ($${total}). Our Paris atelier will prepare your gift.`);
    });
  }

  // Bind all "Add to Bag" buttons
  document.querySelectorAll('.add-to-bag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const productId = btn.getAttribute('data-product-id');
      addToBag(productId, btn);
    });
  });

  renderBag();

  /* ===================== PRODUCT DETAILS MODAL ===================== */
  function openProductModal(productId) {
    const product = PRODUCTS[productId];
    if (!product || !productModal || !productModalBackdrop) return;

    currentModalProductId = productId;
    document.getElementById('modalProductImg').src = product.image;
    document.getElementById('modalProductImg').alt = `${product.name} luxury perfume bottle`;
    document.getElementById('modalProductCategory').textContent = product.category;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductPrice').textContent = `$${product.price}`;
    document.getElementById('modalProductDesc').textContent = product.description;
    document.getElementById('modalTopNotes').textContent = product.notes.top.summary;
    document.getElementById('modalHeartNotes').textContent = product.notes.heart.summary;
    document.getElementById('modalBaseNotes').textContent = product.notes.base.summary;

    productModal.classList.add('is-open');
    productModalBackdrop.classList.add('is-open');
    productModal.setAttribute('aria-hidden', 'false');
    productModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeProductModal() {
    if (!productModal || !productModalBackdrop) return;
    productModal.classList.remove('is-open');
    productModalBackdrop.classList.remove('is-open');
    productModal.setAttribute('aria-hidden', 'true');
    productModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('.view-details-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const productId = btn.getAttribute('data-product-id');
      if (productId) {
        e.preventDefault();
        openProductModal(productId);
      }
    });
  });

  if (productModalClose) productModalClose.addEventListener('click', closeProductModal);
  if (productModalBackdrop) productModalBackdrop.addEventListener('click', closeProductModal);

  if (modalAddToBagBtn) {
    modalAddToBagBtn.addEventListener('click', () => {
      if (currentModalProductId) {
        addToBag(currentModalProductId);
        closeProductModal();
        openBagDrawer();
      }
    });
  }

  /* ===================== BRAND STORY MODAL ===================== */
  function openStoryModal() {
    if (!storyModal || !storyModalBackdrop) return;
    storyModal.classList.add('is-open');
    storyModalBackdrop.classList.add('is-open');
    storyModal.setAttribute('aria-hidden', 'false');
    storyModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeStoryModal() {
    if (!storyModal || !storyModalBackdrop) return;
    storyModal.classList.remove('is-open');
    storyModalBackdrop.classList.remove('is-open');
    storyModal.setAttribute('aria-hidden', 'true');
    storyModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  if (storyModalBtn) storyModalBtn.addEventListener('click', openStoryModal);
  if (storyModalClose) storyModalClose.addEventListener('click', closeStoryModal);
  if (storyModalBackdrop) storyModalBackdrop.addEventListener('click', closeStoryModal);

  /* ===================== ESCAPE KEY HANDLER ===================== */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBagDrawer();
      closeProductModal();
      closeStoryModal();
      toggleMobileMenu(true);
    }
  });

  /* ===================== NEWSLETTER FORM VALIDATION ===================== */
  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    newsletterEmail.addEventListener('input', () => {
      if (newsletterFeedback.classList.contains('is-error')) {
        newsletterFeedback.textContent = '';
        newsletterFeedback.className = 'form-feedback';
      }
    });

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = newsletterEmail.value.trim();

      if (!value) {
        newsletterFeedback.textContent = 'Please enter your email address to join Maison ÉLORA.';
        newsletterFeedback.className = 'form-feedback is-error';
        newsletterEmail.focus();
        return;
      }

      if (!emailRegex.test(value)) {
        newsletterFeedback.textContent = 'Please enter a valid email address (e.g., name@domain.com).';
        newsletterFeedback.className = 'form-feedback is-error';
        newsletterEmail.focus();
        return;
      }

      newsletterFeedback.textContent = 'Welcome to the World of ÉLORA. Your private invitation is confirmed.';
      newsletterFeedback.className = 'form-feedback is-success';
      newsletterForm.reset();
      showToast('Subscribed to Maison ÉLORA dispatches.');
    });
  }
})();
