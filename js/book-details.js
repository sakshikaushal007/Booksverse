// ============================================================
// BOOK DETAILS PAGE - Book information and Reviews
// ============================================================

let currentBook = null;
let reviews = JSON.parse(localStorage.getItem('bookverse_reviews')) || {};

document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    updateCartUI();
    updateWishlistUI();
    setupEventListeners();
    displayBookDetails();
    displayRelatedBooks();
});

function setupEventListeners() {
    // Navigation
    document.getElementById('hamburger')?.addEventListener('click', toggleMenu);
    document.getElementById('searchBtn')?.addEventListener('click', performSearch);
    document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Theme and Cart
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    document.getElementById('cartIcon')?.addEventListener('click', toggleCartModal);
    document.getElementById('wishlistIcon')?.addEventListener('click', goToWishlist);
    document.getElementById('closeCart')?.addEventListener('click', closeCartModal);
    document.getElementById('continueShopping')?.addEventListener('click', closeCartModal);
    document.getElementById('checkoutBtn')?.addEventListener('click', goToCheckout);
    document.getElementById('closeSearch')?.addEventListener('click', () => {
        document.getElementById('searchModal').classList.remove('active');
    });
    document.getElementById('subscribeBtn')?.addEventListener('click', subscribeNewsletter);
}

function getBookId() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id')) || 1;
}

function displayBookDetails() {
    const bookId = getBookId();
    currentBook = window.bookStore.getBookById(bookId);

    if (!currentBook) {
        document.getElementById('bookDetailsContainer').innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <h2>Book not found</h2>
                <p style="color: var(--text-light); margin-bottom: 20px;">The book you're looking for doesn't exist.</p>
                <a href="books-list.html" class="btn btn-primary">Back to Books</a>
            </div>
        `;
        return;
    }

    document.title = `${currentBook.title} - BookVerse`;

    const stockClass = currentBook.inStock ? 'in-stock' : 'out-of-stock';
    const stockText = currentBook.inStock ? 
        '<i class="fas fa-check-circle"></i> In Stock' : 
        '<i class="fas fa-times-circle"></i> Out of Stock';

    const discount = Math.round(((currentBook.originalPrice - currentBook.price) / currentBook.originalPrice) * 100);

    const detailsHTML = `
        <div class="book-details-grid">
            <!-- Book Image -->
            <div class="book-details-image">
                <img src="${currentBook.image}" alt="${currentBook.title}" onerror="this.src='https://via.placeholder.com/350x450/ccc/999?text=Book'">
            </div>

            <!-- Book Information -->
            <div class="book-details-info">
                <h1>${currentBook.title}</h1>
                <p class="book-details-author">by ${currentBook.author}</p>

                <!-- Rating -->
                <div class="book-details-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(Math.floor(currentBook.rating))}
                    <span>${currentBook.rating} out of 5</span>
                    <span>(${currentBook.reviews} reviews)</span>
                </div>

                <!-- Price Section -->
                <div class="book-details-price">₹${currentBook.price.toLocaleString('en-IN', {maximumFractionDigits: 0})}</div>
                <p class="book-details-original">Original: ₹${currentBook.originalPrice.toLocaleString('en-IN', {maximumFractionDigits: 0})} 
                    <span style="color: var(--primary-color); font-weight: 600;">Save ${discount}%</span>
                </p>

                <!-- Stock Status -->
                <div class="book-details-stock ${stockClass}">
                    ${stockText}
                </div>

                <!-- Book Specs -->
                <div style="background-color: var(--bg-light); padding: 16px; border-radius: 6px; margin-bottom: 20px; font-size: 14px;">
                    <p><strong>Format:</strong> ${currentBook.specs?.format || 'Paperback'}</p>
                    <p><strong>Pages:</strong> ${currentBook.pages || 'N/A'}</p>
                    <p><strong>Published:</strong> ${currentBook.published || 'N/A'}</p>
                    <p><strong>Language:</strong> ${currentBook.specs?.language || 'English'}</p>
                    <p><strong>Publisher:</strong> ${currentBook.publisher || 'N/A'}</p>
                </div>

                <!-- Add to Cart Actions -->
                <div class="book-details-actions">
                    <div class="book-details-qty">
                        <button onclick="decreaseQuantity()">−</button>
                        <input type="number" id="quantity" value="1" min="1" readonly>
                        <button onclick="increaseQuantity()">+</button>
                    </div>
                    <button class="btn btn-primary" style="flex: 1; padding: 12px;" 
                            onclick="addCurrentBookToCart()" ${currentBook.inStock ? '' : 'disabled'}>
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn btn-secondary" style="flex: 0; padding: 12px 20px;" 
                            onclick="toggleBookWishlist()" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>

                <!-- Free Shipping Badge -->
                <div style="margin-top: 20px; padding: 12px; background-color: rgba(56, 142, 60, 0.1); border-radius: 6px; color: var(--success-color); font-size: 14px;">
                    <i class="fas fa-truck"></i> Free shipping on orders over $50
                </div>
            </div>
        </div>

        <!-- Tabs Section -->
        <div class="book-details-description" style="margin-top: 40px;">
            <div class="book-details-tabs">
                <button class="tab-button active" onclick="switchTab(event, 'description')">Description</button>
                <button class="tab-button" onclick="switchTab(event, 'reviews')">Reviews</button>
            </div>

            <!-- Description Tab -->
            <div id="description" class="tab-content active">
                <h3 style="margin-bottom: 16px; font-size: 18px;">About This Book</h3>
                <p style="color: var(--text-light); line-height: 1.8; margin-bottom: 20px;">
                    ${currentBook.description}
                </p>
                
                <h4 style="margin: 20px 0 12px 0; font-weight: 600;">About the Author</h4>
                <p style="color: var(--text-light); line-height: 1.8;">
                    ${currentBook.author_bio || 'No author information available.'}
                </p>
            </div>

            <!-- Reviews Tab -->
            <div id="reviews" class="tab-content">
                <h3 style="margin-bottom: 20px; font-size: 18px;">Customer Reviews</h3>

                <!-- Review Form -->
                <form class="review-form" onsubmit="submitReview(event)">
                    <h4 style="margin-bottom: 16px;">Leave a Review</h4>
                    <div class="form-group">
                        <label>Your Name</label>
                        <input type="text" id="reviewName" placeholder="Enter your name" required>
                    </div>
                    <div class="form-group">
                        <label>Rating</label>
                        <select id="reviewRating" style="width: 100%; padding: 10px 12px; border: 1px solid var(--border-color); border-radius: 6px;" required>
                            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                            <option value="4">⭐⭐⭐⭐ Very Good</option>
                            <option value="3">⭐⭐⭐ Good</option>
                            <option value="2">⭐⭐ Fair</option>
                            <option value="1">⭐ Poor</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Your Review</label>
                        <textarea id="reviewText" placeholder="Share your thoughts about this book..." required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Submit Review</button>
                </form>

                <!-- Reviews List -->
                <div id="reviewsList" style="margin-top: 40px;">
                    ${getBookReviews(bookId).map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <span class="review-author">${review.name}</span>
                                <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
                            </div>
                            <div class="review-rating">
                                ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
                                ${'<i class="far fa-star"></i>'.repeat(5 - review.rating)}
                            </div>
                            <p class="review-text">${review.text}</p>
                        </div>
                    `).join('') || '<p style="color: var(--text-light);">No reviews yet. Be the first to review!</p>'}
                </div>
            </div>
        </div>
    `;

    document.getElementById('bookDetailsContainer').innerHTML = detailsHTML;
    updateWishlistButton();
}

function switchTab(event, tabName) {
    event.preventDefault();

    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

function increaseQuantity() {
    const qty = document.getElementById('quantity');
    qty.value = parseInt(qty.value) + 1;
}

function decreaseQuantity() {
    const qty = document.getElementById('quantity');
    if (parseInt(qty.value) > 1) {
        qty.value = parseInt(qty.value) - 1;
    }
}

function addCurrentBookToCart() {
    const quantity = parseInt(document.getElementById('quantity').value);
    for (let i = 0; i < quantity; i++) {
        window.bookStore.addToCart(currentBook.id);
    }
    document.getElementById('quantity').value = 1;
    showNotification(`"${currentBook.title}" added to cart!`);
}

function toggleBookWishlist() {
    window.bookStore.toggleWishlist(currentBook.id);
    updateWishlistButton();
    showNotification(window.bookStore.wishlist.includes(currentBook.id) 
        ? 'Added to Wishlist!' 
        : 'Removed from Wishlist');
}

function updateWishlistButton() {
    const btn = document.querySelector('.btn-secondary');
    if (btn && currentBook && window.bookStore.wishlist.includes(currentBook.id)) {
        btn.style.backgroundColor = 'var(--primary-color)';
        btn.style.color = 'white';
    }
}

function displayRelatedBooks() {
    if (!currentBook) return;

    const related = window.bookStore.booksDatabase.filter(book =>
        book.category === currentBook.category && book.id !== currentBook.id
    ).slice(0, 4);

    const grid = document.getElementById('relatedBooksGrid');
    grid.innerHTML = related.map(book => `
        <div class="book-card">
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
                ${book.badge ? `<span class="book-badge ${book.badge}">${book.badge.toUpperCase()}</span>` : ''}
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <div class="book-price">
                    <span class="current">₹${book.price.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                </div>
                <div class="book-actions">
                    <button class="btn-add-cart" onclick="window.bookStore.addToCart(${book.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getBookReviews(bookId) {
    return reviews[bookId] || [];
}

function submitReview(event) {
    event.preventDefault();

    if (!currentBook) return;

    const review = {
        name: document.getElementById('reviewName').value,
        rating: parseInt(document.getElementById('reviewRating').value),
        text: document.getElementById('reviewText').value,
        date: new Date().toISOString()
    };

    if (!reviews[currentBook.id]) {
        reviews[currentBook.id] = [];
    }

    reviews[currentBook.id].unshift(review);
    localStorage.setItem('bookverse_reviews', JSON.stringify(reviews));

    // Reset form
    event.target.reset();

    // Refresh reviews display
    document.getElementById('reviewsList').innerHTML = reviews[currentBook.id].map(r => `
        <div class="review-item">
            <div class="review-header">
                <span class="review-author">${r.name}</span>
                <span class="review-date">${new Date(r.date).toLocaleDateString()}</span>
            </div>
            <div class="review-rating">
                ${'<i class="fas fa-star"></i>'.repeat(r.rating)}
                ${'<i class="far fa-star"></i>'.repeat(5 - r.rating)}
            </div>
            <p class="review-text">${r.text}</p>
        </div>
    `).join('');

    showNotification('Review submitted successfully!');
}

// Helper functions
function toggleMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
}

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    const results = window.bookStore.booksDatabase.filter(book =>
        book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)
    );
    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    const modal = document.getElementById('searchModal');
    const resultsContainer = document.getElementById('searchResults');
    if (results.length === 0) {
        resultsContainer.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 40px;">No books found matching "${query}"</p>`;
    } else {
        resultsContainer.innerHTML = results.map(book => `
            <div class="book-card">
                <div class="book-image">
                    <img src="${book.image}" alt="${book.title}">
                </div>
                <div class="book-info">
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-author">${book.author}</p>
                    <div class="book-price">
                        <span class="current">₹${book.price.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    modal.classList.add('active');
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
    document.getElementById('cartModal').classList.toggle('active');
}

function closeCartModal() {
    document.getElementById('cartModal').classList.remove('active');
}

function goToCheckout() {
    if (window.bookStore.cart.length === 0) {
        alert('Your cart is empty. Please add items before checkout.');
        return;
    }
    window.location.href = 'checkout.html';
}

function goToWishlist() {
    window.location.href = 'wishlist.html';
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

function updateWishlistUI() {
    const wishlistCount = document.querySelector('.wishlist-count');
    if (wishlistCount) {
        wishlistCount.textContent = window.bookStore.wishlist.length;
    }
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail')?.value;
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }
    showNotification('Thank you for subscribing!');
    document.getElementById('newsletterEmail').value = '';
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
