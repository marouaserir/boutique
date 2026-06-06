const orderForm = document.querySelector('#order-form');
const orderMessage = document.querySelector('#order-message');
const orderItemsContainer = document.querySelector('#order-items');
const summaryTotal = document.querySelector('#summary-total');

let cart = [];
let products = [];

function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function clearCart() {
    localStorage.removeItem('cart');
    cart = [];
}

function formatPrice(price) {
    return (price / 100).toLocaleString('fr-FR', {
        style: 'currency',
        currency: 'EUR',
    });
}

function loadProducts() {
    products = [...productsData];
}

function renderOrderSummary() {
    cart = getCart();

    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<p class="field-message">Votre panier est vide. Ajoutez des produits avant de commander.</p>';
        summaryTotal.textContent = formatPrice(0);
        return;
    }

    const fragment = document.createDocumentFragment();
    const total = cart.reduce((sum, item) => {
        const product = products.find((productData) => productData.id === item.id);
        if (!product) return sum;
        const lineTotal = product.prix * item.quantity;

        const article = document.createElement('article');
        article.className = 'order-item';
        article.innerHTML = `
            <div>
                <h3>${product.nom}</h3>
                <p class="order-item-details">${item.quantity} x ${formatPrice(product.prix)} - ${product.categorie}</p>
            </div>
            <div><strong>${formatPrice(lineTotal)}</strong></div>
        `;

        fragment.appendChild(article);
        return sum + lineTotal;
    }, 0);

    orderItemsContainer.innerHTML = '';
    orderItemsContainer.appendChild(fragment);
    summaryTotal.textContent = formatPrice(total);
}

function validateField(input, regex, message) {
    const errorElement = document.querySelector(`#${input.id}-error`);
    const value = input.value.trim();
    let valid = true;

    if (!value) {
        errorElement.textContent = 'Ce champ est requis.';
        valid = false;
    } else if (regex && !regex.test(value)) {
        errorElement.textContent = message;
        valid = false;
    } else {
        errorElement.textContent = '';
    }

    return valid;
}

function validateForm() {
    const lastname = document.querySelector('#lastname');
    const firstname = document.querySelector('#firstname');
    const phone = document.querySelector('#phone');
    const address = document.querySelector('#address');

    const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
    const phoneRegex = /^0[1-9](?:[ .-]?\d{2}){4}$/;
    const addressRegex = /^.{5,100}$/;

    const validLastname = validateField(lastname, nameRegex, 'Nom invalide. 2 à 50 caractères autorisés.');
    const validFirstname = validateField(firstname, nameRegex, 'Prénom invalide. 2 à 50 caractères autorisés.');
    const validPhone = validateField(phone, phoneRegex, 'Téléphone invalide. Format français à 10 chiffres.');
    const validAddress = validateField(address, addressRegex, 'Adresse invalide. Minimum 5 caractères.');

    return validLastname && validFirstname && validPhone && validAddress;
}

function showOrderMessage(text, type) {
    orderMessage.textContent = text;
    orderMessage.className = `order-message ${type}`;
}

orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showOrderMessage('', '');

    cart = getCart();
    if (cart.length === 0) {
        showOrderMessage('Votre panier est vide. Impossible de passer commande.', 'error');
        return;
    }

    if (!validateForm()) {
        showOrderMessage('Veuillez corriger les informations du formulaire.', 'error');
        return;
    }

    loadProducts();
    renderOrderSummary();

    clearCart();
    renderOrderSummary();

    orderForm.reset();
    showOrderMessage('Commande enregistrée avec succès', 'success');
});

function initOrderPage() {
    loadProducts();
    renderOrderSummary();
}

initOrderPage();
