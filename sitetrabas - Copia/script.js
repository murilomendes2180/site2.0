// --- Funções Auxiliares (Mostrar Mensagem, Carrinho, Dark Mode, Zoom) ---

function showMessage(message) {
    const container = document.body;
    let messageBox = document.getElementById('custom-message-box');

    if (!messageBox) {
        messageBox = document.createElement('div');
        messageBox.id = 'custom-message-box';
        // Usamos classes do Bootstrap para estilo/posicionamento
        messageBox.className = 'position-fixed bottom-0 end-0 m-3 p-3 bg-success text-white rounded shadow opacity-0'; 
        container.appendChild(messageBox);
    }

    messageBox.textContent = message;
    messageBox.style.opacity = '1';

    setTimeout(() => {
        messageBox.style.opacity = '0';
    }, 2500);
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        if (cart.length > 0) {
            cartCount.textContent = cart.length;
            cartCount.classList.remove('d-none');
        } else {
            cartCount.classList.add('d-none');
        }
    }
}

function updateCartModal() {
    const cart = getCart();
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="list-group-item text-center text-muted">Seu carrinho está vazio.</li>';
    }

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `
            <div>
                <strong>${item.title}</strong> <br>
                <small>Tamanho: ${item.size || 'Único'}</small><br>
                <small>Preço: R$ ${item.price.toFixed(2)}</small>
            </div>
            <button class="btn btn-sm btn-danger remove-item">Remover</button>
        `;
        li.querySelector('.remove-item').addEventListener('click', () => {
            cart.splice(index, 1);
            saveCart(cart);
            updateCartCount();
            updateCartModal();
        });
        cartItems.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2);
}

function addToCart(product) {
    const cart = getCart();
    cart.push(product);
    saveCart(cart);
    updateCartCount();
    updateCartModal();
    showMessage(`✅ "${product.title}" (${product.size}) adicionado ao carrinho!`);
}


const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-lightbulb-fill" viewBox="0 0 16 16"><path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5"/></svg>`;
const lightbulbFillIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-lightbulb-fill" viewBox="0 0 16 16"><path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5"/></svg>`;

function updateModeIcon(isDarkMode) {
    const modeButton = document.getElementById('mode-toggle-btn');
    if (modeButton) {
        modeButton.innerHTML = isDarkMode ? lightbulbFillIcon : moonIcon;
        modeButton.setAttribute('aria-pressed', isDarkMode);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    updateModeIcon(isDarkMode);
    showMessage(`Modo ${isDarkMode ? 'Escuro Ativado' : 'Claro Ativado'}!`);
}

function loadDarkModePreference() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) document.body.classList.add('dark-mode');
    updateModeIcon(isDarkMode);
}

const FONT_STEP = 0.1;
const MAX_FONT_SCALE = 1.5;
const MIN_FONT_SCALE = 0.8;

function updateFontSize(scale) {
    document.documentElement.style.fontSize = `${scale}em`;
    localStorage.setItem('fontSizeScale', scale);
    showMessage(`Zoom: ${Math.round(scale * 100)}%`);
}

function getFontSizeScale() {
    return parseFloat(localStorage.getItem('fontSizeScale')) || 1.0;
}

function increaseFontSize() {
    let currentScale = getFontSizeScale();
    updateFontSize(Math.min(MAX_FONT_SCALE, currentScale + FONT_STEP));
}

function decreaseFontSize() {
    let currentScale = getFontSizeScale();
    updateFontSize(Math.max(MIN_FONT_SCALE, currentScale - FONT_STEP));
}

function loadFontSizePreference() {
    updateFontSize(getFontSizeScale());
}

// --- Listeners de Eventos Globais (Acessibilidade) ---

document.addEventListener('keydown', (e) => {
    // 1. Ativação de Zoom e Dark Mode (Alt + Tecla)
    if (e.altKey) {
        if (e.key.toLowerCase() === 'd') {
            e.preventDefault();
            toggleDarkMode();
        }
        else if (e.key === '+' || e.key === '=') { 
            e.preventDefault();
            increaseFontSize();
        }
        else if (e.key === '-') { 
            e.preventDefault();
            decreaseFontSize();
        }
    }
    
    // 2. Ativação de clique com Enter/Espaço para elementos focáveis (Cards de Produto e Ícone do Carrinho)
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[tabindex="0"], [role="button"]')) {
        e.preventDefault(); 
        
        const targetElement = e.target.closest('[tabindex="0"], [role="button"]');
        if (targetElement) {
            targetElement.click();
        }
    }
});


document.addEventListener('DOMContentLoaded', () => {
    loadDarkModePreference();
    loadFontSizePreference();
    updateCartCount();
    updateCartModal();

    const modeToggleButton = document.getElementById('mode-toggle-btn');
    if (modeToggleButton) modeToggleButton.addEventListener('click', toggleDarkMode);

    const productCards = document.querySelectorAll('.produto');
    if (productCards.length > 0) {
        productCards.forEach(card => {
            // Garante que os cards de produto sejam focáveis (para Tab)
            card.setAttribute('tabindex', '0');

            // Criação do Select de Tamanho (mantida)
            const select = document.createElement('select');
            select.className = 'form-select form-select-sm mt-2';
            select.setAttribute('aria-label', `Selecionar tamanho para ${card.getAttribute('data-title')}`); 

            ['P', 'M', 'G', 'GG'].forEach(size => {
                const option = document.createElement('option');
                option.value = size;
                option.textContent = size;
                select.appendChild(option);
            });
            card.querySelector('.card-body').insertBefore(select, card.querySelector('.add-cart'));
        });

        // Lógica de Adicionar ao Carrinho
        document.querySelectorAll('.add-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation(); 
                const card = e.target.closest('.card');
                const title = card.getAttribute('data-title') || card.querySelector('.card-title').textContent;
                const price = parseFloat(card.getAttribute('data-price') || card.querySelector('.price').textContent.replace('R$', '').replace(',', '.').trim());
                const img = card.querySelector('img').src;
                const size = card.querySelector('select').value;
                addToCart({ title, price, img, size });
            });
        });

        // Lógica de Redirecionamento (clique no card)
        productCards.forEach(card => {
            card.addEventListener('click', () => {
                const title = encodeURIComponent(card.getAttribute('data-title') || card.querySelector('.card-title').textContent);
                const price = encodeURIComponent(card.getAttribute('data-price') || parseFloat(card.querySelector('.price').textContent.replace('R$', '').replace(',', '.').trim()));
                const img = encodeURIComponent(card.querySelector('img').src);
                const description = encodeURIComponent(card.querySelector('.card-title').textContent);
                window.location.href = `index2.html?title=${title}&price=${price}&image=${img}&description=${description}`;
            });
        });
    }
    
    // Lógica da página de detalhes (se estiver em index2.html)
    const detailAddBtn = document.getElementById('detail-add-cart');
    if (detailAddBtn) {
        const params = new URLSearchParams(window.location.search);
        const title = params.get('title') ? decodeURIComponent(params.get('title')) : 'Produto Desconhecido';
        const price = params.get('price') ? parseFloat(params.get('price')) : 0;
        const image = params.get('image') ? decodeURIComponent(params.get('image')) : '';
        const description = params.get('description') ? decodeURIComponent(params.get('description')) : 'Descrição não disponível';

        document.getElementById('detail-title').textContent = title;
        document.getElementById('detail-price').textContent = `R$ ${price.toFixed(2)}`;
        document.getElementById('detail-description').textContent = description;

        const detailImage = document.getElementById('detail-image');
        if (detailImage) {
            detailImage.src = image;
            detailImage.alt = title;
        }

        detailAddBtn.addEventListener('click', () => {
            const sizeSelect = document.getElementById('size');
            const size = sizeSelect ? sizeSelect.value.split(' ')[0] : null;
            addToCart({ title, price, img: image, size });
        });
    }
});