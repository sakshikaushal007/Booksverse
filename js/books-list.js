// ============================================================
// BOOKS LIST PAGE - Filtering, Sorting, and Pagination
// ============================================================

let filteredBooks = [];
let currentPageBooks = 1;
const booksPerPage = 12;
let filters = {
    categories: [],
    priceMin: 0,
    priceMax: 100,
    minRating: 0,
    inStock: true,
    outOfStock: false
};

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    setupBooksListListeners();
    loadTheme();
    updateCartUI();
    updateWishlistUI();
    displayBooks(window.bookStore.booksDatabase);
    getUrlParams();
});

function setupBooksListListeners() {
    // Category filters
    document.querySelectorAll('.category-filter').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    // All categories
    document.getElementById('cat-all').addEventListener('change', (e) => {
        if (e.target.checked) {
            document.querySelectorAll('.category-filter').forEach(cb => cb.checked = false);
            filters.categories = [];
        }
        applyFilters();
    });

    // Price filter
    document.getElementById('applyPriceFilter').addEventListener('click', () => {
        filters.priceMin = parseFloat(document.getElementById('priceMin').value) || 0;
        filters.priceMax = parseFloat(document.getElementById('priceMax').value) || 100;
        applyFilters();
    });

    // Rating filters
    document.querySelectorAll('.rating-filter').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    // Stock filters
    document.querySelectorAll('.stock-filter').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

    // Sort dropdown
    document.getElementById('sortDropdown').addEventListener('change', (e) => {
        sortBooks(e.target.value);
    });

    // Clear filters
    document.getElementById('clearFilters').addEventListener('click', clearAllFilters);

    // Navigation
    document.getElementById('hamburger').addEventListener('click', toggleMenu);
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('cartIcon').addEventListener('click', toggleCartModal);
    document.getElementById('wishlistIcon').addEventListener('click', goToWishlist);
    document.getElementById('closeCart').addEventListener('click', closeCartModal);
    document.getElementById('continueShopping').addEventListener('click', closeCartModal);
    document.getElementById('checkoutBtn').addEventListener('click', goToCheckout);
    document.getElementById('closeSearch').addEventListener('click', () => {
        document.getElementById('searchModal').classList.remove('active');
    });
}

function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    
    if (category) {
        document.getElementById(`cat-${category}`).checked = true;
        document.getElementById('cat-all').checked = false;
        filters.categories = [category];
        applyFilters();
    }
}

function applyFilters() {
    // Get selected categories
    filters.categories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(cb => cb.value);

    // Get selected ratings
    const selectedRatings = Array.from(document.querySelectorAll('.rating-filter:checked'))
        .map(cb => parseFloat(cb.value));
    filters.minRating = selectedRatings.length > 0 ? Math.min(...selectedRatings) : 0;

    // Get stock filters
    filters.inStock = document.getElementById('stock-in').checked;
    filters.outOfStock = document.getElementById('stock-out').checked;

    // Apply all filters
    filteredBooks = window.bookStore.booksDatabase.filter(book => {
        // Category filter
        if (filters.categories.length > 0 && !filters.categories.includes(book.category)) {
            return false;
        }

        // Price filter
        if (book.price < filters.priceMin || book.price > filters.priceMax) {
            return false;
        }

        // Rating filter
        if (book.rating < filters.minRating) {
            return false;
        }

        // Stock filter
        if (book.inStock && !filters.inStock) return false;
        if (!book.inStock && !filters.outOfStock) return false;

        return true;
    });

    currentPageBooks = 1;
    displayBooks(filteredBooks);
}

function clearAllFilters() {
    filters = {
        categories: [],
        priceMin: 0,
        priceMax: 100,
        minRating: 0,
        inStock: true,
        outOfStock: false
    };

    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = cb.id === 'cat-all' || cb.id === 'stock-in';
    });

    document.getElementById('priceMin').value = 0;
    document.getElementById('priceMax').value = 100;
    document.getElementById('sortDropdown').value = 'default';

    displayBooks(window.bookStore.booksDatabase);
}

function sortBooks(sortBy) {
    let sorted = [...filteredBooks];

    switch (sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            sorted.sort((a, b) => parseInt(b.published) - parseInt(a.published));
            break;
        case 'popularity':
            sorted.sort((a, b) => b.reviews - a.reviews);
            break;
        default:
            break;
    }

    filteredBooks = sorted;
    currentPageBooks = 1;
    displayBooks(filteredBooks);
}

function displayBooks(books) {
    if (books.length === 0) {
        document.getElementById('booksGrid').innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 48px; color: var(--text-light); margin-bottom: 20px;"></i>
                <h3>No books found</h3>
                <p style="color: var(--text-light);">Try adjusting your filters or search terms</p>
            </div>
        `;
        document.getElementById('pagination').innerHTML = '';
        document.getElementById('booksCount').textContent = '0';
        return;
    }

    // Calculate pagination
    const totalPages = Math.ceil(books.length / booksPerPage);
    const startIndex = (currentPageBooks - 1) * booksPerPage;
    const endIndex = startIndex + booksPerPage;
    const booksToDisplay = books.slice(startIndex, endIndex);

    // Display books
    document.getElementById('booksGrid').innerHTML = booksToDisplay
        .map(book => window.bookStore.booksDatabase.find(b => b.id === book.id))
        .map(book => createBookCard(book))
        .join('');

    // Update book count
    document.getElementById('booksCount').textContent = books.length;

    // Create pagination
    createPagination(totalPages, books.length);
}

function createPagination(totalPages, totalBooks) {
    const paginationContainer = document.getElementById('pagination');

    if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }

    let html = '';

    // Previous button
    if (currentPageBooks > 1) {
        html += `<button class="pagination-btn" onclick="goToPage(${currentPageBooks - 1})">
            <i class="fas fa-chevron-left"></i>
        </button>`;
    }

    // Page buttons
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPageBooks) {
            html += `<button class="pagination-btn active">${i}</button>`;
        } else if (i <= 3 || i >= totalPages - 2 || Math.abs(i - currentPageBooks) <= 1) {
            html += `<button class="pagination-btn" onclick="goToPage(${i})">${i}</button>`;
        } else if (i === 4 || i === totalPages - 3) {
            html += `<span>...</span>`;
        }
    }

    // Next button
    if (currentPageBooks < totalPages) {
        html += `<button class="pagination-btn" onclick="goToPage(${currentPageBooks + 1})">
            <i class="fas fa-chevron-right"></i>
        </button>`;
    }

    paginationContainer.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToPage(page) {
    currentPageBooks = page;
    displayBooks(filteredBooks.length > 0 ? filteredBooks : window.bookStore.booksDatabase);
}

// Import functions from main script (these are already in window.bookStore)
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
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
    );

    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    const modal = document.getElementById('searchModal');
    const resultsContainer = document.getElementById('searchResults');

    if (results.length === 0) {
        resultsContainer.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 40px;">No books found matching "${query}"</p>`;
    } else {
        resultsContainer.innerHTML = results.map(book => createBookCard(book)).join('');
    }

    modal.classList.add('active');
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('bookverse_theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('bookverse_theme', newTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.getElementById('themeToggle').querySelector('i');
    const currentTheme = localStorage.getItem('bookverse_theme') || 'light';
    icon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

function loadTheme() {
    const theme = localStorage.getItem('bookverse_theme') || 'light';
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    updateThemeIcon();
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

function createBookCard(book) {
    const badge = book.badge ? `<span class="book-badge ${book.badge}">${book.badge.toUpperCase()}</span>` : '';
    const discount = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);
    
    return `
        <div class="book-card">
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/200x280/ccc/999?text=Book'">
                ${badge}
                ${discount > 0 ? `<span class="book-badge sale">-${discount}%</span>` : ''}
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <div class="book-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(Math.floor(book.rating))}
                    <span>(${book.reviews})</span>
                </div>
                <div class="book-price">
                    <span class="current">₹${book.price.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                    <span class="original">₹${book.originalPrice.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                </div>
                <div class="book-actions">
                    <button class="btn-add-cart" onclick="window.bookStore.addToCart(${book.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="btn-wishlist ${window.bookStore.wishlist.includes(book.id) ? 'active' : ''}" 
                            onclick="window.bookStore.toggleWishlist(${book.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Initialize filters
filteredBooks = [...window.bookStore.booksDatabase];
displayBooks(filteredBooks);
