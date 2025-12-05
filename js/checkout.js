// ============================================================
// CHECKOUT - Order processing and payment
// ============================================================

const TAX_RATE = 0.08;
const SHIPPING_COSTS = {
    standard: 0,
    express: 15,
    overnight: 35
};

document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    updateCartUI();
    setupCheckoutListeners();
    populateOrderSummary();
    calculateTotal();

    // Check if cart is empty
    if (window.bookStore.cart.length === 0) {
        document.body.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; text-align: center;">
                <div>
                    <i class="fas fa-shopping-cart" style="font-size: 48px; color: var(--text-light); margin-bottom: 20px;"></i>
                    <h2>Your cart is empty</h2>
                    <p style="color: var(--text-light); margin: 16px 0;">Add some books before checking out</p>
                    <a href="books-list.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            </div>
        `;
    }
});

function setupCheckoutListeners() {
    document.getElementById('hamburger')?.addEventListener('click', toggleMenu);
    document.getElementById('searchBtn')?.addEventListener('click', performSearch);
    document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    document.getElementById('cartIcon')?.addEventListener('click', () => {
        window.location.href = 'books-list.html';
    });

    // Shipping method changes
    document.querySelectorAll('input[name="shipping"]').forEach(radio => {
        radio.addEventListener('change', calculateTotal);
    });

    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    cardNumber?.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    });

    // Expiry formatting
    const expiry = document.getElementById('expiry');
    expiry?.addEventListener('input', (e) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            e.target.value = value.slice(0, 2) + '/' + value.slice(2, 4);
        } else {
            e.target.value = value;
        }
    });

    // CVV only numbers
    const cvv = document.getElementById('cvv');
    cvv?.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
    });
}

function populateOrderSummary() {
    if (window.bookStore.cart.length === 0) return;

    // Order Review
    const orderReview = document.getElementById('orderReview');
    orderReview.innerHTML = window.bookStore.cart.map(item => `
        <div style="display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--border-color);">
            <div style="flex: 1;">
                <h4 style="margin-bottom: 4px; font-weight: 600;">${item.title}</h4>
                <p style="font-size: 12px; color: var(--text-light);">${item.author}</p>
                <p style="font-size: 12px; color: var(--text-light);">Qty: ${item.quantity}</p>
            </div>
            <div style="text-align: right; font-weight: 600;">
                $₹${(item.price * item.quantity).toLocaleString('en-IN', {maximumFractionDigits: 0})}
            </div>
        </div>
    `).join('');

    // Summary
    const summaryItems = document.getElementById('summaryItems');
    summaryItems.innerHTML = window.bookStore.cart.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px;">
            <span>${item.title} (x${item.quantity})</span>
            <span>₹${(item.price * item.quantity).toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
        </div>
    `).join('');
}

function calculateTotal() {
    const subtotal = window.bookStore.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const shippingMethod = document.querySelector('input[name="shipping"]:checked')?.value || 'standard';
    const shippingCost = SHIPPING_COSTS[shippingMethod] || 0;
    
    const tax = subtotal * TAX_RATE;
    const total = subtotal + shippingCost + tax;

    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    document.getElementById('shippingCost').textContent = shippingCost === 0 ? 'FREE' : `₹${shippingCost.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    document.getElementById('tax').textContent = `₹${tax.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    document.getElementById('orderTotal').textContent = `₹${total.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
}

function validateShipping(event) {
    const errors = [];
    
    if (!document.getElementById('firstName').value.trim()) errors.push('First name is required');
    if (!document.getElementById('lastName').value.trim()) errors.push('Last name is required');
    if (!document.getElementById('email').value.trim()) errors.push('Email is required');
    if (!document.getElementById('phone').value.trim()) errors.push('Phone is required');
    if (!document.getElementById('address').value.trim()) errors.push('Address is required');
    if (!document.getElementById('city').value.trim()) errors.push('City is required');
    if (!document.getElementById('state').value.trim()) errors.push('State is required');
    if (!document.getElementById('zip').value.trim()) errors.push('ZIP code is required');

    if (errors.length > 0) {
        alert('Shipping Errors:\n' + errors.join('\n'));
        return false;
    }
    return true;
}

function validatePayment(event) {
    const errors = [];
    
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    if (!cardNumber || cardNumber.length !== 16) {
        errors.push('Card number must be 16 digits');
    }

    const expiry = document.getElementById('expiry').value;
    if (!expiry || !expiry.match(/^\d{2}\/\d{2}$/)) {
        errors.push('Expiry date format should be MM/YY');
    }

    const cvv = document.getElementById('cvv').value;
    if (!cvv || cvv.length !== 3) {
        errors.push('CVV must be 3 digits');
    }

    if (!document.getElementById('cardName').value.trim()) {
        errors.push('Cardholder name is required');
    }

    if (errors.length > 0) {
        alert('Payment Errors:\n' + errors.join('\n'));
        return false;
    }
    return true;
}

function applyDiscount() {
    const code = document.getElementById('discountCode').value.trim().toUpperCase();
    
    // Sample discount codes
    const discounts = {
        'BOOK20': 0.20,
        'SAVE10': 0.10,
        'WELCOME15': 0.15
    };

    if (!code) {
        alert('Please enter a discount code');
        return;
    }

    const discount = discounts[code];
    if (!discount) {
        alert('Invalid discount code');
        return;
    }

    showNotification(`Discount code "${code}" applied! You save ${(discount * 100).toFixed(0)}%`);
    document.getElementById('discountCode').disabled = true;
    
    // In a real app, you would apply the discount to the calculation
}

function placeOrder() {
    // Validate all forms
    if (!validateShipping()) return;
    if (!validatePayment()) return;

    // Simulate order processing
    const submitBtn = event.target;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    // Simulate API call
    setTimeout(() => {
        // Create order object
        const order = {
            id: 'ORD-' + Date.now(),
            date: new Date().toISOString(),
            items: window.bookStore.cart,
            shipping: {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                zip: document.getElementById('zip').value,
                country: document.getElementById('country').value,
                method: document.querySelector('input[name="shipping"]:checked').value
            },
            total: document.getElementById('orderTotal').textContent
        };

        // Save order
        const orders = JSON.parse(localStorage.getItem('bookverse_orders')) || [];
        orders.push(order);
        localStorage.setItem('bookverse_orders', JSON.stringify(orders));

        // Clear cart
        window.bookStore.cart = [];
        window.bookStore.saveCart = () => localStorage.setItem('bookverse_cart', JSON.stringify(window.bookStore.cart));
        window.bookStore.saveCart();

        // Show success
        showNotification('Order placed successfully!');

        // Redirect to confirmation
        setTimeout(() => {
            window.location.href = 'order-confirmation.html?orderId=' + order.id;
        }, 1500);
    }, 2000);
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
    alert(`Searching for "${query}"`);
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

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = window.bookStore.cart.reduce((total, item) => total + item.quantity, 0);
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
