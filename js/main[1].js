(function () {
  const PROJECTS = {
    restaurant: {
      subtitle: 'Python Console Application',
      title: 'Restaurant Management System',
      description:
        'A Python console app featuring menu browsing, food search, ordering, cart management, order history, and automated billing with GST, discounts, and multiple payment methods.',
      highlights: [
        'Menu browsing, food search, and interactive cart management',
        'Automated itemized billing with discounts, GST, and multiple payment methods',
        'Structured using modular functions, dictionaries, and input validation',
      ],
      meta: ['Python', 'Console UI', 'Billing & GST'],
      githubUrl: 'https://github.com/Techie-riya/project.git',
    },
    'food-rescue': {
      subtitle: 'Full-Stack Web Platform',
      title: 'Food Rescue',
      description:
        'A full-stack Flask and SQLite website built to reduce food waste by connecting surplus food donors with receivers via a live India map, deployed live on Render.',
      highlights: [
        'Donor & receiver workflows with photo upload, expiry time, and pickup pin',
        'Live India map discovery with 4-digit pickup code, ratings, and allergen labels',
        'Built end-to-end backend logic and database, deployed live on Render',
      ],
      meta: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/Techie-riya/food-rescue.git',
      liveUrl: 'https://food-rescue-1n4b.onrender.com',
    },
    'flower-logo': {
      subtitle: 'HTML & CSS Craft',
      title: 'Animated Flower Logo',
      description:
        'An expressive animated flower logo created purely with HTML and CSS, focusing on petal geometry, positioning, color harmony, and smooth keyframe animations.',
      highlights: [
        'Layered petal geometry constructed with pure HTML and CSS',
        'Smooth continuous rotation and subtle breathing keyframes',
        'Zero external images or JavaScript dependencies',
      ],
      meta: ['HTML', 'CSS', 'Keyframe Animation'],
      githubUrl: 'https://github.com/Techie-riya/Logo-Design.git',
    },
  };

  const CERTIFICATES = {
    'python-rf': {
      kicker: 'Certificate of Completion · Sep 19, 2026',
      title: 'Python Programming',
      subtitle: 'Reliance Foundation Skilling Academy · Skill India Digital',
      description:
        'Successfully completed the 90-hour online skilling course on Python Programming authorized by Skill India Digital Hub.',
      imageUrl: 'assets/PYTHONPROGRAMMING_1__86cb4fbf.jpeg',
      documentUrl: 'assets/PYTHONPROGRAMMING_9980bf24.pdf',
      meta: ['90 Hours', 'ID: RFSA000622960'],
    },
    'cyber-nielit': {
      kicker: 'Bootcamp Certificate · 2026',
      title: 'Bootcamp on Cyber Security and Network Analysis',
      subtitle: 'NIELIT Patna · FutureSkills PRIME (MeitY & C-DAC)',
      description:
        'Completed intensive bootcamp training focused on cybersecurity fundamentals, network analysis, and practical security concepts.',
      meta: ['NIELIT Patna', 'FutureSkills PRIME'],
    },
  };

  // Profile photo fallback
  const profileImg = document.getElementById('profile-photo');
  const profileFallback = document.getElementById('profile-photo-fallback');
  if (profileImg && profileFallback) {
    profileImg.addEventListener('error', function () {
      profileImg.classList.add('hidden');
      profileFallback.classList.remove('hidden');
    });
  }

  // Mobile navigation drawer
  const menuToggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const iconMenu = menuToggleBtn ? menuToggleBtn.querySelector('.icon-menu') : null;
  const iconClose = menuToggleBtn ? menuToggleBtn.querySelector('.icon-close') : null;

  function closeMobileNav() {
    if (!mobileNav || !menuToggleBtn) return;
    mobileNav.classList.add('hidden');
    menuToggleBtn.setAttribute('aria-expanded', 'false');
    menuToggleBtn.setAttribute('aria-label', 'Open navigation menu');
    if (iconMenu) iconMenu.classList.remove('hidden');
    if (iconClose) iconClose.classList.add('hidden');
  }

  if (menuToggleBtn && mobileNav) {
    menuToggleBtn.addEventListener('click', function () {
      const isHidden = mobileNav.classList.contains('hidden');
      if (isHidden) {
        mobileNav.classList.remove('hidden');
        menuToggleBtn.setAttribute('aria-expanded', 'true');
        menuToggleBtn.setAttribute('aria-label', 'Close navigation menu');
        if (iconMenu) iconMenu.classList.add('hidden');
        if (iconClose) iconClose.classList.remove('hidden');
      } else {
        closeMobileNav();
      }
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });
  }

  // Copy email action
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  if (copyEmailBtn && copyEmailLabel) {
    let resetTimer;
    copyEmailBtn.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText('riyakumari11611@gmail.com');
        copyEmailLabel.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          copyEmailLabel.textContent = 'Copy';
        }, 2000);
      } catch (e) {
        copyEmailLabel.textContent = 'Copy';
      }
    });
  }

  // Contact form validation and confirmation
  const contactForm = document.getElementById('contact-form');
  const formError = document.getElementById('form-error');
  const formErrorText = document.getElementById('form-error-text');
  const formSuccess = document.getElementById('form-success');
  const formSuccessGreeting = document.getElementById('form-success-greeting');
  const formSummaryEmail = document.getElementById('form-summary-email');
  const formSummaryMessage = document.getElementById('form-summary-message');
  const formMailtoLink = document.getElementById('form-mailto-link');
  const formResetBtn = document.getElementById('form-reset-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
      const email = emailInput instanceof HTMLInputElement ? emailInput.value.trim() : '';
      const message =
        messageInput instanceof HTMLTextAreaElement ? messageInput.value.trim() : '';

      let errorMessage = '';
      if (!name) {
        errorMessage = 'Please enter your name.';
      } else if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorMessage = 'Please enter a valid email address.';
      } else if (!message) {
        errorMessage = 'Please write a short message.';
      }

      if (errorMessage) {
        if (formError && formErrorText) {
          formErrorText.textContent = errorMessage;
          formError.classList.remove('hidden');
        }
        return;
      }

      if (formError) formError.classList.add('hidden');
      if (formSuccessGreeting) {
        formSuccessGreeting.textContent =
          'Thank you, ' +
          name +
          '. Your message has been recorded below. You can send it directly via your email client.';
      }
      if (formSummaryEmail) formSummaryEmail.textContent = email;
      if (formSummaryMessage) formSummaryMessage.textContent = message;
      if (formMailtoLink instanceof HTMLAnchorElement) {
        const subject = encodeURIComponent('Portfolio Inquiry from ' + name);
        const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
        formMailtoLink.href =
          'mailto:riyakumari11611@gmail.com?subject=' + subject + '&body=' + body;
      }

      contactForm.classList.add('hidden');
      if (formSuccess) formSuccess.classList.remove('hidden');
      if (contactForm instanceof HTMLFormElement) contactForm.reset();
    });
  }

  if (formResetBtn && contactForm && formSuccess) {
    formResetBtn.addEventListener('click', function () {
      formSuccess.classList.add('hidden');
      contactForm.classList.remove('hidden');
    });
  }

  // Modal logic
  const modalBackdrop = document.getElementById('detail-modal');
  const modalPanel = document.getElementById('modal-panel');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalMedia = document.getElementById('modal-media');
  const modalDescription = document.getElementById('modal-description');
  const modalHighlightsWrap = document.getElementById('modal-highlights-wrap');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalMeta = document.getElementById('modal-meta');
  const modalActions = document.getElementById('modal-actions');

  function closeModal() {
    if (modalBackdrop) modalBackdrop.classList.add('hidden');
    if (modalMedia) {
      modalMedia.innerHTML = '';
      modalMedia.classList.add('hidden');
    }
  }

  function renderMetaItems(container, items) {
    if (!container) return;
    container.innerHTML = '';
    items.forEach(function (item, index) {
      if (index > 0) {
        const dot = document.createElement('span');
        dot.setAttribute('aria-hidden', 'true');
        dot.textContent = '·';
        container.appendChild(dot);
      }
      const span = document.createElement('span');
      span.textContent = item;
      container.appendChild(span);
    });
  }

  function openProjectModal(projectId) {
    const project = PROJECTS[projectId];
    if (!project || !modalBackdrop) return;

    if (modalKicker) modalKicker.textContent = project.subtitle;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalSubtitle) {
      modalSubtitle.textContent = '';
      modalSubtitle.classList.add('hidden');
    }
    if (modalMedia) {
      modalMedia.innerHTML = '';
      modalMedia.classList.add('hidden');
    }
    if (modalDescription) modalDescription.textContent = project.description;

    if (modalHighlightsWrap && modalHighlights) {
      modalHighlights.innerHTML = '';
      project.highlights.forEach(function (point) {
        const li = document.createElement('li');
        li.textContent = point;
        modalHighlights.appendChild(li);
      });
      modalHighlightsWrap.classList.remove('hidden');
    }

    renderMetaItems(modalMeta, project.meta);

    if (modalActions) {
      modalActions.innerHTML = '';
      if (project.liveUrl) {
        const liveLink = document.createElement('a');
        liveLink.href = project.liveUrl;
        liveLink.target = '_blank';
        liveLink.rel = 'noopener noreferrer';
        liveLink.className = 'btn btn-outline btn-sm';
        liveLink.textContent = 'Live Demo';
        modalActions.appendChild(liveLink);
      }

      const ghLink = document.createElement('a');
      ghLink.href = project.githubUrl;
      ghLink.target = '_blank';
      ghLink.rel = 'noopener noreferrer';
      ghLink.className = 'btn btn-primary btn-sm';
      ghLink.textContent = 'View on GitHub';
      modalActions.appendChild(ghLink);
    }

    modalBackdrop.classList.remove('hidden');
  }

  function openCertModal(certId) {
    const cert = CERTIFICATES[certId];
    if (!cert || !modalBackdrop) return;

    if (modalKicker) modalKicker.textContent = cert.kicker;
    if (modalTitle) modalTitle.textContent = cert.title;
    if (modalSubtitle) {
      modalSubtitle.textContent = cert.subtitle;
      modalSubtitle.classList.remove('hidden');
    }

    if (modalMedia) {
      modalMedia.innerHTML = '';
      if (cert.imageUrl) {
        const img = document.createElement('img');
        img.src = cert.imageUrl;
        img.alt = cert.title + ' certificate';
        img.referrerPolicy = 'no-referrer';
        modalMedia.appendChild(img);
        modalMedia.classList.remove('hidden');
      } else {
        modalMedia.classList.add('hidden');
      }
    }

    if (modalDescription) modalDescription.textContent = cert.description;
    if (modalHighlightsWrap) modalHighlightsWrap.classList.add('hidden');
    renderMetaItems(modalMeta, cert.meta);

    if (modalActions) {
      modalActions.innerHTML = '';
      if (cert.documentUrl) {
        const openPdf = document.createElement('a');
        openPdf.href = cert.documentUrl;
        openPdf.target = '_blank';
        openPdf.rel = 'noopener noreferrer';
        openPdf.className = 'btn btn-outline btn-sm';
        openPdf.textContent = 'Open PDF';
        modalActions.appendChild(openPdf);

        const dlPdf = document.createElement('a');
        dlPdf.href = cert.documentUrl;
        dlPdf.setAttribute('download', '');
        dlPdf.className = 'btn btn-primary btn-sm';
        dlPdf.textContent = 'Download PDF';
        modalActions.appendChild(dlPdf);
      }
    }

    modalBackdrop.classList.remove('hidden');
  }

  document.querySelectorAll('[data-project-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-project-id');
      if (id) openProjectModal(id);
    });
  });

  document.querySelectorAll('[data-cert-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-cert-id');
      if (id) openCertModal(id);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  if (modalPanel) {
    modalPanel.addEventListener('click', function (event) {
      event.stopPropagation();
    });
  }

  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeModal();
      closeMobileNav();
    }
  });
})();
