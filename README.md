# 🔥 FoodRush — Food Delivery Web App

A **production-grade, full-featured food delivery web application** built with pure HTML, CSS, and JavaScript. Inspired by Swiggy and Zomato, FoodRush delivers a modern, dark-themed UI with a complete ordering flow.

![FoodRush Preview](https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80)

---

## 🚀 Live Demo
> Open `index.html` in any modern browser — no build step required!

---

## ✨ Features

### 🛍️ Core Functionality
- **Full ordering flow** — Browse → Menu → Cart → Checkout → Confirmation
- **Add to cart** with quantity controls (increment/decrement)
- **Persistent cart** using `localStorage` — survives page refresh
- **Real-time cart count** badge on navbar
- **Coupon/promo code** input at checkout
- **Auto price calculation** — subtotal, delivery fee, taxes, total

### 🔐 Authentication
- **Register** new account (stored in localStorage)
- **Login/Logout** with session persistence
- **Password visibility toggle**
- Social login buttons (Google, Facebook — UI only)

### 🔍 Search & Discovery
- **Live search** with autocomplete suggestions
- **Category filtering** (Pizza, Burger, Sushi, Indian, etc.)
- **Filter chips** (Top Rated, Free Delivery, Fast Delivery, Veg)
- **Favorites** system with heart toggle

### 🗺️ Order Tracking
- **Live order tracking** animation on confirmation page
- 4-step progress: Placed → Confirmed → Preparing → Out for Delivery
- Auto-advances every 4 seconds

### 🎨 Design & UX
- **Dark theme** with fiery orange accent (`#FF3D00`)
- **Syne + DM Sans** font pairing for a premium feel
- **Smooth hover effects** on all interactive elements
- **Floating badges**, gradient offers, animated hero
- **Toast notifications** for user actions
- **Skeleton loading** states
- **Fully responsive** (mobile, tablet, desktop)
- **Sticky floating cart bar** on menu pages

---

## 📁 Project Structure

```
foodrush/
├── index.html          # 🏠 Home page
├── restaurants.html    # 🍽️ Restaurant listing
├── menu.html           # 📋 Restaurant menu (dynamic)
├── cart.html           # 🛒 Shopping cart
├── checkout.html       # 💳 Checkout form
├── confirmation.html   # ✅ Order confirmation + tracking
├── login.html          # 🔑 Sign in
├── register.html       # 📝 Create account
├── contact.html        # 💬 Contact & FAQ
├── css/
│   └── style.css       # Complete design system (1500+ lines)
└── js/
    ├── app.js          # All logic, data, and rendering
    └── components.js   # Shared navbar/footer components
```

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| **HTML5** | Semantic structure, 9 pages |
| **CSS3** | Custom design system, CSS variables, animations |
| **Vanilla JS** | All interactivity, localStorage, dynamic rendering |
| **Google Fonts** | Syne (display) + DM Sans (body) |
| **Unsplash API** | Food & restaurant images (via URL) |

---

## 📸 Pages Overview

| Page | Description |
|------|-------------|
| `index.html` | Hero, categories, offers banners, featured restaurants, trending dishes |
| `restaurants.html` | All restaurants with search + category + filter chips |
| `menu.html` | Dynamic menu page per restaurant with add/remove/quantity |
| `cart.html` | Full cart with quantity controls, coupon code, order summary |
| `checkout.html` | Address form, delivery instructions, payment methods, order total |
| `confirmation.html` | Animated success, order details, live 4-step order tracking |
| `login.html` | Sign in with email/password, Google/Facebook buttons |
| `register.html` | Create account with perks display |
| `contact.html` | Contact form, info cards, FAQ accordion |

---

## 🎨 Design System

```css
--primary: #FF3D00        /* FoodRush Red */
--secondary: #FFB300      /* Amber for ratings */
--accent: #00C896         /* Green for success/veg */
--dark: #0D0D0D           /* Background */
--font-display: 'Syne'    /* Headings */
--font-body: 'DM Sans'    /* Body text */
```

---

## 🏗️ How to Run

1. **Clone or download** this repository
2. **Open** `index.html` in Chrome, Firefox, or any modern browser
3. No server needed — runs entirely client-side!

```bash
git clone https://github.com/yourusername/foodrush.git
cd foodrush
open index.html
```

Or use VS Code Live Server for the best experience.

---

## 🔧 Customization

### Add a new restaurant
Edit the `RESTAURANTS` array in `js/app.js`:
```js
{
  id: 9, name: "Your Restaurant", cuisine: "Type",
  rating: 4.5, reviews: 500, deliveryTime: "25-35 min",
  deliveryFee: 0, minOrder: 199, priceRange: "₹200-500",
  badge: "🆕 New", img: "your-image-url", category: "pizza"
}
```

### Add menu items
Add to the `MENU_ITEMS` object using the restaurant ID as the key.

### Change theme colors
Update CSS variables in `:root {}` inside `css/style.css`.

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 1024px` | Full two-column hero, 3+ column grids |
| `768–1024px` | Single column hero, 2-column grids |
| `< 768px` | Mobile layout, hamburger menu |
| `< 480px` | Compact cards, stacked buttons |

---

## 🤝 Contributing

Pull requests welcome! For major changes, open an issue first.

---

## 📄 License

MIT © 2025 — Free to use for personal and commercial projects.

---

## 👨‍💻 Built With ❤️

Made to showcase full-stack frontend skills including:
- Component-based architecture (without a framework!)
- State management with localStorage
- Dynamic rendering and DOM manipulation
- Responsive design and mobile-first CSS
- Smooth animations and micro-interactions
- Clean, readable, well-structured code

**Perfect for resumes, portfolios, and GitHub showcases! 🚀**
