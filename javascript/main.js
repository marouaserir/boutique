const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const guestItems = document.querySelectorAll('.nav-guest');
const authItems = document.querySelectorAll('.nav-auth');
const navUserName = document.querySelector('#nav-user-name');
const logoutButton = document.querySelector('#logout-button');

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem('currentUser')) || null;
    } catch {
        return null;
    }
}

function getHomePath() {
    return window.location.pathname.includes('/content/') ? '../index.html' : 'index.html';
}

function checkAuthState() {
    const currentUser = getCurrentUser();

    if (currentUser) {
        guestItems.forEach((item) => item.hidden = true);
        authItems.forEach((item) => item.hidden = false);

        if (navUserName) {
            navUserName.textContent = currentUser.prenom || currentUser.nom || currentUser.email || 'client';
        }
    } else {
        guestItems.forEach((item) => item.hidden = false);
        authItems.forEach((item) => item.hidden = true);
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    checkAuthState();
    window.location.href = getHomePath();
}

if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        mainNav.classList.toggle('open');
    });
}

if (logoutButton) {
    logoutButton.addEventListener('click', logout);
}

checkAuthState();
