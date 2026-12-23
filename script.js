/* =========================================================
   Musthafa Friendship Koottayma — Interactive Behavior
   ========================================================= */

(() => {
  'use strict';

  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = Array.from(document.querySelectorAll('.nav-link'));
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  };

  /* ---------------- Sticky Header & Scroll Spy ---------------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);

    const scrollPos = window.scrollY + 140;
    let currentId = 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    navItems.forEach((link) => {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', target === currentId);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------------- Mobile Menu ---------------- */
  const setMenuOpen = (isOpen) => {
    navLinks.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  };

  navToggle.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (!navLinks.classList.contains('open')) return;
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  /* ---------------- Reveal Animations ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------- Animated Count-Up Metrics ---------------- */
  const counters = document.querySelectorAll('.impact-num');
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const impactSection = document.getElementById('impact');
  if (impactSection && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0].isIntersecting) {
          counters.forEach(animateCounter);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    counterObserver.observe(impactSection);
  } else {
    counters.forEach((el) => {
      el.textContent = (el.dataset.target || '0') + (el.dataset.suffix || '');
    });
  }

  /* ---------------- Program Details Modal ---------------- */
  const programData = {
    reunions: {
      tag: 'Fellowship',
      title: 'Annual Reunions & Trips',
      img: 'assets/trip-nature.jpg',
      alt: 'Friends walking together along a scenic green hillside trail',
      desc: 'Nothing keeps a friendship alive like shared horizons. Each year we plan relaxed get-togethers and scenic outings where everyone can pause the rush of daily life and reconnect deeply.',
      highlights: [
        'Annual community courtyard gathering with stories, dinner & music',
        'Group hill-station and coastal day trips suitable for families and friends',
        'Dedicated photo memories archive shared across our collective'
      ]
    },
    charity: {
      tag: 'Service',
      title: 'Charity & Relief Drives',
      img: 'assets/charity-drive.jpg',
      alt: 'Friends organizing groceries and notebooks for a community relief drive',
      desc: 'Friendship shines brightest when it lifts others. Our volunteers quietly organize essential support for neighbors, elders, and students whenever our community needs an extra hand.',
      highlights: [
        'Essential grocery & seasonal ration kits packed and delivered by volunteers',
        'Back-to-school book bags and stationery support for local children',
        'Transparent, member-driven coordination with zero fuss'
      ]
    },
    welfare: {
      tag: 'Care',
      title: 'Welfare & Celebrations',
      img: 'assets/event-celebration.jpg',
      alt: 'Warm outdoor reunion dinner under canopies of fairy lights',
      desc: 'A true koottayma stands shoulder to shoulder in both celebration and hardship. From joyful wedding feasts to emergency medical support, we make sure nobody walks alone.',
      highlights: [
        'Collective family welfare support during medical or urgent situations',
        'Warm presence at weddings, housewarmings, and milestone celebrations',
        'Inclusive festive gatherings honoring everyone’s traditions'
      ]
    },
    sports: {
      tag: 'Energy',
      title: 'Sports & Active Meetups',
      img: 'assets/sports-meetup.jpg',
      alt: 'Friends celebrating after a friendly outdoor football match',
      desc: 'Friendly competition brings out the biggest smiles. Our sports meetups welcome seasoned players and casual beginners alike for healthy fun, teamwork, and post-match tea.',
      highlights: [
        'Friendly evening football (7s) matches on local green turfs',
        'Seasonal community tournaments bringing generations together',
        'Post-game chai hangouts to unwind and catch up'
      ]
    }
  };

  const programModal = document.getElementById('programModal');
  const closeProgramModal = document.getElementById('closeProgramModal');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalCta = document.getElementById('modalCta');

  const openProgram = (key) => {
    const info = programData[key];
    if (!info) return;
    modalImg.src = info.img;
    modalImg.alt = info.alt;
    modalTag.textContent = info.tag;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modalHighlights.innerHTML = info.highlights.map((item) => `<li>${item}</li>`).join('');
    programModal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeProgramModal.focus();
  };

  const hideProgramModal = () => {
    programModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.program-card').forEach((card) => {
    card.addEventListener('click', () => openProgram(card.dataset.program));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProgram(card.dataset.program);
      }
    });
  });

  closeProgramModal.addEventListener('click', hideProgramModal);
  modalCta.addEventListener('click', hideProgramModal);
  programModal.addEventListener('click', (e) => {
    if (e.target === programModal) hideProgramModal();
  });

  /* ---------------- Gallery Filter & Lightbox ---------------- */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  const getVisibleItems = () => galleryItems.filter((item) => !item.classList.contains('is-hidden'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      galleryItems.forEach((item) => {
        const matches = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let activeLbIndex = 0;

  const updateLightbox = () => {
    const visible = getVisibleItems();
    if (!visible.length) return;
    activeLbIndex = (activeLbIndex + visible.length) % visible.length;
    const item = visible[activeLbIndex];
    const img = item.querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = item.dataset.caption || '';
  };

  const openLightbox = (item) => {
    const visible = getVisibleItems();
    activeLbIndex = Math.max(visible.indexOf(item), 0);
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => { activeLbIndex -= 1; updateLightbox(); });
  lbNext.addEventListener('click', () => { activeLbIndex += 1; updateLightbox(); });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!programModal.hidden) hideProgramModal();
      if (!lightbox.hidden) closeLightbox();
    } else if (!lightbox.hidden) {
      if (e.key === 'ArrowLeft') { activeLbIndex -= 1; updateLightbox(); }
      if (e.key === 'ArrowRight') { activeLbIndex += 1; updateLightbox(); }
    }
  });

  /* ---------------- Event RSVPs (localStorage) ---------------- */
  const RSVP_KEY = 'mfk_rsvps_v1';
  let savedRsvps = {};
  try {
    savedRsvps = JSON.parse(localStorage.getItem(RSVP_KEY) || '{}');
  } catch {
    savedRsvps = {};
  }

  document.querySelectorAll('.event-card').forEach((card) => {
    const id = card.dataset.eventId;
    const btn = card.querySelector('.rsvp-btn');
    const countEl = card.querySelector('.rsvp-count strong');
    const baseCount = Number(countEl.dataset.count || 0);

    const renderState = () => {
      const confirmed = Boolean(savedRsvps[id]);
      btn.classList.toggle('is-confirmed', confirmed);
      btn.textContent = confirmed ? 'RSVP Confirmed ✓' : 'RSVP Now';
      countEl.textContent = String(baseCount + (confirmed ? 1 : 0));
    };

    renderState();

    btn.addEventListener('click', () => {
      savedRsvps[id] = !savedRsvps[id];
      try {
        localStorage.setItem(RSVP_KEY, JSON.stringify(savedRsvps));
      } catch {
        // Storage unavailable; ignore gracefully
      }
      renderState();
      showToast(
        savedRsvps[id]
          ? 'RSVP saved locally! See you at the gathering.'
          : 'RSVP removed.'
      );
    });
  });

  /* ---------------- Voices Testimonial Carousel ---------------- */
  const quoteSlides = Array.from(document.querySelectorAll('.quote-slide'));
  const quoteDots = Array.from(document.querySelectorAll('.q-dot'));
  const prevQuote = document.getElementById('prevQuote');
  const nextQuote = document.getElementById('nextQuote');
  let quoteIndex = 0;

  const showQuote = (idx) => {
    quoteIndex = (idx + quoteSlides.length) % quoteSlides.length;
    quoteSlides.forEach((s, i) => s.classList.toggle('active', i === quoteIndex));
    quoteDots.forEach((d, i) => {
      const active = i === quoteIndex;
      d.classList.toggle('active', active);
      d.setAttribute('aria-selected', String(active));
    });
  };

  prevQuote.addEventListener('click', () => showQuote(quoteIndex - 1));
  nextQuote.addEventListener('click', () => showQuote(quoteIndex + 1));
  quoteDots.forEach((dot) => {
    dot.addEventListener('click', () => showQuote(Number(dot.dataset.index)));
  });

  // Gentle auto-advance, pauses on hover
  const voicesShell = document.querySelector('.voices-shell');
  let quoteTimer = setInterval(() => showQuote(quoteIndex + 1), 6500);
  voicesShell.addEventListener('mouseenter', () => clearInterval(quoteTimer));
  voicesShell.addEventListener('mouseleave', () => {
    quoteTimer = setInterval(() => showQuote(quoteIndex + 1), 6500);
  });

  /* ---------------- Join / Contact Form Validation ---------------- */
  const joinForm = document.getElementById('joinForm');
  const formSuccess = document.getElementById('formSuccess');
  const successName = document.getElementById('successName');
  const resetFormBtn = document.getElementById('resetFormBtn');

  const setFieldError = (inputId, errId, message) => {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    err.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
  };

  joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    let valid = true;

    if (name.length < 2) {
      setFieldError('fullName', 'errName', 'Please enter your name.');
      valid = false;
    } else {
      setFieldError('fullName', 'errName', '');
    }

    if (phone.length < 7) {
      setFieldError('phone', 'errPhone', 'Please enter a valid phone or WhatsApp number.');
      valid = false;
    } else {
      setFieldError('phone', 'errPhone', '');
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('email', 'errEmail', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('email', 'errEmail', '');
    }

    if (message.length < 8) {
      setFieldError('message', 'errMessage', 'Please write a short message (at least 8 characters).');
      valid = false;
    } else {
      setFieldError('message', 'errMessage', '');
    }

    if (!valid) return;

    successName.textContent = name.split(' ')[0];
    joinForm.hidden = true;
    formSuccess.hidden = false;
    showToast('Thank you for reaching out to Musthafa Friendship Koottayma!');
  });

  resetFormBtn.addEventListener('click', () => {
    joinForm.reset();
    formSuccess.hidden = true;
    joinForm.hidden = false;
  });

  /* ---------------- Newsletter Mini Form ---------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsEmail');
    if (!input.value.trim()) return;
    input.value = '';
    showToast('Subscribed locally! Updates demo saved.');
  });

  /* ---------------- Current Year ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
