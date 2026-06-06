const form = document.querySelector('#register-form');
const statusMessage = document.querySelector('#register-status');

const patterns = {
    lastname: /^[A-Za-zÀ-ÿ'-]{2,20}$/,
    firstname: /^[A-Za-zÀ-ÿ'-]{2,20}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/,
};

const messages = {
    lastname: 'Le nom doit contenir 2 à 20 lettres.',
    firstname: 'Le prénom doit contenir 2 à 20 lettres.',
    email: 'Entrez une adresse email valide.',
    password: 'Le mot de passe doit inclure 1 majuscule, 1 minuscule, 1 chiffre et au moins 8 caractères.',
    confirm: 'Les mots de passe doivent correspondre.',
};

function getUsers() {
    const stored = localStorage.getItem('users');
    try {
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function showStatus(message, type) {
    if (!statusMessage) {
        alert(message);
        return;
    }

    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
}

function resetFeedback() {
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach((field) => {
        field.textContent = '';
    });
    showStatus('', '');
}

function emailExists(email) {
    const users = getUsers();
    return users.some((user) => user.email === email.toLowerCase());
}

function validateField(input) {
    const fieldName = input.name;
    const value = input.value.trim();
    const errorElement = document.querySelector(`#${input.id}-error`);
    let isValid = false;

    if (fieldName === 'confirm-password') {
        const passwordValue = document.querySelector('#password').value.trim();
        isValid = value !== '' && value === passwordValue;
        errorElement.textContent = isValid ? '' : messages.confirm;
    } else {
        const regex = patterns[fieldName];
        isValid = regex ? regex.test(value) : false;
        errorElement.textContent = isValid ? '' : messages[fieldName];
    }

    input.classList.toggle('valid', isValid);
    input.classList.toggle('invalid', !isValid);
    return isValid;
}

function validateForm() {
    const inputs = form.querySelectorAll('input');
    let formIsValid = true;

    inputs.forEach((input) => {
        const valid = validateField(input);
        if (!valid) {
            formIsValid = false;
        }
    });

    return formIsValid;
}

form.addEventListener('input', (event) => {
    const input = event.target;
    if (input.tagName.toLowerCase() !== 'input') return;
    validateField(input);
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    resetFeedback();

    if (!validateForm()) {
        showStatus('Veuillez corriger les erreurs du formulaire.', 'error');
        return;
    }

    const lastname = document.querySelector('#lastname').value.trim();
    const firstname = document.querySelector('#firstname').value.trim();
    const email = document.querySelector('#email').value.trim().toLowerCase();
    const password = document.querySelector('#password').value.trim();

    if (emailExists(email)) {
        const emailError = document.querySelector('#email-error');
        emailError.textContent = 'Un compte existe déjà avec cet email.';
        showStatus('Cet email est déjà utilisé.', 'error');
        return;
    }

    const users = getUsers();
    const newUser = {
        id: Date.now(),
        nom: lastname,
        prenom: firstname,
        email,
        password,
    };

    users.push(newUser);
    saveUsers(users);

    localStorage.setItem('currentUser', JSON.stringify(newUser));

    showStatus('Inscription réussie ! Redirection vers l\'accueil...', 'success');
    form.reset();
    form.querySelectorAll('input').forEach((input) => input.classList.remove('valid', 'invalid'));

    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1500);
});
