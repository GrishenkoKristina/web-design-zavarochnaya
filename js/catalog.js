class CatalogPage {
  constructor() {
    this.grid = document.getElementById('catalogGrid');
    this.pagination = document.getElementById('pagination');
    this.filtersToggle = document.getElementById('filtersToggle');
    this.filtersContent = document.getElementById('filtersContent');
    this.applyBtn = document.getElementById('applyFilters');

    this.allProducts = [];
    this.filteredProducts = [];
    this.currentPage = 1;
    this.itemsPerPage = 9;

    this.init();
  }

  async init() {
    await this.loadProducts();
    this.applyFilters();
    this.bindEvents();
  }

  async loadProducts() {
    try {
      const response = await fetch('./data/catalog.json');
      if (!response.ok) throw new Error('Failed to load');
      const data = await response.json();
      this.allProducts = data.products;
    } catch (error) {
      console.error('Error loading products:', error);

      this.allProducts = [
        { id: 1, name: "Cappuccino", image: "images/cap_card.png", price: "1000 руб/кг", sort: "arabica", country: "brazil", caffeine: "medium", roast: "dark", altitude: "medium" },
        { id: 2, name: "Espresso", image: "images/ess_card.png", price: "1200 руб/кг", sort: "blend", country: "colombia", caffeine: "high", roast: "medium", altitude: "high" },
        { id: 3, name: "Dior Roasting", image: "images/dior_card.png", price: "900 руб/кг", sort: "arabica", country: "ethiopia", caffeine: "low", roast: "light", altitude: "very-high" },
        { id: 4, name: "Coffee Bros", image: "images/bros_pic.png", price: "1050 руб/кг", sort: "robusta", country: "india", caffeine: "high", roast: "dark", altitude: "low" },
        { id: 5, name: "Solberg & Hansen", image: "images/sol_pic.png", price: "1300 руб/кг", sort: "arabica", country: "guatemala", caffeine: "medium", roast: "medium-dark", altitude: "high" },
        { id: 6, name: "Gainful", image: "images/gain_pic.png", price: "1650 руб/кг", sort: "blend", country: "brazil", caffeine: "medium", roast: "dark", altitude: "medium" },
        { id: 7, name: "Toscana", image: "images/mog_pic.png", price: "1100 руб/кг", sort: "arabica", country: "ethiopia", caffeine: "low", roast: "light", altitude: "very-high" },
        { id: 8, name: "Mezmiz", image: "images/mez_pic.png", price: "1200 руб/кг", sort: "robusta", country: "india", caffeine: "high", roast: "medium", altitude: "low" },
        { id: 9, name: "Cocochine", image: "images/coco_pic.png", price: "1050 руб/кг", sort: "blend", country: "colombia", caffeine: "medium", roast: "medium-dark", altitude: "high" }
      ];
    }

    this.filteredProducts = [...this.allProducts];
  }

  getPaginatedProducts() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredProducts.slice(start, end);
  }

  getTotalPages() {
    return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
  }

  renderProducts() {
    const products = this.getPaginatedProducts();

    if (products.length === 0) {
      this.grid.innerHTML = '<p class="no-products">Товары не найдены</p>';
      return;
    }

    this.grid.innerHTML = products.map((product, index) => `
      <article class="product-card-catalog"
               onclick="catalog.handleProductClick(${index})">

        <div class="product-image-catalog">
          <img src="${product.image}" alt="${product.name}" loading="lazy"
               onerror="this.style.display='none'">
        </div>

        <div class="product-info-catalog">
          <span class="product-price-catalog">Цена: ${product.price}</span>

          <button class="btn-buy"
                  onclick="event.stopPropagation(); catalog.addToCart(${product.id})">
            Купить
          </button>
        </div>

      </article>
    `).join('');

    this.renderPagination();
  }

  renderPagination() {
    const totalPages = this.getTotalPages();

    if (totalPages <= 1) {
      this.pagination.innerHTML = '';
      return;
    }

    let html = '';

    html += `
      <button class="pagination-btn prev"
        ${this.currentPage === 1 ? 'disabled' : ''}
        onclick="catalog.goToPage(${this.currentPage - 1})">
        ‹
      </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
      html += `
        <button class="pagination-btn ${i === this.currentPage ? 'active' : ''}"
          onclick="catalog.goToPage(${i})">
          ${i}
        </button>
      `;
    }

    html += `
      <button class="pagination-btn next"
        ${this.currentPage === totalPages ? 'disabled' : ''}
        onclick="catalog.goToPage(${this.currentPage + 1})">
        ›
      </button>
    `;

    this.pagination.innerHTML = html;
  }

  goToPage(page) {
    const totalPages = this.getTotalPages();
    if (page < 1 || page > totalPages) return;

    this.currentPage = page;
    this.renderProducts();

    document.querySelector('.catalog-title')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  applyFilters() {
    const sort = document.getElementById('filterSort').value;
    const country = document.getElementById('filterCountry').value;
    const caffeine = document.getElementById('filterCaffeine').value;
    const roast = document.getElementById('filterRoast').value;
    const altitude = document.getElementById('filterAltitude').value;

    this.filteredProducts = this.allProducts.filter(product => {
      return (!sort || product.sort === sort) &&
             (!country || product.country === country) &&
             (!caffeine || product.caffeine === caffeine) &&
             (!roast || product.roast === roast) &&
             (!altitude || product.altitude === altitude);
    });

    this.currentPage = 1;
    this.renderProducts();
  }

  handleProductClick(index) {
    const globalIndex =
      (this.currentPage - 1) * this.itemsPerPage + index + 1;

    const targetId = globalIndex % 2 === 0 ? 1 : 2;

    window.location.href = `product.html?id=${targetId}`;
  }

  addToCart(productId) {
    const product = this.allProducts.find(p => p.id === productId);
    console.log('Added to cart:', product);
    alert(`${product.name} добавлен в корзину!`);
  }

  bindEvents() {
    if (this.filtersToggle && this.filtersContent) {
      this.filtersToggle.addEventListener('click', () => {
        this.filtersContent.classList.toggle('open');

        const isOpen = this.filtersContent.classList.contains('open');
        this.filtersToggle.style.transform = isOpen
          ? 'rotate(180deg)'
          : 'rotate(0)';
      });
    }

    if (this.applyBtn) {
      this.applyBtn.addEventListener('click', () => this.applyFilters());
    }
  }
}

let catalog;

document.addEventListener('DOMContentLoaded', () => {
  catalog = new CatalogPage();
});