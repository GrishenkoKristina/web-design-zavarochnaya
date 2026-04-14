

class ProductPage {
    constructor() {
        this.productId = new URLSearchParams(window.location.search).get('id') || '1';
        this.product = null;
        
        this.init();
    }
    
    async init() {
        await this.loadProduct();
        this.renderProduct();
        await this.loadSimilar();
        this.bindEvents();
    }
    
    async loadProduct() {
        try {
            const response = await fetch('./data/product.json');
            const data = await response.json();
            this.product = data.products.find(p => p.id == this.productId) || data.products[0];
        } catch (error) {
            console.error('Error:', error);
            this.product = {
                id: 1,
                name: "Бразильский эспрессо",
                image: "images/hero_pic.png",
                price: "Цена: 1000 руб/кг",
                density: "4/5",
                acidity: "4/5",
                description: "Базовый сорт для эспрессо натуральной обработки из региона Серрадо.",
                specs: {
                    qGrade: "82",
                    processing: "Натуральный",
                    caffeine: "1,23%",
                    roast: "Эспрессо",
                    roaster: "LORING S70 PEREGRINE",
                    region: "Серрадо",
                    altitude: "850-1100 м"
                }
            };
        }
    }
    
    renderProduct() {
        if (!this.product) return;
        
        document.getElementById('productImage').src = this.product.image;
        document.getElementById('productImage').alt = this.product.name;
        document.getElementById('productName').textContent = this.product.name;
        document.getElementById('productPrice').textContent = this.product.price;
        document.getElementById('productDescription').textContent = this.product.description;
        document.getElementById('density').textContent = this.product.density;
        document.getElementById('acidity').textContent = this.product.acidity;
        
        const specs = this.product.specs;
        const specsData = [
            { label: 'Оценка Q-грейдера:', value: specs.qGrade },
            { label: 'Степень обжарки:', value: specs.roast },
            { label: 'Регион:', value: specs.region },
            { label: 'Способ обработки:', value: specs.processing },
            { label: 'Ростер для обжарки:', value: specs.roaster },
            { label: 'Высота произрастания:', value: specs.altitude },
            { label: 'Содержание кофеина:', value: specs.caffeine }
        ];
        
        document.getElementById('specsGrid').innerHTML = specsData.map(spec => `
            <div class="col-md-4 col-sm-6">
                <div class="spec-item">
                    <span class="spec-label">${spec.label}</span>
                    <span class="spec-value">${spec.value}</span>
                </div>
            </div>
        `).join('');
    }
    
    async loadSimilar() {
        try {
            const response = await fetch('./data/products.json');
            const data = await response.json();
            const similar = data.products.filter(p => p.id != this.productId);
            
            const grid = document.getElementById('similarGrid');
            grid.innerHTML = similar.map(p => `
                <div class="product-card">
                    <div class="product-image-placeholder dark">
                        <img src="${p.image}" alt="${p.name}">
                    </div>
                    <div class="product-info">
                        <span class="product-price">${p.price}</span>
                        <button class="btn-buy" onclick="productPage.addToCart(${p.id})">Купить</button>
                    </div>
                </div>
            `).join('');
            
        } catch (error) {
            console.error('Error loading similar:', error);
        }
    }
    
    bindEvents() {
        document.getElementById('addToCartBtn').addEventListener('click', () => {
            alert(`${this.product.name} добавлен в корзину!`);
        });
        
        const wishlistBtn = document.getElementById('wishlistBtn');
        wishlistBtn.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    }
    
    addToCart(id) {
        alert(`Товар ${id} добавлен в корзину!`);
    }
}

let productPage;
document.addEventListener('DOMContentLoaded', () => {
    productPage = new ProductPage();
});