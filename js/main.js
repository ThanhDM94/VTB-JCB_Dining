/**
 * VietinBank - JCB Dining | Main Interactive Script
 * Handles header scroll state, restaurant filtering, show more, modals & 24/7 contact form
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const restaurantGrid = document.getElementById('restaurantGrid');
  const filterButtons = document.querySelectorAll('.filter-pill');
  const showMoreBtn = document.getElementById('showMoreBtn');
  const contactForm = document.getElementById('conciergeForm');
  const formFeedback = document.getElementById('formFeedback');
  const langButtons = document.querySelectorAll('.lang-switch__btn');

  const restaurants = window.JCB_DINING_DATA?.restaurants || [];
  let activeCity = 'all';
  let isExpanded = false;
  const INITIAL_LIMIT = 8;

  // 1. Sticky Header & Back-to-Top Scroll Effect
  const backToTopBtn = document.getElementById('backToTopBtn');
  const handleScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 400);
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 1b. Floating Concierge Stack Toggle
  const floatingStack = document.getElementById('floatingStack');
  const floatingToggleBtn = document.getElementById('floatingToggleBtn');
  if (floatingStack && floatingToggleBtn) {
    floatingToggleBtn.addEventListener('click', () => {
      const open = floatingStack.classList.toggle('is-open');
      floatingToggleBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // 2. Render Restaurant Cards (Mobile-first 4-grid -> Tablet 8-grid -> Desktop 12-grid)
  const renderRestaurants = () => {
    if (!restaurantGrid) return;

    const filtered = activeCity === 'all'
      ? restaurants
      : restaurants.filter((item) => item.regionKey === activeCity);

    const visibleItems = isExpanded ? filtered : filtered.slice(0, INITIAL_LIMIT);

    restaurantGrid.innerHTML = visibleItems
      .map(
        (item, index) => `
      <article class="ds-col-quarter" data-animate="fade-up" style="transition-delay: ${(index % 4) * 70}ms;">
        <div class="restaurant-card">
          <div class="restaurant-card__media">
            <img
              src="${item.image}"
              alt="${item.name}"
              class="restaurant-card__img"
              loading="lazy"
            />
            <span class="restaurant-card__location">${item.city}</span>
          </div>
          <div class="restaurant-card__body">
            <span class="restaurant-card__tag">${item.category}</span>
            <h3 class="restaurant-card__title">${item.name}</h3>
            <p class="restaurant-card__desc">${item.shortDesc}</p>
            <a
              href="restaurant-detail.html?id=${encodeURIComponent(item.id)}"
              class="btn-rose-gold w-100 restaurant-card__cta"
            >
              <span>Xem chi tiết</span>
              <span class="restaurant-card__cta-arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    observeAnimatedElements(restaurantGrid);

    if (showMoreBtn) {
      if (filtered.length <= INITIAL_LIMIT) {
        showMoreBtn.classList.add('d-none');
      } else {
        showMoreBtn.classList.remove('d-none');
        showMoreBtn.textContent = isExpanded
          ? 'Thu gọn danh sách'
          : 'Xem toàn bộ 26 nhà hàng cao cấp';
      }
    }
  };

  // 3. Filter Pills Interaction
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      activeCity = btn.dataset.city || 'all';
      isExpanded = false;
      renderRestaurants();
    });
  });

  // 4. Show More Toggle
  if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      renderRestaurants();
    });
  }

  // 5. Restaurant Detail Modal (Bootstrap 5 Modal)
  const detailModalEl = document.getElementById('restaurantDetailModal');
  const detailModal = detailModalEl ? new bootstrap.Modal(detailModalEl) : null;

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.js-restaurant-detail');
    if (!trigger || !detailModal) return;

    const item = restaurants.find((r) => r.id === trigger.dataset.id);
    if (!item) return;

    document.getElementById('modalRestaurantTitle').textContent = item.name;
    document.getElementById('modalRestaurantCity').textContent = `${item.city} • ${item.category}`;
    document.getElementById('modalRestaurantAddress').textContent = item.address;
    document.getElementById('modalRestaurantPrivilege').textContent = item.privilegeDetail;
    document.getElementById('modalRestaurantHours').textContent = item.hours;
    document.getElementById('modalRestaurantHotline').textContent = item.hotline;

    detailModal.show();
  });

  // 6. Close Mobile Offcanvas on Anchor Click
  const offcanvasEl = document.getElementById('mobileNavDrawer');
  if (offcanvasEl) {
    const offcanvasLinks = offcanvasEl.querySelectorAll('a[href^="#"]');
    offcanvasLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const instance = bootstrap.Offcanvas.getInstance(offcanvasEl);
        if (instance) instance.hide();
      });
    });
  }

  // 7. 24/7 Concierge Contact Form (Populate Restaurant Dropdown + Directory Table + Validation)
  const restaurantSelect = document.getElementById('contactRestaurant');
  const directoryTableBody = document.getElementById('directoryTableBody');
  const directoryModalEl = document.getElementById('restaurantListModal');

  if (restaurantSelect && restaurants.length) {
    restaurants.forEach((item) => {
      const option = document.createElement('option');
      option.value = item.name;
      option.textContent = `${item.name} (${item.city})`;
      restaurantSelect.appendChild(option);
    });
  }

  if (directoryTableBody && restaurants.length) {
    directoryTableBody.innerHTML = restaurants
      .map(
        (item, idx) => `
      <tr>
        <td class="text-center fw-semibold">${idx + 1}</td>
        <td>
          <div class="fw-bold">${item.name}</div>
          <div class="small text-secondary">${item.address}</div>
        </td>
        <td><span class="badge bg-primary-subtle text-primary">${item.city}</span></td>
        <td class="small">${item.hours}</td>
        <td class="text-end">
          <button type="button" class="btn btn-sm btn-outline-primary js-pick-restaurant" data-name="${item.name}" data-city="${item.city}">
            Chọn
          </button>
        </td>
      </tr>
    `
      )
      .join('');

    directoryTableBody.addEventListener('click', (event) => {
      const pickBtn = event.target.closest('.js-pick-restaurant');
      if (!pickBtn) return;
      if (restaurantSelect) restaurantSelect.value = pickBtn.dataset.name || '';
      const regionSelect = document.getElementById('contactRegion');
      if (regionSelect && pickBtn.dataset.city) regionSelect.value = pickBtn.dataset.city;
      if (directoryModalEl) {
        const inst = bootstrap.Modal.getInstance(directoryModalEl);
        if (inst) inst.hide();
      }
    });
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = contactForm.querySelector('#contactName').value.trim();
      const phone = contactForm.querySelector('#contactPhone').value.trim();
      const region = contactForm.querySelector('#contactRegion').value;
      const selectedRestaurant = restaurantSelect ? restaurantSelect.value : '';

      if (!fullName || !phone || !region) {
        formFeedback.className = 'alert alert-warning mt-3 mb-0 py-2 px-3 small';
        formFeedback.textContent = 'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Khu vực để được hỗ trợ nhanh nhất.';
        return;
      }

      const restaurantText = selectedRestaurant ? ` tại ${selectedRestaurant}` : '';
      formFeedback.className = 'alert alert-success mt-3 mb-0 py-2 px-3 small';
      formFeedback.textContent = `Cảm ơn ${fullName}! Yêu cầu tư vấn đặc quyền${restaurantText} (${region}) đã được ghi nhận. Tổng đài 24/7 sẽ liên hệ qua số ${phone}.`;
      contactForm.reset();
    });
  }

  // 8. Language Toggle (VN / EN visual state)
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      langButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // 8b. Light / Dark Theme Switch (with localStorage persistence)
  const themeToggleBtns = document.querySelectorAll('.js-theme-toggle');
  const applyTheme = (theme) => {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggleBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');
      const label = btn.querySelector('.theme-toggle-btn__label');
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
    });
  };

  const savedTheme = localStorage.getItem('vtb-jcb-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  }

  themeToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('vtb-jcb-theme', next);
      applyTheme(next);
    });
  });

  // 9. Scroll-Triggered Reveal Observer
  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      )
    : null;

  function observeAnimatedElements(scope = document) {
    const targets = scope.querySelectorAll('[data-animate]');
    targets.forEach((el) => {
      if (!revealObserver) {
        el.classList.add('is-visible');
        return;
      }
      revealObserver.observe(el);
    });
  }

  observeAnimatedElements();
  renderRestaurants();

  // 10. 3D Perspective Hover Card (Figma Prototype 226:211)
  const cardStage = document.getElementById('jcbCard3dStage');
  const cardTilt = document.getElementById('jcbCard3dTilt');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (cardStage && cardTilt && !prefersReducedMotion) {
    cardStage.addEventListener('pointermove', (event) => {
      const rect = cardStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const nx = (x - 0.5) * 2; // -1 to 1
      const ny = (y - 0.5) * 2; // -1 to 1

      const rotateX = (-ny * 14).toFixed(2);
      const rotateY = (nx * 16).toFixed(2);

      cardTilt.style.transition = 'transform 80ms ease-out, box-shadow 220ms ease';
      cardTilt.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    cardStage.addEventListener('pointerleave', () => {
      cardTilt.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease';
      cardTilt.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }
});
