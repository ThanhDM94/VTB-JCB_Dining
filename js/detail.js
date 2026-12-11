/**
 * VietinBank - JCB Dining | Restaurant Detail Page Logic
 * Loads selected restaurant by ?id=, handles info tabs, other-restaurants carousel & booking scroll
 */

document.addEventListener('DOMContentLoaded', () => {
  const restaurants = window.JCB_DINING_DATA?.restaurants || [];
  if (!restaurants.length) return;

  const params = new URLSearchParams(window.location.search);
  const targetId = params.get('id');
  const currentRestaurant =
    restaurants.find((item) => item.id === targetId) || restaurants[0];

  // 1. Populate Restaurant Hero Details
  const titleEl = document.getElementById('detailRestaurantName');
  const categoryEl = document.getElementById('detailRestaurantCategory');
  const addressEl = document.getElementById('detailRestaurantAddress');
  const hoursEl = document.getElementById('detailRestaurantHours');
  const photoEl = document.getElementById('detailRestaurantPhoto');
  const bookNowBtn = document.getElementById('detailBookNowBtn');
  const contactRestaurantSelect = document.getElementById('contactRestaurant');

  if (titleEl) titleEl.textContent = currentRestaurant.name;
  if (categoryEl) categoryEl.textContent = currentRestaurant.category;
  if (addressEl) addressEl.textContent = currentRestaurant.address;
  if (hoursEl) hoursEl.textContent = currentRestaurant.hours;
  if (photoEl) photoEl.alt = currentRestaurant.name;

  document.title = `${currentRestaurant.name} | VietinBank – JCB Dining`;

  // Update dynamic SEO meta tags & Restaurant JSON-LD
  const metaDesc = document.querySelector('meta[name="description"]');
  const seoDesc = `${currentRestaurant.name} (${currentRestaurant.city}) – ${currentRestaurant.shortDesc} Đặc quyền ẩm thực VietinBank JCB Ultimate SaviY.`;
  if (metaDesc) metaDesc.setAttribute('content', seoDesc);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', document.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', seoDesc);

  const ldScript = document.getElementById('restaurantJsonLd');
  if (ldScript) {
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: currentRestaurant.name,
      description: currentRestaurant.privilegeDetail || currentRestaurant.shortDesc,
      servesCuisine: currentRestaurant.category,
      telephone: currentRestaurant.hotline || '028 7103 8848',
      address: {
        '@type': 'PostalAddress',
        streetAddress: currentRestaurant.address,
        addressLocality: currentRestaurant.city,
        addressCountry: 'VN',
      },
      image: `https://vtb-jcb-dining.vercel.app/${currentRestaurant.image}`,
      url: `https://vtb-jcb-dining.vercel.app/restaurant-detail?id=${encodeURIComponent(currentRestaurant.id)}`,
    });
  }

  if (bookNowBtn) {
    bookNowBtn.addEventListener('click', () => {
      if (contactRestaurantSelect) {
        contactRestaurantSelect.value = currentRestaurant.name;
      }
      const contactSection = document.getElementById('lien-he');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 2. "Thông tin thêm" Tab Switching
  const tabButtons = document.querySelectorAll('.detail-tab-btn');
  const tabPanels = document.querySelectorAll('.detail-tab-panel');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;
      tabButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      tabPanels.forEach((panel) => {
        panel.classList.toggle('d-none', panel.dataset.panel !== targetTab);
      });
    });
  });

  // 3. "Nhà hàng khác" Paginated Grid (4 cards per page on Desktop)
  const otherGrid = document.getElementById('otherRestaurantsGrid');
  const prevBtn = document.getElementById('otherPrevBtn');
  const nextBtn = document.getElementById('otherNextBtn');

  const otherList = restaurants.filter((r) => r.id !== currentRestaurant.id);
  const PAGE_SIZE = 8;
  let pageIndex = 0;

  const renderOtherRestaurants = () => {
    if (!otherGrid) return;
    const start = pageIndex * PAGE_SIZE;
    const slice = otherList.slice(start, start + PAGE_SIZE);

    otherGrid.innerHTML = slice
      .map(
        (item) => `
      <article class="ds-col-quarter">
        <div class="restaurant-card">
          <div class="restaurant-card__media">
            <img
              src="${item.image}"
              alt="${item.name}"
              class="restaurant-card__img"
              loading="lazy"
              decoding="async"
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
  };

  if (prevBtn && nextBtn) {
    const maxPage = Math.max(0, Math.ceil(otherList.length / PAGE_SIZE) - 1);
    prevBtn.addEventListener('click', () => {
      pageIndex = pageIndex > 0 ? pageIndex - 1 : maxPage;
      renderOtherRestaurants();
    });
    nextBtn.addEventListener('click', () => {
      pageIndex = pageIndex < maxPage ? pageIndex + 1 : 0;
      renderOtherRestaurants();
    });
  }

  renderOtherRestaurants();
});
