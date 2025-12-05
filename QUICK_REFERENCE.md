# BookVerse - Quick Reference Guide

## 📚 Pages Overview

| Page | File | Purpose |
|------|------|---------|
| Homepage | `index.html` | Main landing page with hero, categories, featured books |
| Browse Books | `books-list.html` | Filtered, sorted book catalog with pagination |
| Book Details | `book-details.html` | Individual book page with reviews |
| Login/Signup | `login.html` | User authentication |
| Checkout | `checkout.html` | Order processing |
| Confirmation | `order-confirmation.html` | Order summary and tracking |
| Wishlist | `wishlist.html` | Saved books |
| Contact | `contact.html` | Contact form and FAQ |

## 🎯 Key Features Quick Links

### Shopping Features
- **Add to Cart**: Click any book's "Add" button
- **View Cart**: Click cart icon in navbar
- **Wishlist**: Click heart icon on any book
- **Checkout**: Click "Proceed to Checkout" in cart

### Search & Filter
- **Search**: Use search bar in navbar
- **Filter**: Click category cards or use books-list filters
- **Sort**: Use dropdown on books-list page
- **Pagination**: Navigate through multiple pages

### User Features
- **Login**: Click "Login" button in navbar
- **Signup**: Click "Sign up" link on login page
- **Dark Mode**: Toggle moon/sun icon in navbar
- **Newsletter**: Subscribe in footer

### Testing Features
- **Sample Books**: 12 pre-loaded books in database
- **Test Discount Codes**: BOOK20, SAVE10, WELCOME15
- **Test Login**: Create account or use any email/password combo
- **LocalStorage**: All data persists in browser

## 🛠 Development Tips

### Adding New Books
Edit `js/script.js` → `booksDatabase` array. Add object:
```javascript
{
    id: 13,
    title: "Book Title",
    author: "Author Name",
    price: 14.99,
    originalPrice: 19.99,
    category: "fiction",
    rating: 4.5,
    reviews: 100,
    image: "image_url",
    description: "Book description",
    inStock: true,
    badge: "bestseller",
    publisher: "Publisher",
    pages: 300,
    published: "2024"
}
```

### Modifying Colors
Edit `css/style.css` → `:root` CSS variables:
```css
--primary-color: #d32f2f;        /* Main red */
--primary-dark: #b71c1c;         /* Dark red */
--secondary-color: #1976d2;      /* Blue */
--accent-color: #ff6f00;         /* Orange */
--success-color: #388e3c;        /* Green */
```

### Customizing Shipping Costs
Edit `js/checkout.js`:
```javascript
const SHIPPING_COSTS = {
    standard: 0,      // Free
    express: 15,      // $15
    overnight: 35     // $35
};
```

### Changing Tax Rate
Edit `js/checkout.js`:
```javascript
const TAX_RATE = 0.08;  // 8% tax
```

## 🎨 UI Components

### Buttons
- `.btn` - Base button
- `.btn-primary` - Red button (main action)
- `.btn-secondary` - Outlined button
- `.btn-small` - Smaller button
- `.btn-full` - Full width button

### Cards
- `.book-card` - Book product card
- `.category-card` - Category link card
- `.testimonial-card` - Customer review card

### Forms
- `.form-group` - Form field container
- `.search-bar` - Search input with button
- `.newsletter-form` - Email subscription form

## 📱 Responsive Breakpoints

```css
/* Desktop - Full layout */
@media (min-width: 1024px) { }

/* Tablet */
@media (max-width: 1024px) { }

/* Mobile */
@media (max-width: 768px) { }

/* Small Mobile */
@media (max-width: 480px) { }
```

## 🔧 Customization Guide

### Change Site Name
1. Update `<title>` tags in all HTML files
2. Update logo text in navbar: `<span>BookVerse</span>`
3. Update footer copyright text

### Change Logo/Branding
Current: Book icon with "BookVerse" text
- Replace icon class: `<i class="fas fa-book"></i>`
- Font Awesome icons: https://fontawesome.com/icons

### Modify Navigation Links
Edit navbar in each HTML file:
```html
<ul class="nav-links" id="navLinks">
    <li><a href="page.html">Link Text</a></li>
</ul>
```

### Add New Category
1. Add to categories grid in `index.html`
2. Add to filter checkboxes in `books-list.html`
3. Update `booksDatabase` entries with new category
4. Add URL parameters to category links

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Cart not saving | Check localStorage is enabled in browser |
| Images not loading | Verify image URLs are accessible |
| Styles not applied | Clear browser cache (Ctrl+Shift+Delete) |
| JavaScript errors | Open DevTools (F12) and check Console tab |
| Mobile layout broken | Check viewport meta tag is present |
| Dark mode not working | Check if theme value is stored in localStorage |

## 🚀 Performance Tips

1. **Images**: Optimize and compress before adding
2. **Code**: Minify CSS/JS for production
3. **Caching**: Use service workers for offline support
4. **Lazy Loading**: Implement for images
5. **CDN**: Host on CDN for faster delivery

## 📊 Testing Checklist

- [ ] Test all pages load correctly
- [ ] Test responsive design on mobile/tablet
- [ ] Test cart add/remove/update
- [ ] Test search functionality
- [ ] Test filters and sorting
- [ ] Test login/signup forms
- [ ] Test checkout process
- [ ] Test wishlist functionality
- [ ] Test dark mode toggle
- [ ] Test form validations
- [ ] Test localStorage persistence
- [ ] Test all links work

## 🔐 Security Reminders

1. Never commit sensitive data to version control
2. Use HTTPS in production
3. Validate all inputs server-side
4. Use secure payment gateways
5. Implement proper authentication
6. Sanitize user inputs
7. Use security headers
8. Keep dependencies updated

## 📞 Support Resources

- **Font Awesome Icons**: https://fontawesome.com/icons
- **Google Fonts**: https://fonts.google.com
- **CSS Tricks**: https://css-tricks.com
- **MDN Web Docs**: https://developer.mozilla.org
- **JavaScript.info**: https://javascript.info

---

**Version**: 1.0  
**Last Updated**: December 2024  
**Status**: Production Ready ✅
