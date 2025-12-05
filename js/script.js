// ============================================================
// BOOKVERSE - Online Bookstore JavaScript
// Features: Cart management, Search, Sliders, Dark Mode, Persistence
// ============================================================

// ============= SAMPLE BOOKS DATABASE =============
const booksDatabase = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 1078,
        originalPrice: 1659,
        category: "fiction",
        rating: 4.8,
        reviews: 1250,
        image: "gatsby.jpg",
        description: "A classic American novel set in the Jazz Age. Follows the mysterious millionaire Jay Gatsby and his obsessive love for Daisy Buchanan.",
        inStock: true,
        badge: "bestseller",
        author_bio: "F. Scott Fitzgerald was an American novelist and short-story writer.",
        publisher: "Scribner",
        pages: 180,
        published: "1925",
        specs: {
            format: "Paperback",
            language: "English",
            isbn: "978-0-7432-7356-5"
        }
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: 1244,
        originalPrice: 1577,
        category: "fiction",
        rating: 4.9,
        reviews: 2100,
        image: "to kill.jpg",
        description: "A gripping tale of racial injustice and childhood innocence in the Deep South.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Harper Lee was an American novelist widely known for her Pulitzer Prize-winning novel.",
        publisher: "J. B. Lippincott",
        pages: 281,
        published: "1960"
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        price: 1161,
        originalPrice: 1493,
        category: "fiction",
        rating: 4.7,
        reviews: 1800,
        image: "1984l.jpg",
        description: "A dystopian social science fiction novel and cautionary tale about totalitarianism.",
        inStock: true,
        badge: "new",
        author_bio: "George Orwell was an English novelist, essayist, journalist, and critic.",
        publisher: "Secker and Warburg",
        pages: 328,
        published: "1949"
    },
    {
        id: 4,
        title: "Thinking, Fast and Slow",
        author: "Daniel Kahneman",
        price: 1410,
        originalPrice: 1909,
        category: "non-fiction",
        rating: 4.6,
        reviews: 950,
        image: "thinkling fast.jpg",
        description: "Explores the two systems of thought that drive the way we think and make decisions.",
        inStock: true,
        badge: "",
        author_bio: "Daniel Kahneman is a Nobel Prize-winning psychologist.",
        publisher: "Farrar, Straus and Giroux",
        pages: 499,
        published: "2011"
    },
    {
        id: 5,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        price: 1577,
        originalPrice: 2407,
        category: "non-fiction",
        rating: 4.7,
        reviews: 2200,
        image: "sap.jpg",
        description: "A brief history of humankind from the Stone Age to modern times.",
        inStock: true,
        badge: "sale",
        author_bio: "Yuval Noah Harari is an Israeli historian.",
        publisher: "Harper",
        pages: 443,
        published: "2014"
    },
    {
        id: 6,
        title: "The Midnight Library",
        author: "Matt Haig",
        price: 1327,
        originalPrice: 1659,
        category: "fiction",
        rating: 4.5,
        reviews: 1650,
        image: "midnight.jpg",
        description: "A novel about all the choices that go into a life well lived.",
        inStock: true,
        badge: "new",
        author_bio: "Matt Haig is a bestselling British author.",
        publisher: "Viking",
        pages: 304,
        published: "2020"
    },
    {
        id: 7,
        title: "Atomic Habits",
        author: "James Clear",
        price: 1493,
        originalPrice: 2241,
        category: "self-help",
        rating: 4.8,
        reviews: 3400,
        image: "Atomic Habits.jpg",
        description: "Transform your habits and master tiny changes that deliver remarkable results.",
        inStock: true,
        badge: "bestseller",
        author_bio: "James Clear is a bestselling author on habits and behavior change.",
        publisher: "Avery",
        pages: 320,
        published: "2018"
    },
    {
        id: 8,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        price: 1244,
        originalPrice: 1659,
        category: "mystery",
        rating: 4.6,
        reviews: 1900,
        image: "silent.jpg",
        description: "A shocking psychological thriller about a woman who shoots her husband and never speaks again.",
        inStock: false,
        badge: "sale",
        author_bio: "Alex Michaelides is a Cypriot-British author.",
        publisher: "Celadon Books",
        pages: 336,
        published: "2019"
    },
    {
        id: 9,
        title: "Dune",
        author: "Frank Herbert",
        price: 1410,
        originalPrice: 1909,
        category: "fiction",
        rating: 4.7,
        reviews: 2000,
        image: "dune.jpg",
        description: "An epic science fiction novel set on the desert planet Arrakis.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Frank Herbert was an American science fiction author.",
        publisher: "Ace",
        pages: 682,
        published: "1965"
    },
    {
        id: 10,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        price: 1161,
        originalPrice: 1577,
        category: "fiction",
        rating: 4.8,
        reviews: 2300,
        image: "hobbit.jpg",
        description: "A fantasy adventure about a hobbit's unexpected journey with dwarves and a wizard.",
        inStock: true,
        badge: "bestseller",
        author_bio: "J.R.R. Tolkien was an English writer and professor.",
        publisher: "Allen & Unwin",
        pages: 310,
        published: "1937"
    },
    {
        id: 11,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 995,
        originalPrice: 1410,
        category: "self-help",
        rating: 4.5,
        reviews: 2800,
        image: "Alchemist.jpg",
        description: "A philosophical fable about following your dreams and personal legend.",
        inStock: true,
        badge: "new",
        author_bio: "Paulo Coelho is a Brazilian lyricist and author.",
        publisher: "HarperTorch",
        pages: 224,
        published: "1988"
    },
    {
        id: 12,
        title: "Where the Crawdads Sing",
        author: "Delia Owels",
        price: 1327,
        originalPrice: 1742,
        category: "fiction",
        rating: 4.7,
        reviews: 1700,
        image: "sing.jpg",
        description: "A mystery about a girl who raised herself in the marshes of North Carolina.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Delia Owels is an American author.",
        publisher: "GP Putnam's Sons",
        pages: 384,
        published: "2018"
    },
    {
        id: 13,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        price: 1078,
        originalPrice: 1493,
        category: "fiction",
        rating: 4.4,
        reviews: 1200,
        image: "images/The Catcher.svg",
        description: "A controversial novel about teenage rebellion and alienation in 1950s New York.",
        inStock: true,
        badge: "classic",
        author_bio: "J.D. Salinger was an American novelist known for this iconic work.",
        publisher: "Little, Brown",
        pages: 277,
        published: "1951"
    },
    {
        id: 14,
        title: "The Startup Way",
        author: "Eric Ries",
        price: 1327,
        originalPrice: 1826,
        category: "non-fiction",
        rating: 4.5,
        reviews: 680,
        image: "startup.jpg",
        description: "Learn how to run organizations with entrepreneurial management and continuous innovation.",
        inStock: true,
        badge: "new",
        author_bio: "Eric Ries is the author of The Lean Startup and a venture advisor.",
        publisher: "Currency",
        pages: 496,
        published: "2017"
    },
    {
        id: 15,
        title: "Gone Girl",
        author: "Gillian Flynn",
        price: 1244,
        originalPrice: 1743,
        category: "mystery",
        rating: 4.7,
        reviews: 2500,
        image: "gone girl.jpg",
        description: "A shocking psychological thriller about a missing wife on her wedding anniversary.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Gillian Flynn is an American author and TV critic.",
        publisher: "Crown Publishers",
        pages: 422,
        published: "2012"
    },
    {
        id: 16,
        title: "The Monk Who Sold His Ferrari",
        author: "Robin Sharma",
        price: 995,
        originalPrice: 1410,
        category: "self-help",
        rating: 4.3,
        reviews: 1800,
        image: "images/the monk.jpg",
        description: "A fable about a lawyer's transformation into a wise man seeking enlightenment.",
        inStock: true,
        badge: "",
        author_bio: "Robin Sharma is a Canadian author specializing in leadership and personal growth.",
        publisher: "HarperCollins",
        pages: 322,
        published: "1997"
    },
    
    
    {
        id: 19,
        title: "The Girl on the Train",
        author: "Paula Hawkins",
        price: 1244,
        originalPrice: 1659,
        category: "thriller",
        rating: 4.5,
        reviews: 2200,
        image: "The Girl.jpg",
        description: "A psychological thriller about a woman who witnesses a crime from a passing train.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Paula Hawkins is a British author and former journalist.",
        publisher: "Riverhead Books",
        pages: 414,
        published: "2015"
    },
    {
        id: 20,
        title: "Steve Jobs",
        author: "Walter Isaacson",
        price: 1327,
        originalPrice: 1826,
        category: "biography",
        rating: 4.6,
        reviews: 1400,
        image: "Steve Jobs.jpg",
        description: "An authorized biography of the Apple founder detailing his life and legacy.",
        inStock: true,
        badge: "sale",
        author_bio: "Walter Isaacson is a bestselling biographer and journalist.",
        publisher: "Simon & Schuster",
        pages: 656,
        published: "2011"
    },
    
    
    {
        id: 24,
        title: "The Hunger Games",
        author: "Suzanne Collins",
        price: 1161,
        originalPrice: 1577,
        category: "young-adult",
        rating: 4.8,
        reviews: 2400,
        image: "hunger games.jpg",
        description: "A dystopian young adult novel about teens forced to fight in a televised competition.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Suzanne Collins is an American author known for YA fiction.",
        publisher: "Scholastic Press",
        pages: 374,
        published: "2008"
    },
    {
        id: 26,
        title: "The Da Vinci Code",
        author: "Dan Brown",
        price: 1161,
        originalPrice: 1577,
        category: "mystery",
        rating: 4.5,
        reviews: 2800,
        image: "Da Vinci.jpg",
        description: "A symbologist races to uncover secrets hidden in art and history.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Dan Brown is an American author known for conspiracy thrillers.",
        publisher: "Doubleday",
        pages: 689,
        published: "2003"
    },
    {
        id: 27,
        title: "The Power of Now",
        author: "Eckhart Tolle",
        price: 1244,
        originalPrice: 1659,
        category: "self-help",
        rating: 4.6,
        reviews: 1950,
        image: "the power.jpg",
        description: "A spiritual guide to living in the present moment and achieving enlightenment.",
        inStock: true,
        badge: "new",
        author_bio: "Eckhart Tolle is a German spiritual teacher and author.",
        publisher: "New World Library",
        pages: 236,
        published: "1997"
    },
    
    {
        id: 30,
        title: "The Shining",
        author: "Stephen King",
        price: 1161,
        originalPrice: 1577,
        category: "horror",
        rating: 4.7,
        reviews: 2100,
        image: "sinning.jpg",
        description: "A chilling horror novel about a family's winter at an isolated haunted hotel.",
        inStock: true,
        badge: "classic",
        author_bio: "Stephen King is the master of horror and suspense fiction.",
        publisher: "Doubleday",
        pages: 447,
        published: "1977"
    },
    {
        id: 31,
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen Covey",
        price: 1327,
        originalPrice: 1826,
        category: "self-help",
        rating: 4.5,
        reviews: 2200,
        image: "7 habits.jpg",
        description: "A powerful framework for personal and professional effectiveness.",
        inStock: true,
        badge: "bestseller",
        author_bio: "Stephen Covey was an American educator and businessman.",
        publisher: "Free Press",
        pages: 381,
        published: "1989"
    },
    
    
    {
        id: 36,
        title: "The Subtle Art of Not Giving a F*ck",
        author: "Mark Manson",
        price: 1078,
        originalPrice: 1493,
        category: "self-help",
        rating: 4.4,
        reviews: 2100,
        image: "Subtle Art.jpg",
        description: "A counterintuitive approach to living a good life by caring less.",
        inStock: true,
        badge: "new",
        author_bio: "Mark Manson is an American self-help author and blogger.",
        publisher: "HarperOne",
        pages: 224,
        published: "2016"
    }
];

// ============= GLOBAL STATE =============
let cart = JSON.parse(localStorage.getItem('bookverse_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('bookverse_wishlist')) || [];
let currentPage = 'home';
let theme = localStorage.getItem('bookverse_theme') || 'light';

// ============= INITIALIZATION =============
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadTheme();
    updateCartUI();
    updateWishlistUI();
    initializeSliders();
    populateHomepage();
});

function initializeApp() {
    console.log('BookVerse initialized');
}

// ============= EVENT LISTENERS =============
function setupEventListeners() {
    // Navigation
    document.getElementById('hamburger')?.addEventListener('click', toggleMenu);
    document.getElementById('searchBtn')?.addEventListener('click', performSearch);
    document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Theme Toggle
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);

    // Cart & Wishlist
    document.getElementById('cartIcon')?.addEventListener('click', toggleCartModal);
    document.getElementById('wishlistIcon')?.addEventListener('click', goToWishlist);
    document.getElementById('closeCart')?.addEventListener('click', closeCartModal);
    document.getElementById('continueShopping')?.addEventListener('click', closeCartModal);
    document.getElementById('checkoutBtn')?.addEventListener('click', goToCheckout);

    // Search Modal
    document.getElementById('closeSearch')?.addEventListener('click', () => {
        document.getElementById('searchModal').classList.remove('active');
    });

    // Newsletter
    document.getElementById('subscribeBtn')?.addEventListener('click', subscribeNewsletter);

    // Slider Controls
    document.getElementById('prevSlide')?.addEventListener('click', previousSlide);
    document.getElementById('nextSlide')?.addEventListener('click', nextSlide);

    // Carousel Controls
    document.getElementById('carouselPrev')?.addEventListener('click', previousCarousel);
    document.getElementById('carouselNext')?.addEventListener('click', nextCarousel);

    // Close modals on outside click
    document.addEventListener('click', (e) => {
        const searchModal = document.getElementById('searchModal');
        if (searchModal && e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });
}

// ============= NAVIGATION & MENU =============
function toggleMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    hamburger?.classList.toggle('active');
    navLinks?.classList.toggle('active');
}

// ============= DARK MODE =============
function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('bookverse_theme', theme);
    updateThemeIcon();
}

function loadTheme() {
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.getElementById('themeToggle')?.querySelector('i');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ============= SEARCH =============
function performSearch() {
    const query = document.getElementById('searchInput')?.value?.toLowerCase().trim();
    
    if (!query) {
        alert('Please enter a search term');
        return;
    }

    const results = booksDatabase.filter(book =>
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

    modal?.classList.add('active');
}

// ============= HERO SLIDER =============
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function initializeSliders() {
    const sliderDots = document.getElementById('sliderDots');
    if (sliderDots && slides.length > 0) {
        for (let i = 0; i < slides.length; i++) {
            const dot = document.createElement('div');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i));
            sliderDots.appendChild(dot);
        }
        autoSlide();
    }
}

function showSlide(index) {
    if (slides.length === 0) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    document.querySelectorAll('.dot')[index]?.classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

function autoSlide() {
    setInterval(() => {
        nextSlide();
    }, 5000);
}

// ============= CAROUSEL CONTROLS =============
let carouselScrollPosition = 0;

function nextCarousel() {
    const carousel = document.getElementById('featuredCarousel');
    if (carousel) {
        carouselScrollPosition += 250;
        carousel.scrollTo({ left: carouselScrollPosition, behavior: 'smooth' });
    }
}

function previousCarousel() {
    const carousel = document.getElementById('featuredCarousel');
    if (carousel) {
        carouselScrollPosition = Math.max(0, carouselScrollPosition - 250);
        carousel.scrollTo({ left: carouselScrollPosition, behavior: 'smooth' });
    }
}

// ============= HOMEPAGE POPULATION =============
function populateHomepage() {
    populateFeaturedBooks();
    populateNewReleases();
}

function populateFeaturedBooks() {
    const carousel = document.getElementById('featuredCarousel');
    if (carousel) {
        const featured = booksDatabase.slice(0, 8);
        carousel.innerHTML = featured.map(book => createBookCard(book)).join('');
    }
}

function populateNewReleases() {
    const grid = document.getElementById('newReleasesGrid');
    if (grid) {
        const newReleases = booksDatabase.slice(4, 12);
        grid.innerHTML = newReleases.map(book => createBookCard(book)).join('');
    }
}

// ============= BOOK CARD CREATION =============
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
                    <button class="btn-add-cart" onclick="addToCart(${book.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="btn-wishlist ${wishlist.includes(book.id) ? 'active' : ''}" 
                            onclick="toggleWishlist(${book.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ============= CART MANAGEMENT =============
function addToCart(bookId) {
    const book = booksDatabase.find(b => b.id === bookId);
    if (!book) return;

    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            quantity: 1,
            image: book.image
        });
    }

    saveCart();
    updateCartUI();
    showNotification(`"${book.title}" added to cart!`);
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    saveCart();
    updateCartUI();
}

function updateCartQuantity(bookId, quantity) {
    const item = cart.find(item => item.id === bookId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('bookverse_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }

    const cartItems = document.getElementById('cartItems');
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.title}</h4>
                        <p class="cart-item-author">${item.author}</p>
                        <p class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN', {maximumFractionDigits: 0})}</p>
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
        }
    }

    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `₹${total.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    }
}

function toggleCartModal() {
    document.getElementById('cartModal')?.classList.toggle('active');
}

function closeCartModal() {
    document.getElementById('cartModal')?.classList.remove('active');
}

function goToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before checkout.');
        return;
    }
    window.location.href = 'checkout.html';
}

// ============= WISHLIST =============
function toggleWishlist(bookId) {
    const index = wishlist.indexOf(bookId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(bookId);
    }
    saveWishlist();
    updateWishlistUI();
    updateAllWishlistButtons();
}

function saveWishlist() {
    localStorage.setItem('bookverse_wishlist', JSON.stringify(wishlist));
}

function updateWishlistUI() {
    const wishlistCount = document.querySelector('.wishlist-count');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}

function updateAllWishlistButtons() {
    document.querySelectorAll('.btn-wishlist').forEach(btn => {
        const card = btn.closest('.book-card');
        const bookTitle = card?.querySelector('.book-title')?.textContent;
        const book = booksDatabase.find(b => b.title === bookTitle);
        if (book && wishlist.includes(book.id)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function goToWishlist() {
    window.location.href = 'wishlist.html';
}

// ============= NOTIFICATIONS =============
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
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
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============= NEWSLETTER =============
function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail')?.value;
    
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }
    
    showNotification('Thank you for subscribing!');
    document.getElementById('newsletterEmail').value = '';
}

// ============= FORM VALIDATION =============
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.length < 2) {
        errors.push('Name must be at least 2 characters');
    }
    if (!formData.email || !validateEmail(formData.email)) {
        errors.push('Invalid email address');
    }
    if (formData.password && formData.password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    
    return errors;
}

// ============= UTILITY FUNCTIONS =============
function formatCurrency(amount) {
    return `₹${amount.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getBookById(id) {
    return booksDatabase.find(book => book.id === id);
}

function getBooksByCategory(category) {
    return booksDatabase.filter(book => book.category === category);
}

// Export for use in other pages
window.bookStore = {
    cart,
    wishlist,
    booksDatabase,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleWishlist,
    getBookById,
    getBooksByCategory,
    formatCurrency,
    showNotification,
    validateEmail,
    validateForm
};

// ============= RESPONSIVE ADJUSTMENTS =============
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        document.getElementById('navLinks')?.classList.remove('active');
        document.getElementById('hamburger')?.classList.remove('active');
    }
});
