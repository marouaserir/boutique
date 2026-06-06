const productsGrid = document.querySelector('#products-grid');
const searchInput = document.querySelector('#search-input');
const categorySelect = document.querySelector('#category-select');
const sortSelect = document.querySelector('#sort-select');
const cartCount = document.querySelector('#cart-count');

let products = [];
let filteredProducts = [];

function formatPrice(prix) {
    return (prix / 100).toLocaleString('fr-FR', {
        style: 'currency',
        currency: 'EUR',
    });
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = `Panier : ${totalItems} article${totalItems > 1 ? 's' : ''}`;
}

function showToast(message) {
    let toast = document.querySelector('.message-toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'message-toast';
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function createProductCard(produit) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
        <img class="product-image" src="${produit.image}" alt="Image de ${produit.nom}">
        <div class="product-card-content">
            <span class="product-category">${produit.categorie}</span>
            <h2>${produit.nom}</h2>
            <p class="product-description">${produit.description}</p>
            <div class="product-meta">
                <span class="product-price">${formatPrice(produit.prix)}</span>
                <button class="btn btn-secondary" data-product-id="${produit.id}">Ajouter au panier</button>
            </div>
        </div>
    `;
    return card;
}

function renderProducts(items) {
    productsGrid.innerHTML = '';

    if (items.length === 0) {
        productsGrid.innerHTML = '<p>Aucun produit ne correspond à votre recherche.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((product) => fragment.appendChild(createProductCard(product)));
    productsGrid.appendChild(fragment);
}

function populateCategories() {
    categorySelect.innerHTML = '<option value="all">Toutes les catégories</option>';
    const categories = [...new Set(products.map((product) => product.categorie))].sort();

    categories.forEach((categorie) => {
        const option = document.createElement('option');
        option.value = categorie;
        option.textContent = categorie.charAt(0).toUpperCase() + categorie.slice(1);
        categorySelect.appendChild(option);
    });
}

function applyFilters() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    const sortValue = sortSelect.value;

    filteredProducts = products.filter((product) => {
        const matchesSearch = product.nom.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' ? true : product.categorie === category;
        return matchesSearch && matchesCategory;
    });

    if (sortValue === 'asc') {
        filteredProducts.sort((a, b) => a.prix - b.prix);
    } else if (sortValue === 'desc') {
        filteredProducts.sort((a, b) => b.prix - a.prix);
    }

    renderProducts(filteredProducts);
}

function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Produit ajouté au panier');
}

function initProductsPage() {
    products = [...productsData];
    filteredProducts = [...products];
    populateCategories();
    applyFilters();
    updateCartCount();
}

productsGrid.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-product-id]');
    if (!button) return;

    const productId = Number(button.dataset.productId);
    addToCart(productId);
});

searchInput.addEventListener('input', applyFilters);
categorySelect.addEventListener('change', applyFilters);
sortSelect.addEventListener('change', applyFilters);

initProductsPage();
