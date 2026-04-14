class ProductSlider {
    constructor() {
        this.grid = document.getElementById('productsGrid');
        this.dotsContainer = document.getElementById('sliderDots');
        this.prevBtn = document.querySelector('.slider-btn-prev');
        this.nextBtn = document.querySelector('.slider-btn-next');
        
        this.products = [];
        this.settings = {};
        this.currentIndex = 0;
        this.slidesPerView = 3;
        this.totalSlides = 0;
        
        this.init();
    }
    
    async init() {
        await this.loadData();
        this.setupSlidesPerView();
        this.renderCards();
        this.renderDots();
        this.bindEvents();
        this.updateSlider();
    }
    
    async loadData() {
        try {
            const response = await fetch('data/products.json');
            const data = await response.json();
            this.products = data.products;
            this.settings = data.settings;
        } catch (error) {
            console.error('Ошибка загрузки данных:', error);
            this.products = [
                {
                    id: 1,
                    name: "Cappuccino",
                    image: "images/cap_card.png",
                    price: "1000 руб/кг",
                    theme: "dark"
                },
                {
                    id: 2,
                    name: "Espresso",
                    image: "images/ess_card.png",
                    price: "1000 руб/кг",
                    theme: "light"
                },
                {
                    id: 3,
                    name: "Dior Roasting",
                    image: "images/dior_card.png",
                    price: "1000 руб/кг",
                    theme: "pattern"
                }
            ];
        }
    }
    
    setupSlidesPerView() {
        const width = window.innerWidth;
        if (width <= 768) {
            this.slidesPerView = this.settings.slidesPerViewMobile || 1;
        } else if (width <= 1024) {
            this.slidesPerView = this.settings.slidesPerViewTablet || 2;
        } else {
            this.slidesPerView = this.settings.slidesPerView || 3;
        }
        
        this.totalSlides = Math.ceil(this.products.length / this.slidesPerView);
    }
    
    renderCards() {
        this.grid.innerHTML = this.products.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image-placeholder ${product.theme}">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <span class="product-price">Цена: ${product.price}</span>
                    <button class="btn-buy" onclick="slider.addToCart(${product.id})">Купить</button>
                </div>
            </div>
        `).join('');
    }
    
    renderDots() {
        this.dotsContainer.innerHTML = Array.from({ length: this.totalSlides }, (_, i) => `
            <span class="dot ${i === 0 ? 'active' : ''}" data-index="${i}"></span>
        `).join('');
        
        this.dotsContainer.querySelectorAll('.dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                this.currentIndex = parseInt(e.target.dataset.index);
                this.updateSlider();
            });
        });
    }
    
    updateSlider() {
        const cardWidth = this.grid.querySelector('.product-card').offsetWidth;
        const gap = 30; 
        const offset = this.currentIndex * (cardWidth + gap) * this.slidesPerView;
        
        this.grid.scrollTo({
            left: offset,
            behavior: 'smooth'
        });
        
        this.dotsContainer.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
        
        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex >= this.totalSlides - 1;
    }
    
    next() {
        if (this.currentIndex < this.totalSlides - 1) {
            this.currentIndex++;
            this.updateSlider();
        }
    }
    
    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateSlider();
        }
    }
    
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        console.log('Добавлено в корзину:', product);
        alert(`${product.name} добавлен в корзину!`);
    }
    
    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        
        window.addEventListener('resize', () => {
            const oldSlidesPerView = this.slidesPerView;
            this.setupSlidesPerView();
            if (oldSlidesPerView !== this.slidesPerView) {
                this.currentIndex = 0;
                this.renderDots();
                this.updateSlider();
            }
        });
        
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.grid.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        this.grid.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
    }
    
    handleSwipe(startX, endX) {
        const diff = startX - endX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                this.next();
            } else {
                this.prev();
            }
        }
    }
}

let slider;
document.addEventListener('DOMContentLoaded', () => {
    slider = new ProductSlider();
});