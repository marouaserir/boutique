const defaultUsers = [
    {
        id: 1,
        nom: 'Admin',
        prenom: 'Administrateur',
        email: 'admin@gmail.com',
        password: 'Admin123',
    },
    {
        id: 2,
        nom: 'User',
        prenom: 'Utilisateur',
        email: 'user@gmail.com',
        password: 'User123',
    },
];

const form = document.querySelector('#login-form');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const emailError = document.querySelector('#email-error');
const passwordError = document.querySelector('#password-error');
const statusMessage = document.querySelector('#status-message');

function getHomePath() {
    return window.location.pathname.includes('/content/') ? '../index.html' : 'index.html';
}

function getUsers() {
    const stored = localStorage.getItem('users');
    try {
        const parsed = stored ? JSON.parse(stored) : null;
        if (Array.isArray(parsed)) {
            return parsed.length ? parsed : defaultUsers;
        }
    } catch {
        // ignore parsing errors
    }

    localStorage.setItem('users', JSON.stringify(defaultUsers));
    return defaultUsers;
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function showStatus(message, type) {
    if (statusMessage) {
        statusMessage.textContent = message;
        statusMessage.classList.toggle('status-success', type === 'success');
        statusMessage.classList.toggle('status-error', type === 'error');
    }
}

function resetFeedback() {
    if (emailError) emailError.textContent = '';
    if (passwordError) passwordError.textContent = '';
    showStatus('', '');
}

function findUser(email, password) {
    const users = getUsers();
    return users.find((user) => user.email === email && user.password === password) || null;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    resetFeedback();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value.trim();
    let valid = true;

    if (!email) {
        emailError.textContent = 'Veuillez saisir votre email.';
        valid = false;
    }

    if (!password) {
        passwordError.textContent = 'Veuillez saisir votre mot de passe.';
        valid = false;
    }

    if (!valid) {
        showStatus('Veuillez corriger les erreurs ci-dessus.', 'error');
        return;
    }

    const user = findUser(email, password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        showStatus('Connexion réussie.', 'success');
        form.reset();
        setTimeout(() => {
            window.location.href = getHomePath();
        }, 1000);
    } else {
        showStatus('Identifiants incorrects.', 'error');
    }
});
