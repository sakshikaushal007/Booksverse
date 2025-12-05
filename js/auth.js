// ============================================================
// AUTHENTICATION - Login, Signup, and User Management
// ============================================================

let users = JSON.parse(localStorage.getItem('bookverse_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('bookverse_currentUser')) || null;

document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    updateCartUI();
    setupAuthListeners();
});

function setupAuthListeners() {
    document.getElementById('hamburger')?.addEventListener('click', toggleMenu);
    document.getElementById('searchBtn')?.addEventListener('click', performSearch);
    document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    document.getElementById('cartIcon')?.addEventListener('click', toggleCartModal);
    document.getElementById('closeCart')?.addEventListener('click', closeCartModal);
    document.getElementById('continueShopping')?.addEventListener('click', closeCartModal);
    document.getElementById('checkoutBtn')?.addEventListener('click', goToCheckout);
}

function toggleForms() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
    signupForm.style.display = signupForm.style.display === 'none' ? 'block' : 'none';
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Validate
    const errors = [];
    if (!email || !window.bookStore.validateEmail(email)) {
        errors.push('Please enter a valid email');
    }
    if (!password || password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }

    if (errors.length > 0) {
        alert(errors.join('\n'));
        return;
    }

    // Check user
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert('Invalid email or password');
        return;
    }

    // Login successful
    currentUser = user;
    localStorage.setItem('bookverse_currentUser', JSON.stringify(currentUser));
    showNotification(`Welcome back, ${user.name}!`);

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;

    // Validate
    const errors = [];
    if (!name || name.length < 2) {
        errors.push('Name must be at least 2 characters');
    }
    if (!email || !window.bookStore.validateEmail(email)) {
        errors.push('Please enter a valid email');
    }
    if (!password || password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    if (password !== confirm) {
        errors.push('Passwords do not match');
    }
    if (users.find(u => u.email === email)) {
        errors.push('Email already registered');
    }

    if (errors.length > 0) {
        alert(errors.join('\n'));
        return;
    }

    // Create user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('bookverse_users', JSON.stringify(users));

    // Auto login
    currentUser = newUser;
    localStorage.setItem('bookverse_currentUser', JSON.stringify(currentUser));

    showNotification(`Welcome, ${name}!`);

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('bookverse_currentUser');
    window.location.href = 'index.html';
}

// Helper functions
function toggleMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger?.classList.toggle('active');
    navLinks?.classList.toggle('active');
}

function performSearch() {
    const query = document.getElementById('searchInput')?.value.toLowerCase().trim();
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    const results = window.bookStore.booksDatabase.filter(book =>
        book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)
    );
    alert(`Found ${results.length} books matching "${query}"`);
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('bookverse_theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('bookverse_theme', newTheme);
}

function loadTheme() {
    const theme = localStorage.getItem('bookverse_theme') || 'light';
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

function toggleCartModal() {
    document.getElementById('cartModal')?.classList.toggle('active');
}

function closeCartModal() {
    document.getElementById('cartModal')?.classList.remove('active');
}

function goToCheckout() {
    if (window.bookStore.cart.length === 0) {
        alert('Your cart is empty. Please add items before checkout.');
        return;
    }
    window.location.href = 'checkout.html';
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = window.bookStore.cart.reduce((total, item) => total + item.quantity, 0);
    }
    const cartItems = document.getElementById('cartItems');
    if (cartItems) {
        if (window.bookStore.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = window.bookStore.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.title}</h4>
                        <p class="cart-item-author">${item.author}</p>
                        <p class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN', {maximumFractionDigits: 0})}</p>
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="window.bookStore.updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="window.bookStore.updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="window.bookStore.removeFromCart(${item.id})" title="Remove">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
        }
    }
    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) {
        const total = window.bookStore.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `₹${total.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 16px 24px;
        border-radius: 6px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideUp 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}
