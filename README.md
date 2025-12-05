# BookVerse - Online Bookstore

A fully responsive, modern online bookstore website built with HTML, CSS, and JavaScript. This project features a complete e-commerce experience similar to Bookswagon.com with a clean, book-themed UI.

## 📋 Features Implemented

### 1. **Homepage**
- ✅ Top navigation bar with logo, search bar, cart icon, and login/signup links
- ✅ Hero image/banner slider with auto-rotation (5-second intervals)
- ✅ Categories section (Fiction, Non-fiction, Academic, Kids, Self-Help, Mystery & Thriller)
- ✅ Featured books carousel with book cards
- ✅ New releases grid display
- ✅ Discount/offer banner with promotional code
- ✅ Customer testimonials section
- ✅ Comprehensive footer with links, newsletter signup, and social icons

### 2. **Books Listing Page** (`books-list.html`)
- ✅ Grid layout of books (12 per page)
- ✅ Advanced filters:
  - Category filter (Fiction, Non-fiction, Self-Help, Mystery & Thriller)
  - Price range filter (Min-Max)
  - Rating filter (4+, 5 stars)
  - Stock availability filter
- ✅ Sorting options:
  - Price (Low-High, High-Low)
  - Rating (High-Low)
  - Newest First
  - Most Popular
- ✅ Pagination with smart page navigation
- ✅ Clear all filters button

### 3. **Book Details Page** (`book-details.html`)
- ✅ Large book cover image
- ✅ Title, author, rating, price, stock availability
- ✅ Quantity selector and 'Add to Cart' button
- ✅ Wishlist functionality
- ✅ Discount information
- ✅ Book specifications (Format, Pages, Published, Language, Publisher)
- ✅ Description tab with about author info
- ✅ Customer reviews tab with review submission form
- ✅ Related books suggestion section

### 4. **Shopping Cart**
- ✅ Slide-out cart modal from right side
- ✅ List of selected books with quantity selectors
- ✅ Update/remove item options
- ✅ Price calculations with running totals
- ✅ Checkout button and continue shopping button
- ✅ LocalStorage persistence (cart survives page reload)

### 5. **Checkout Page** (`checkout.html`)
- ✅ Multi-step checkout form:
  - Shipping information (address, contact details)
  - Shipping method selection (Standard, Express, Overnight)
  - Payment method selection (Credit Card, PayPal)
  - Card details form with validation
- ✅ Order summary sidebar
- ✅ Tax calculation (8%)
- ✅ Discount code application
- ✅ Order review before placement

### 6. **Order Confirmation** (`order-confirmation.html`)
- ✅ Order confirmation display
- ✅ Order details with items and total
- ✅ Order tracking status (Order Placed → Processing → Shipped → Delivered)
- ✅ Estimated delivery information
- ✅ Links to continue shopping

### 7. **Login / Signup Page** (`login.html`)
- ✅ Toggle between login and signup forms
- ✅ Form validation with error messages
- ✅ Email and password validation
- ✅ User registration with localStorage persistence
- ✅ Social login buttons (UI only)
- ✅ Guest checkout option
- ✅ Remember me checkbox

### 8. **Wishlist Page** (`wishlist.html`)
- ✅ View all wishlist items
- ✅ Add items to cart from wishlist
- ✅ Remove items from wishlist
- ✅ Empty wishlist message

### 9. **Contact Page** (`contact.html`)
- ✅ Contact information display
- ✅ Contact form with validation
- ✅ FAQ section
- ✅ Social media links
- ✅ Form submission with localStorage

## 🎨 Design & Responsiveness

### Theme Colors (Bookswagon-inspired)
- **Primary Color**: Red (#d32f2f) - Main CTA, highlights
- **Primary Dark**: Dark Red (#b71c1c)
- **Secondary**: Blue (#1976d2) - Alternative actions
- **Accent**: Orange (#ff6f00) - Ratings, badges
- **Success**: Green (#388e3c) - Confirmations
- **Text**: Dark gray (#1a1a1a) - Main text
- **Background**: Light gray (#f5f5f5) - Page background

### Responsive Breakpoints
- **Desktop**: 1024px and above (full layout)
- **Tablet**: 768px to 1023px (adjusted grid, hidden elements)
- **Mobile**: Below 768px (single column, optimized UI)
- **Small Mobile**: Below 480px (minimal features, simplified layout)

### CSS Features
- ✅ CSS Flexbox and Grid layouts
- ✅ Dark mode toggle with CSS variables
- ✅ Smooth animations and transitions
- ✅ Hover effects on interactive elements
- ✅ Responsive images and containers
- ✅ Mobile-friendly navigation with hamburger menu
- ✅ Sticky navbar
- ✅ Custom scrollbar styling

### Typography
- **Primary Font**: Poppins (Google Fonts) - Headers, brand
- **Secondary Font**: Inter (Google Fonts) - Body text
- **Font Weights**: 300, 400, 500, 600, 700

## 💻 JavaScript Features

### Core Functionality
- ✅ Dynamic book database with 12 sample books
- ✅ Shopping cart management with localStorage
- ✅ Wishlist functionality with persistence
- ✅ Search functionality across books and authors
- ✅ Product filtering (category, price, rating, stock)
- ✅ Product sorting (price, rating, date, popularity)
- ✅ Cart quantity management
- ✅ Price calculations (subtotal, tax, shipping, total)

### User Features
- ✅ User registration and login
- ✅ Order history persistence
- ✅ Product reviews submission and display
- ✅ Dark mode toggle (localStorage)
- ✅ Newsletter subscription
- ✅ Contact form submission

### Interactive Elements
- ✅ Hero slider with auto-rotation and manual controls
- ✅ Product carousel with scroll controls
- ✅ Modal windows (cart, search results, confirmations)
- ✅ Pagination with smart navigation
- ✅ Form validation on all pages
- ✅ Real-time updates (cart count, wishlist count)
- ✅ Notification system for user feedback

## 📁 File Structure

```
books/
├── index.html                 # Homepage
├── books-list.html           # Books listing with filters
├── book-details.html         # Individual book details
├── checkout.html             # Checkout page
├── order-confirmation.html   # Order confirmation
├── login.html                # Login/Signup page
├── wishlist.html             # Wishlist page
├── contact.html              # Contact page
│
├── css/
│   └── style.css            # Main stylesheet (2000+ lines)
│
├── js/
│   ├── script.js            # Main script (cart, wishlist, sliders)
│   ├── books-list.js        # Books listing logic
│   ├── book-details.js      # Book details logic
│   ├── checkout.js          # Checkout logic
│   └── auth.js              # Authentication logic
│
└── images/
    └── (placeholder images via URL)
```

## 🚀 Getting Started

### Installation
1. Download or clone the project files
2. No installation required - all files are static HTML/CSS/JavaScript
3. Open `index.html` in a modern web browser

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 💾 LocalStorage Data

The website uses browser localStorage to persist data:

```javascript
// Cart (JSON array)
localStorage.getItem('bookverse_cart')

// Wishlist (JSON array of book IDs)
localStorage.getItem('bookverse_wishlist')

// Theme preference (light/dark)
localStorage.getItem('bookverse_theme')

// User accounts (JSON array)
localStorage.getItem('bookverse_users')

// Current logged-in user
localStorage.getItem('bookverse_currentUser')

// Orders (JSON array)
localStorage.getItem('bookverse_orders')

// Reviews (JSON object)
localStorage.getItem('bookverse_reviews')

// Contacts (JSON array)
localStorage.getItem('bookverse_contacts')
```

## 🎯 Sample Discount Codes

Use these codes during checkout:
- `BOOK20` - 20% off
- `SAVE10` - 10% off
- `WELCOME15` - 15% off

## 📱 Mobile Optimization

- ✅ Hamburger menu navigation
- ✅ Touch-friendly buttons and inputs
- ✅ Responsive images
- ✅ Optimized grid layouts
- ✅ Mobile-first approach
- ✅ Simplified modals and forms

## 🔒 Security Notes

**Important**: This is a demonstration project. In production:
- Use HTTPS for all connections
- Never store sensitive payment data on the client
- Use a real payment gateway (Stripe, PayPal API)
- Implement proper authentication on the server
- Validate all inputs on the server-side
- Use secure cookies and sessions

## 🎓 Educational Features

This project demonstrates:
- Semantic HTML5 structure
- Modern CSS3 (Flexbox, Grid, Custom Properties)
- Vanilla JavaScript (ES6+)
- LocalStorage API
- Responsive design principles
- UI/UX best practices
- Form validation
- Data persistence
- State management
- Event handling
- DOM manipulation

## 🚀 Future Enhancement Ideas

1. Backend integration (Node.js, Django, Flask)
2. Real payment gateway integration
3. User authentication with JWT
4. Product inventory management
5. Admin dashboard
6. Email notifications
7. Advanced search with Elasticsearch
8. Recommendation engine
9. Social features (share, follow)
10. Analytics dashboard

## 📄 License

This project is created for educational purposes.

## 🙋 Support

For questions or issues, please refer to the inline comments in the code or review the structure documentation above.

---

**BookVerse** - Made with ❤️ for book lovers by developers everywhere.
