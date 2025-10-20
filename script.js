// Products Database
const products = [
    { id: 1, name: 'iPhone 15 Pro', category: 'phones', price: 999, description: 'Latest flagship with A17 Pro chip', image: 'images/iphone-15.jpg' },
    { id: 2, name: 'Samsung Galaxy S24', category: 'phones', price: 899, description: 'Premium Android experience', image: 'images/samsung-galaxy.jpg' },
    { id: 3, name: 'MacBook Pro 16"', category: 'laptops', price: 2499, description: 'M3 Max chip, 32GB RAM', image: 'images/laptop.jpg' },
    { id: 4, name: 'Dell XPS 15', category: 'laptops', price: 1799, description: 'Intel i9, 4K OLED display', image: 'images/dell.jpg' },
    { id: 5, name: 'Sony WH-1000XM5', category: 'headphones', price: 399, description: 'Industry-leading noise cancellation', image: 'images/sony.jpg' },
    { id: 6, name: 'AirPods Pro 2', category: 'headphones', price: 249, description: 'Adaptive audio, USB-C', image: 'images/airpods.jpg' },
    { id: 7, name: 'iPad Pro 12.9"', category: 'phones', price: 1099, description: 'M2 chip, Liquid Retina XDR', image: 'images/ipad.jpg' },
    { id: 8, name: 'Wireless Charger', category: 'accessories', price: 49, description: '15W fast charging pad', image: 'images/anker.jpg' },
    { id: 9, name: 'USB-C Hub', category: 'accessories', price: 79, description: '7-in-1 multiport adapter', image: 'images/nintendo.jpg' },
    { id: 10, name: 'Phone Case Set', category: 'accessories', price: 29, description: 'Premium silicone cases', image: 'images/phonecase.jpg' },
    { id: 11, name: 'Gaming Laptop', category: 'laptops', price: 1599, description: 'RTX 4070, 165Hz display', image: 'images/playstation-5.jpg' },
    { id: 12, name: 'Bluetooth Speaker', category: 'headphones', price: 149, description: 'Waterproof, 20hr battery', image: 'images/speaker.webp' }
];

// Cart State
let cart = [];
let currentFilter = 'all';

// Display Products
function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-footer">
                    <div class="product-price">$${product.price}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id}, event)">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Products
function filterProducts(category) {
    currentFilter = category;
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Add to Cart
function addToCart(productId, event) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();

    // Visual feedback
    const btn = event.target;
    btn.textContent = 'Added!';
    btn.style.background = '#2ecc71';
    setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.style.background = '#667eea';
    }, 1000);
}

// Update Cart Display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" style="width:60px; height:60px; object-fit:cover; border-radius: 4px;">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
    }
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Toggle Cart Modal
function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your purchase!\n\nTotal: $${total.toFixed(2)}\n`);

    cart = [];
    updateCart();
    toggleCart();
}

// Close modal when clicking outside
document.getElementById('cartModal').addEventListener('click', function (e) {
    if (e.target === this) {
        toggleCart();
    }
});

// Initial render when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    updateCart();
});