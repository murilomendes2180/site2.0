function showMessage(message, type = 'success') {
    let messageBox = document.getElementById('login-message-box');
    if (!messageBox) {
        messageBox = document.createElement('div');
        messageBox.id = 'login-message-box';
        messageBox.className = 'position-fixed top-0 end-0 m-3 p-3 rounded shadow';
        messageBox.style.zIndex = '1050';
        document.body.appendChild(messageBox);
    }

    messageBox.textContent = message;
    messageBox.style.backgroundColor = type === 'success' ? '#28a745' : '#dc3545';
    messageBox.style.color = '#fff';
    messageBox.style.opacity = '1';
    messageBox.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        messageBox.style.opacity = '0';
    }, 2500);
}

// Dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Contraste alto
function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
}

// Zoom
const FONT_STEP = 0.1;
const MAX_FONT_SCALE = 1.5;
const MIN_FONT_SCALE = 0.8;

function updateFontSize(scale) {
    document.documentElement.style.fontSize = `${scale}em`;
    localStorage.setItem('fontSizeScale', scale);
}

function getFontSizeScale() {
    return parseFloat(localStorage.getItem('fontSizeScale')) || 1.0;
}

function increaseFontSize() {
    updateFontSize(Math.min(MAX_FONT_SCALE, getFontSizeScale() + FONT_STEP));
}

function decreaseFontSize() {
    updateFontSize(Math.max(MIN_FONT_SCALE, getFontSizeScale() - FONT_STEP));
}

function resetFontSize() {
    updateFontSize(1);
}

// Acessibilidade por teclado
document.addEventListener('keydown', (e) => {
    if (e.altKey) {
        if (e.key.toLowerCase() === 'd') toggleDarkMode();
        if (e.key.toLowerCase() === 'c') toggleHighContrast();
        if (e.key === '+' || e.key === '=') increaseFontSize();
        if (e.key === '-') decreaseFontSize();
        if (e.key.toLowerCase() === '0') resetFontSize();
    }

    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('form')) {
        e.preventDefault();
        e.target.closest('form').dispatchEvent(new Event('submit'));
    }
});

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('darkMode') === 'true') document.body.classList.add('dark-mode');
    if (localStorage.getItem('highContrast') === 'true') document.body.classList.add('high-contrast');
    updateFontSize(getFontSizeScale());

    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        showMessage("Redirecionando...", 'success');
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    });

    document.getElementById('contrastBtn').addEventListener('click', toggleHighContrast);
    document.getElementById('zoomIn').addEventListener('click', increaseFontSize);
    document.getElementById('zoomOut').addEventListener('click', decreaseFontSize);
    document.getElementById('zoomReset').addEventListener('click', resetFontSize);
});
