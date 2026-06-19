document.addEventListener("DOMContentLoaded", function () {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links-container a.nav-link").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  document.querySelectorAll(".quick-contact-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = form.querySelector("[name='name']").value.trim();
      const email = form.querySelector("[name='email']").value.trim();
      const service = form.querySelector("[name='service']").value;
      const status = form.querySelector(".form-status");

      status.textContent = `Thanks, ${name}! Your ${service.toLowerCase()} request was received. We’ll reply to ${email} within one business day.`;
      status.classList.add("success");
      form.reset();
    });
  });

  // ——— Site banner ———
  (function initSiteBanner() {
    const banner = document.createElement('div');
    banner.className = 'site-banner';
    banner.innerHTML = 'Need a fast quote? <a href="contact us.html">Contact DroneScope Media</a> for a quick response from our team.';
    document.body.insertBefore(banner, document.body.firstChild);
  })();

  // ——— Cookie consent banner ———
  (function initCookieConsent() {
    const consentKey = 'dsm_cookie_consent';

    function safeGet() {
      try {
        return localStorage.getItem(consentKey);
      } catch (error) {
        return document.cookie.split('; ').find(row => row.startsWith(consentKey + '='))?.split('=')[1] || null;
      }
    }

    function safeSet(value) {
      try {
        localStorage.setItem(consentKey, value);
      } catch (error) {
        document.cookie = `${consentKey}=${value}; max-age=31536000; path=/`;
      }
    }

    if (safeGet() === 'accepted') return;

    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.innerHTML = `
      <p>We use cookies to improve your experience on this site. By continuing, you agree to our use of cookies. <a href="contact us.html">Learn more</a>.</p>
      <div>
        <button type="button" class="accept">Accept</button>
        <button type="button" class="dismiss">Dismiss</button>
      </div>
    `;

    const acceptButton = banner.querySelector('button.accept');
    const dismissButton = banner.querySelector('button.dismiss');

    function hideBanner() {
      banner.style.display = 'none';
      banner.setAttribute('aria-hidden', 'true');
    }

    acceptButton.addEventListener('click', function () {
      safeSet('accepted');
      hideBanner();
    });

    dismissButton.addEventListener('click', hideBanner);

    document.body.appendChild(banner);
    banner.style.display = 'flex';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
  })();

  // ——— Back to top button ———
  (function initBackToTop() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.type = 'button';
    button.setAttribute('aria-label', 'Back to top');
    button.textContent = '↑ Top';
    document.body.appendChild(button);

    function updateVisibility() {
      button.classList.toggle('show', window.scrollY > 300);
    }

    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      button.blur();
    });

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
  })();

  // ——— Services page spotlight ———
  (function initServicesSpotlight() {
    const container = document.getElementById('serviceSpotlight');
    if (!container) return;

    const data = {
      real: {
        title: 'Real Estate Media',
        description: 'Showcase listings and developments with high-impact aerial imagery and promotional video that highlights space, scale, and selling points.',
        list: ['Exterior drone photos', 'Property overview footage', 'Fast delivery for listings']
      },
      event: {
        title: 'Event Coverage',
        description: 'Capture launches, ceremonies, and outdoor events with cinematic aerial footage that adds atmosphere and energy to every story.',
        list: ['Venue overview shots', 'Drone highlight reels', 'Safe flight operations']
      },
      inspection: {
        title: 'Inspection Flights',
        description: 'Inspect roofs, solar arrays, and infrastructure from above with crisp aerial imagery that supports reporting and risk review.',
        list: ['Detail-focused photographs', 'Progress documentation', 'Practical review visuals']
      }
    };

    const title = container.querySelector('#spotlightTitle');
    const description = container.querySelector('#spotlightDescription');
    const list = container.querySelector('#spotlightList');
    const buttons = Array.from(container.querySelectorAll('.service-tab'));

    function updateService(key) {
      const item = data[key];
      if (!item) return;
      buttons.forEach(btn => btn.classList.toggle('is-active', btn.dataset.service === key));
      title.textContent = item.title;
      description.textContent = item.description;
      list.innerHTML = item.list.map(text => `<li>${text}</li>`).join('');
      container.querySelector('.spotlight-content').classList.remove('animate');
      void container.querySelector('.spotlight-content').offsetWidth;
      container.querySelector('.spotlight-content').classList.add('animate');
    }

    buttons.forEach(button => {
      button.addEventListener('click', () => updateService(button.dataset.service));
    });

    updateService('real');
  })();

  // ——— Gallery slider ———
  (function initGallerySlider() {
    const slider = document.getElementById('gallerySlider');
    if (!slider) return;
    const slidesEl = slider.querySelector('.slides');
    const slides = Array.from(slider.querySelectorAll('.slide'));
    const prevBtn = slider.querySelector('.slider-btn.prev');
    const nextBtn = slider.querySelector('.slider-btn.next');
    const dotsContainer = slider.querySelector('.slider-dots');
    let current = 0;
    let timer = null;
    const AUTO_MS = 4000;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slidesEl.style.transform = `translateX(${ -current * 100 }%)`;
      updateDots();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function updateDots() {
      Array.from(dotsContainer.children).forEach((btn, i) => {
        btn.classList.toggle('active', i === current);
        btn.setAttribute('aria-selected', i === current ? 'true' : 'false');
        btn.setAttribute('tabindex', i === current ? '0' : '-1');
      });
    }

    slides.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.className = i === 0 ? 'active' : '';
      btn.setAttribute('role','tab');
      btn.setAttribute('aria-label', `Slide ${i+1}`);
      btn.addEventListener('click', () => { goTo(i); resetTimer(); });
      dotsContainer.appendChild(btn);
    });

    nextBtn.addEventListener('click', () => { next(); resetTimer(); });
    prevBtn.addEventListener('click', () => { prev(); resetTimer(); });

    slider.addEventListener('mouseenter', pauseTimer);
    slider.addEventListener('focusin', pauseTimer);
    slider.addEventListener('mouseleave', resumeTimer);
    slider.addEventListener('focusout', resumeTimer);

    function startTimer() { timer = setInterval(next, AUTO_MS); }
    function pauseTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function resumeTimer() { if (!timer) startTimer(); }
    function resetTimer() { pauseTimer(); resumeTimer(); }

    // Keyboard navigation
    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    });

    // Start
    goTo(0);
    startTimer();
  })();

  // ——— Lightbox gallery ———
  (function initLightboxGallery() {
    const thumbnails = Array.from(document.querySelectorAll('.gallery-img, #gallerySlider .slide img'));
    if (!thumbnails.length) return;

    const items = thumbnails.map((img) => ({ src: img.src, alt: img.alt || 'Gallery image' }));
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <div class="lightbox-content" role="dialog" aria-modal="true" aria-label="Image preview">
        <button class="lightbox-close" aria-label="Close image">&times;</button>
        <button class="lightbox-nav prev" aria-label="Previous image">&#10094;</button>
        <img src="" alt="">
        <button class="lightbox-nav next" aria-label="Next image">&#10095;</button>
        <div class="lightbox-caption"></div>
      </div>
    `;

    const imageEl = overlay.querySelector('img');
    const captionEl = overlay.querySelector('.lightbox-caption');
    const closeBtn = overlay.querySelector('.lightbox-close');
    const prevBtn = overlay.querySelector('.lightbox-nav.prev');
    const nextBtn = overlay.querySelector('.lightbox-nav.next');
    let currentIndex = 0;

    function openLightbox(index) {
      currentIndex = (index + items.length) % items.length;
      const item = items[currentIndex];
      imageEl.src = item.src;
      imageEl.alt = item.alt;
      captionEl.textContent = item.alt;
      overlay.classList.add('active');
      document.body.classList.add('lightbox-open');
    }

    function closeLightbox() {
      overlay.classList.remove('active');
      document.body.classList.remove('lightbox-open');
    }

    function showPrev() { openLightbox(currentIndex - 1); }
    function showNext() { openLightbox(currentIndex + 1); }

    thumbnails.forEach((thumb, index) => {
      thumb.style.cursor = 'zoom-in';
      thumb.tabIndex = 0;
      thumb.addEventListener('click', () => openLightbox(index));
      thumb.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(index);
        }
      });
    });

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target === imageEl) closeLightbox();
    });
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);

    document.addEventListener('keydown', (event) => {
      if (!overlay.classList.contains('active')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    });

    document.body.appendChild(overlay);
  })();

  // ——— Signup form  ———
  (function initSignupForm() {
    const form = document.getElementById('signupForm');
    if (!form) return;
    const successBanner = document.getElementById('successBanner');

    const fields = {
      fullName: { el: document.getElementById('fullName'), errEl: document.getElementById('fullNameError') },
      email: { el: document.getElementById('email'), errEl: document.getElementById('emailError') },
      phone: { el: document.getElementById('phone'), errEl: document.getElementById('phoneError') },
      age: { el: document.getElementById('age'), errEl: document.getElementById('ageError') },
      password: { el: document.getElementById('password'), errEl: document.getElementById('passwordError') },
      confirmPassword: { el: document.getElementById('confirmPassword'), errEl: document.getElementById('confirmPasswordError') },
      bio: { el: document.getElementById('bio'), errEl: document.getElementById('bioError') }
    };

    function setError(field, message) {
      field.el.classList.add('error');
      field.el.classList.remove('success');
      field.errEl.textContent = '⚠ ' + message;
      field.errEl.classList.add('show');
    }

    function setSuccess(field) {
      field.el.classList.remove('error');
      field.el.classList.add('success');
      field.errEl.classList.remove('show');
      field.errEl.textContent = '';
    }

    function clearState(field) {
      field.el.classList.remove('error', 'success');
      field.errEl.classList.remove('show');
      field.errEl.textContent = '';
    }

    function validateFullName(showState = true) {
      const value = fields.fullName.el.value.trim();
      if (value.length === 0) {
        if (showState) setError(fields.fullName, 'Full name is required.');
        return false;
      }
      if (value.length < 2) {
        if (showState) setError(fields.fullName, 'Name must be at least 2 characters.');
        return false;
      }
      if (!/^[A-Za-z\s'-]+$/.test(value)) {
        if (showState) setError(fields.fullName, "Name can only contain letters, spaces, hyphens, and apostrophes.");
        return false;
      }
      if (showState) setSuccess(fields.fullName);
      return true;
    }

    function validateEmail(showState = true) {
      const value = fields.email.el.value.trim();
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value.length === 0) {
        if (showState) setError(fields.email, 'Email address is required.');
        return false;
      }
      if (!pattern.test(value)) {
        if (showState) setError(fields.email, 'Enter a valid email address (e.g. name@example.com).');
        return false;
      }
      if (showState) setSuccess(fields.email);
      return true;
    }

    function validatePhone(showState = true) {
      const raw = fields.phone.el.value.trim();
      const digitsOnly = raw.replace(/[\s-]/g, '');
      if (raw.length === 0) {
        if (showState) setError(fields.phone, 'Phone number is required.');
        return false;
      }
      if (!/^\d{10}$/.test(digitsOnly)) {
        if (showState) setError(fields.phone, 'Phone number must be exactly 10 digits.');
        return false;
      }
      if (showState) setSuccess(fields.phone);
      return true;
    }

    function validateAge(showState = true) {
      const value = fields.age.el.value.trim();
      if (value.length === 0) {
        if (showState) setError(fields.age, 'Age is required.');
        return false;
      }
      if (!/^\d+$/.test(value)) {
        if (showState) setError(fields.age, 'Age must be a whole number.');
        return false;
      }
      const num = parseInt(value, 10);
      if (num < 13) {
        if (showState) setError(fields.age, 'You must be at least 13 years old.');
        return false;
      }
      if (num > 120) {
        if (showState) setError(fields.age, 'Enter a realistic age.');
        return false;
      }
      if (showState) setSuccess(fields.age);
      return true;
    }

    function getPasswordStrength(value) {
      let score = 0;
      if (value.length >= 8) score++;
      if (value.length >= 12) score++;
      if (/[A-Z]/.test(value)) score++;
      if (/[0-9]/.test(value)) score++;
      if (/[^A-Za-z0-9]/.test(value)) score++;
      return score; // 0–5
    }

    function updateStrengthMeter() {
      const value = fields.password.el.value;
      const score = getPasswordStrength(value);
      const fill = document.getElementById('strengthFill');
      const label = document.getElementById('strengthLabel');
      const pct = (score / 5) * 100;
      fill.style.width = pct + '%';

      if (value.length === 0) {
        fill.style.background = '#d4d8de';
        label.textContent = 'Use 8+ characters with a number and a symbol';
        label.style.color = '';
      } else if (score <= 2) {
        fill.style.background = '#c0392b';
        label.textContent = 'Weak password';
        label.style.color = '#c0392b';
      } else if (score <= 3) {
        fill.style.background = '#e0a020';
        label.textContent = 'Fair password';
        label.style.color = '#e0a020';
      } else if (score === 4) {
        fill.style.background = '#2e75b6';
        label.textContent = 'Good password';
        label.style.color = '#2e75b6';
      } else {
        fill.style.background = '#2e7d4f';
        label.textContent = 'Strong password';
        label.style.color = '#2e7d4f';
      }
    }

    function validatePassword(showState = true) {
      const value = fields.password.el.value;
      if (value.length === 0) {
        if (showState) setError(fields.password, 'Password is required.');
        return false;
      }
      if (value.length < 8) {
        if (showState) setError(fields.password, 'Password must be at least 8 characters.');
        return false;
      }
      if (!/[0-9]/.test(value)) {
        if (showState) setError(fields.password, 'Password must include at least one number.');
        return false;
      }
      if (!/[^A-Za-z0-9]/.test(value)) {
        if (showState) setError(fields.password, 'Password must include at least one symbol.');
        return false;
      }
      if (showState) setSuccess(fields.password);
      return true;
    }

    function validateConfirmPassword(showState = true) {
      const value = fields.confirmPassword.el.value;
      const original = fields.password.el.value;
      if (value.length === 0) {
        if (showState) setError(fields.confirmPassword, 'Please confirm your password.');
        return false;
      }
      if (value !== original) {
        if (showState) setError(fields.confirmPassword, 'Passwords do not match.');
        return false;
      }
      if (showState) setSuccess(fields.confirmPassword);
      return true;
    }

    function validateBio(showState = true) {
      const value = fields.bio.el.value;
      if (value.length > 100) {
        if (showState) setError(fields.bio, 'Bio cannot exceed 100 characters.');
        return false;
      }
      if (showState) {
        if (value.length > 0) setSuccess(fields.bio);
        else clearState(fields.bio);
      }
      return true;
    }

    function updateBioCount() {
      const len = fields.bio.el.value.length;
      document.getElementById('bioCount').textContent = len + ' / 100';
    }

    fields.fullName.el.addEventListener('blur', () => validateFullName());
    fields.email.el.addEventListener('blur', () => validateEmail());
    fields.phone.el.addEventListener('blur', () => validatePhone());
    fields.age.el.addEventListener('blur', () => validateAge());
    fields.password.el.addEventListener('blur', () => validatePassword());
    fields.confirmPassword.el.addEventListener('blur', () => validateConfirmPassword());
    fields.bio.el.addEventListener('blur', () => validateBio());

    fields.password.el.addEventListener('input', updateStrengthMeter);
    fields.bio.el.addEventListener('input', updateBioCount);

    fields.password.el.addEventListener('input', () => {
      if (fields.confirmPassword.el.value.length > 0) validateConfirmPassword();
    });

    Object.values(fields).forEach(field => {
      field.el.addEventListener('input', () => {
        if (field.el.classList.contains('error')) {
          field.el.classList.remove('error');
          field.errEl.classList.remove('show');
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (successBanner) {
        successBanner.classList.remove('show');
        successBanner.setAttribute('aria-hidden','true');
      }

      const validations = [
        validateFullName(),
        validateEmail(),
        validatePhone(),
        validateAge(),
        validatePassword(),
        validateConfirmPassword(),
        validateBio()
      ];

      const allValid = validations.every(Boolean);

      if (allValid) {
        if (successBanner) {
          successBanner.classList.add('show');
          successBanner.setAttribute('aria-hidden','false');
          successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Example: send to server (uncomment and set the URL)
        // fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fullName: fields.fullName.el.value.trim(), email: fields.email.el.value.trim() }) })
        //  .then(r => r.json()).then(console.log).catch(console.error);
      } else {
        const firstInvalid = form.querySelector('.error');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  })();

  // ——— Index page enhancements: counters ———
  (function initIndexEnhancements() {
    if (!/index\.html?$/.test(currentPage)) return;

    const stats = Array.from(document.querySelectorAll('.stat'));
    if (stats.length === 0) return;

    function animateValue(el, start, end, duration) {
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        el.textContent = value;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target') || '0', 10);
          animateValue(el, 0, target, 1200);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    stats.forEach(s => obs.observe(s));
  })();
});