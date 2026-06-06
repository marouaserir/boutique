const cartContainer = document.querySelector('#cart-items');
const summaryCount = document.querySelector('#summary-count');
const summarySubtotal = document.querySelector('#summary-subtotal');
const summaryTotal = document.querySelector('#summary-total');

let cart = [];
let products = [];

function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(nouvelleCart) {
    localStorage.setItem('cart', JSON.stringify(nouvelleCart));
    cart = nouvelleCart;
}

function loadProducts() {
    products = [...productsData];
}

function updateSummary() {
    const items = cart.map((entry) => {
        const product = products.find((item) => item.id === entry.id);
        return {
            quantity: entry.quantity,
            price: product ? product.prix : 0,
        };
    });

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    summaryCount.textContent = totalItems;
    summarySubtotal.textContent = (subtotal / 100).toLocaleString('fr-FR', {
        style: 'currency',
        currency: 'EUR',
    });
    summaryTotal.textContent = summarySubtotal.textContent;
}

function createCartItem(item) {
    const article = document.createElement('article');
    article.className = 'cart-item';
    article.dataset.productId = item.id;

    article.innerHTML = `
        <img class="cart-item-thumb" src="${item.image}" alt="${item.nom}">
        <div class="cart-item-content">
            <h3>${item.nom}</h3>
            <p class="product-description">Catégorie : ${item.categorie}</p>
            <p>Quantité : ${item.quantity}</p>
        </div>
        <div class="cart-actions">
            <div class="quantity-control" aria-label="Quantité du produit">
                <button type="button" data-action="decrease" aria-label="Réduire la quantité">-</button>
                <span>${item.quantity}</span>
                <button type="button" data-action="increase" aria-label="Augmenter la quantité">+</button>
            </div>
            <div class="cart-item-meta">
                <span class="product-price">${(item.prix / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</span>
                <button type="button" class="remove-button" data-action="remove">Supprimer</button>
            </div>
        </div>
    `;

    return article;
}

function renderCart() {
    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="cart-empty">Votre panier est vide. Ajoutez des produits depuis la page Produits.</div>';
        updateSummary();
        return;
    }

    const fragment = document.createDocumentFragment();

    cart.forEach((entry) => {
        const productData = products.find((product) => product.id === entry.id);
        if (!productData) return;
        fragment.appendChild(createCartItem({ ...productData, quantity: entry.quantity }));
    });

    cartContainer.innerHTML = '';
    cartContainer.appendChild(fragment);
    updateSummary();
}

function updateQuantity(productId, delta) {
    const updatedCart = cart.map((item) => {
        if (item.id !== productId) return item;
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
    });

    saveCart(updatedCart);
    renderCart();
}

function removeItem(productId) {
    const updatedCart = cart.filter((item) => item.id !== productId);
    saveCart(updatedCart);
    renderCart();
}

function initCart() {
    loadProducts();
    cart = getCart();
    renderCart();

    cartContainer.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;

        const itemCard = button.closest('.cart-item');
        if (!itemCard) return;

        const productId = Number(itemCard.dataset.productId);
        const action = button.dataset.action;

        if (action === 'increase') {
            updateQuantity(productId, 1);
        }

        if (action === 'decrease') {
            updateQuantity(productId, -1);
        }

        if (action === 'remove') {
            removeItem(productId);
        }
    });
}

initCart();
