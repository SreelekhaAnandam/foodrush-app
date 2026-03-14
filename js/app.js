// ===== FOODRUSH - MAIN APP JS =====

// ===== DATA =====
const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'burger', name: 'Burgers', icon: '🍔' },
  { id: 'sushi', name: 'Sushi', icon: '🍣' },
  { id: 'pasta', name: 'Pasta', icon: '🍝' },
  { id: 'dessert', name: 'Desserts', icon: '🍰' },
  { id: 'drinks', name: 'Drinks', icon: '🥤' },
  { id: 'chinese', name: 'Chinese', icon: '🥡' },
  { id: 'indian', name: 'Indian', icon: '🍛' },
  { id: 'healthy', name: 'Healthy', icon: '🥗' },
];

const RESTAURANTS = [
  {
    id: 1, name: "Pizzeria Inferno", cuisine: "Italian • Pizza • Pasta",
    rating: 4.8, reviews: 2400, deliveryTime: "25-35 min", deliveryFee: 0,
    minOrder: 199, priceRange: "₹200-600", badge: "⚡ Fast", badgeType: "green",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    category: "pizza", featured: true, favorite: false
  },
  {
    id: 2, name: "Burger Republic", cuisine: "American • Burgers • Shakes",
    rating: 4.6, reviews: 1890, deliveryTime: "20-30 min", deliveryFee: 29,
    minOrder: 149, priceRange: "₹150-400", badge: "🔥 Trending", badgeType: "",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    category: "burger", featured: true, favorite: false
  },
  {
    id: 3, name: "Sakura Sushi Bar", cuisine: "Japanese • Sushi • Ramen",
    rating: 4.9, reviews: 3200, deliveryTime: "35-45 min", deliveryFee: 49,
    minOrder: 299, priceRange: "₹300-800", badge: "⭐ Top Rated", badgeType: "",
    img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80",
    category: "sushi", featured: false, favorite: false
  },
  {
    id: 4, name: "Spice Garden", cuisine: "Indian • Curry • Biryani",
    rating: 4.7, reviews: 4100, deliveryTime: "30-40 min", deliveryFee: 0,
    minOrder: 199, priceRange: "₹150-500", badge: "🌶️ Spicy", badgeType: "",
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    category: "indian", featured: true, favorite: false
  },
  {
    id: 5, name: "The Dessert Lab", cuisine: "Desserts • Cakes • Ice Cream",
    rating: 4.5, reviews: 1200, deliveryTime: "20-30 min", deliveryFee: 19,
    minOrder: 99, priceRange: "₹100-350", badge: "🍰 Sweet", badgeType: "green",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
    category: "dessert", featured: false, favorite: false
  },
  {
    id: 6, name: "Dragon Palace", cuisine: "Chinese • Noodles • Dim Sum",
    rating: 4.4, reviews: 980, deliveryTime: "25-35 min", deliveryFee: 29,
    minOrder: 199, priceRange: "₹200-500", badge: "🥢 New", badgeType: "",
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80",
    category: "chinese", featured: false, favorite: false
  },
  {
    id: 7, name: "Green Bowl Co.", cuisine: "Healthy • Salads • Smoothies",
    rating: 4.6, reviews: 760, deliveryTime: "20-25 min", deliveryFee: 0,
    minOrder: 149, priceRange: "₹150-400", badge: "🥗 Healthy", badgeType: "green",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    category: "healthy", featured: false, favorite: false
  },
  {
    id: 8, name: "Pasta Paradiso", cuisine: "Italian • Pasta • Risotto",
    rating: 4.7, reviews: 1560, deliveryTime: "30-40 min", deliveryFee: 39,
    minOrder: 249, priceRange: "₹250-600", badge: "🍝 Classic", badgeType: "",
    img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80",
    category: "pasta", featured: false, favorite: false
  }
];

const MENU_ITEMS = {
  1: [
    { id: 101, name: "Margherita Pizza", desc: "San Marzano tomatoes, fresh mozzarella, basil, olive oil", price: 299, originalPrice: 349, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", veg: true, bestseller: true, rating: 4.8, ratingCount: 892 },
    { id: 102, name: "Pepperoni Inferno", desc: "Spicy pepperoni, jalapeños, chili flakes, mozzarella", price: 399, originalPrice: null, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80", veg: false, bestseller: false, rating: 4.7, ratingCount: 643 },
    { id: 103, name: "Truffle Mushroom", desc: "Black truffle paste, cremini mushrooms, ricotta, arugula", price: 449, originalPrice: 499, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80", veg: true, bestseller: false, rating: 4.9, ratingCount: 420 },
    { id: 104, name: "Spaghetti Carbonara", desc: "Guanciale, egg yolk, pecorino romano, black pepper", price: 349, originalPrice: null, img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80", veg: false, bestseller: true, rating: 4.8, ratingCount: 310 },
  ],
  2: [
    { id: 201, name: "Classic Smash Burger", desc: "Double smashed patties, American cheese, special sauce, pickles", price: 249, originalPrice: 299, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", veg: false, bestseller: true, rating: 4.8, ratingCount: 1240 },
    { id: 202, name: "Veggie Supreme", desc: "Black bean patty, avocado, roasted peppers, vegan mayo", price: 229, originalPrice: null, img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80", veg: true, bestseller: false, rating: 4.5, ratingCount: 430 },
    { id: 203, name: "BBQ Bacon Tower", desc: "Triple beef patty, streaky bacon, BBQ sauce, crispy onions", price: 349, originalPrice: 399, img: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=400&q=80", veg: false, bestseller: false, rating: 4.7, ratingCount: 780 },
    { id: 204, name: "Loaded Fries", desc: "Crispy fries, cheddar sauce, jalapeños, sour cream", price: 149, originalPrice: null, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80", veg: true, bestseller: true, rating: 4.6, ratingCount: 950 },
  ],
  3: [
    { id: 301, name: "Salmon Nigiri (8pc)", desc: "Fresh Atlantic salmon over seasoned sushi rice", price: 499, originalPrice: null, img: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80", veg: false, bestseller: true, rating: 4.9, ratingCount: 680 },
    { id: 302, name: "Dragon Roll", desc: "Shrimp tempura, cucumber, avocado, tobiko, eel sauce", price: 549, originalPrice: 599, img: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80", veg: false, bestseller: false, rating: 4.8, ratingCount: 430 },
    { id: 303, name: "Spicy Tuna Roll", desc: "Fresh tuna, sriracha mayo, cucumber, sesame", price: 449, originalPrice: null, img: "https://images.unsplash.com/photo-1617196034199-9ff5f83cd9d3?w=400&q=80", veg: false, bestseller: false, rating: 4.7, ratingCount: 320 },
    { id: 304, name: "Edamame & Miso Soup", desc: "Steamed edamame with sea salt, traditional miso with tofu", price: 199, originalPrice: null, img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80", veg: true, bestseller: false, rating: 4.5, ratingCount: 210 },
  ],
  4: [
    { id: 401, name: "Chicken Biryani", desc: "Fragrant basmati rice, tender chicken, aromatic spices, fried onions", price: 299, originalPrice: 349, img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80", veg: false, bestseller: true, rating: 4.9, ratingCount: 2100 },
    { id: 402, name: "Paneer Butter Masala", desc: "Soft paneer in rich tomato-cashew gravy, butter, fenugreek", price: 249, originalPrice: null, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80", veg: true, bestseller: true, rating: 4.8, ratingCount: 1650 },
    { id: 403, name: "Garlic Naan (4pc)", desc: "Oven-fresh naan with garlic butter and coriander", price: 99, originalPrice: null, img: "https://images.unsplash.com/photo-1606502279186-b3f4e22abb5d?w=400&q=80", veg: true, bestseller: false, rating: 4.7, ratingCount: 880 },
    { id: 404, name: "Dal Makhani", desc: "Slow-cooked black lentils, butter, cream, tomatoes", price: 199, originalPrice: null, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80", veg: true, bestseller: false, rating: 4.6, ratingCount: 760 },
  ],
  5: [
    { id: 501, name: "Chocolate Lava Cake", desc: "Warm dark chocolate cake, molten center, vanilla ice cream", price: 199, originalPrice: 249, img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80", veg: true, bestseller: true, rating: 4.9, ratingCount: 543 },
    { id: 502, name: "Mango Cheesecake", desc: "Creamy cheesecake, fresh mango coulis, graham cracker crust", price: 179, originalPrice: null, img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80", veg: true, bestseller: false, rating: 4.7, ratingCount: 320 },
    { id: 503, name: "Tiramisu", desc: "Classic Italian dessert, espresso-soaked ladyfingers, mascarpone", price: 189, originalPrice: 219, img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80", veg: true, bestseller: false, rating: 4.8, ratingCount: 410 },
    { id: 504, name: "Waffles & Ice Cream", desc: "Belgian waffles, three scoops ice cream, maple syrup, berries", price: 229, originalPrice: null, img: "https://images.unsplash.com/photo-1568051243851-f9b136146e97?w=400&q=80", veg: true, bestseller: true, rating: 4.6, ratingCount: 620 },
  ],
  6: [
    { id: 601, name: "Kung Pao Chicken", desc: "Tender chicken, peanuts, chili peppers, Sichuan sauce", price: 299, originalPrice: 349, img: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80", veg: false, bestseller: true, rating: 4.6, ratingCount: 430 },
    { id: 602, name: "Dim Sum Basket", desc: "Assorted steamed dumplings - pork, shrimp, vegetable (12pc)", price: 349, originalPrice: null, img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80", veg: false, bestseller: false, rating: 4.5, ratingCount: 280 },
    { id: 603, name: "Veggie Noodles", desc: "Stir-fried rice noodles, seasonal vegetables, soy sauce, sesame", price: 219, originalPrice: null, img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80", veg: true, bestseller: false, rating: 4.4, ratingCount: 190 },
    { id: 604, name: "Spring Rolls (6pc)", desc: "Crispy fried rolls, mixed vegetables, glass noodles, hoisin sauce", price: 169, originalPrice: 199, img: "https://images.unsplash.com/photo-1606502279186-b3f4e22abb5d?w=400&q=80", veg: true, bestseller: false, rating: 4.5, ratingCount: 340 },
  ],
  7: [
    { id: 701, name: "Superfood Salad", desc: "Kale, quinoa, roasted sweet potato, avocado, tahini dressing", price: 249, originalPrice: null, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80", veg: true, bestseller: true, rating: 4.7, ratingCount: 290 },
    { id: 702, name: "Green Goddess Bowl", desc: "Brown rice, edamame, cucumber, spinach, miso-ginger dressing", price: 269, originalPrice: 299, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80", veg: true, bestseller: false, rating: 4.6, ratingCount: 210 },
    { id: 703, name: "Acai Smoothie Bowl", desc: "Acai blend, banana, granola, mixed berries, honey, chia seeds", price: 229, originalPrice: null, img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80", veg: true, bestseller: true, rating: 4.8, ratingCount: 380 },
    { id: 704, name: "Protein Power Wrap", desc: "Grilled chicken, hummus, roasted veggies, feta, whole wheat wrap", price: 259, originalPrice: 299, img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80", veg: false, bestseller: false, rating: 4.5, ratingCount: 170 },
  ],
  8: [
    { id: 801, name: "Cacio e Pepe", desc: "Spaghetti, Pecorino Romano, black pepper — the Roman classic", price: 329, originalPrice: null, img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80", veg: true, bestseller: true, rating: 4.9, ratingCount: 640 },
    { id: 802, name: "Seafood Linguine", desc: "Shrimp, mussels, clams, white wine, garlic, cherry tomatoes", price: 449, originalPrice: 499, img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80", veg: false, bestseller: false, rating: 4.7, ratingCount: 380 },
    { id: 803, name: "Mushroom Risotto", desc: "Arborio rice, porcini mushrooms, parmesan, white truffle oil", price: 349, originalPrice: null, img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80", veg: true, bestseller: true, rating: 4.8, ratingCount: 510 },
    { id: 804, name: "Garlic Bread (4pc)", desc: "Ciabatta, roasted garlic butter, fresh herbs, parmesan", price: 119, originalPrice: 149, img: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400&q=80", veg: true, bestseller: false, rating: 4.5, ratingCount: 420 },
  ],
};

const OFFERS = [
  { title: "60% OFF up to ₹120", subtitle: "On your first 5 orders", code: "WELCOME60", emoji: "🎉", style: "offer-card-1" },
  { title: "FREE Delivery", subtitle: "All orders above ₹299 today", code: "FREEDEL", emoji: "🚴", style: "offer-card-2" },
  { title: "Buy 1 Get 1 Free", subtitle: "On selected desserts", code: "BOGO50", emoji: "🍰", style: "offer-card-3" },
];

// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('foodrush_cart')) || [];
let favorites = JSON.parse(localStorage.getItem('foodrush_favorites')) || [];
let currentUser = JSON.parse(localStorage.getItem('foodrush_user')) || null;
let activeCategory = 'all';
let searchQuery = '';

function saveCart() {
  localStorage.setItem('foodrush_cart', JSON.stringify(cart));
  updateCartUI();
}

function saveFavorites() {
  localStorage.setItem('foodrush_favorites', JSON.stringify(favorites));
}

// ===== CART OPERATIONS =====
function addToCart(item, restaurantId, restaurantName) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1, restaurantId, restaurantName });
  }
  saveCart();
  showToast('Added to cart! 🛒', item.name, 'success');
}

function removeFromCart(itemId) {
  const idx = cart.findIndex(c => c.id === itemId);
  if (idx !== -1) {
    cart.splice(idx, 1);
    saveCart();
    showToast('Removed from cart', '', 'info');
  }
}

function updateQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(itemId);
    return;
  }
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

// ===== UPDATE CART UI =====
function updateCartUI() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('hidden', count === 0);
  });
  const cartPage = document.getElementById('cartPage');
  if (cartPage) renderCartPage();
  updateQuantityControls();
}

function updateQuantityControls() {
  document.querySelectorAll('[data-item-id]').forEach(el => {
    const id = parseInt(el.dataset.itemId);
    const cartItem = cart.find(c => c.id === id);
    const wrapper = el.closest('.food-footer') || el.closest('.cart-item-actions');
    if (!wrapper) return;
    const addBtn = wrapper.querySelector('.add-to-cart-btn');
    const qtyCtrl = wrapper.querySelector('.quantity-control');
    if (addBtn && qtyCtrl) {
      if (cartItem) {
        addBtn.style.display = 'none';
        qtyCtrl.style.display = 'flex';
        qtyCtrl.querySelector('.qty-display').textContent = cartItem.qty;
      } else {
        addBtn.style.display = 'flex';
        qtyCtrl.style.display = 'none';
      }
    }
  });
}

// ===== FAVORITES =====
function toggleFavorite(restaurantId) {
  const idx = favorites.indexOf(restaurantId);
  if (idx === -1) {
    favorites.push(restaurantId);
    showToast('Added to favorites ❤️', '', 'success');
  } else {
    favorites.splice(idx, 1);
    showToast('Removed from favorites', '', 'info');
  }
  saveFavorites();
  document.querySelectorAll(`[data-fav-id="${restaurantId}"]`).forEach(btn => {
    btn.classList.toggle('active', favorites.includes(restaurantId));
    btn.innerHTML = favorites.includes(restaurantId) ? '❤️' : '🤍';
  });
}

// ===== TOAST =====
function showToast(title, msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <div class="toast-text">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
    </div>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3100);
}

// ===== NAVBAR =====
function initNavbar() {
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
  });
  const ham = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (ham && mobileMenu) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === currentPath) a.classList.add('active');
  });
}

// ===== CATEGORIES =====
function renderCategories(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card ${activeCategory === cat.id ? 'active' : ''}" onclick="filterByCategory('${cat.id}')">
      <span class="category-icon">${cat.icon}</span>
      <span class="category-name">${cat.name}</span>
    </div>`).join('');
}

function filterByCategory(catId) {
  activeCategory = catId;
  renderCategories('categoriesGrid');
  renderRestaurants('restaurantsGrid');
}

// ===== RESTAURANTS =====
function renderRestaurants(containerId, query = '') {
  const el = document.getElementById(containerId);
  if (!el) return;
  let list = [...RESTAURANTS];
  if (activeCategory !== 'all') list = list.filter(r => r.category === activeCategory);
  if (query) list = list.filter(r =>
    r.name.toLowerCase().includes(query.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(query.toLowerCase())
  );
  if (!list.length) {
    el.innerHTML = `<div class="no-results"><div class="no-results-icon">🔍</div><h3>No restaurants found</h3><p>Try a different category or search term</p></div>`;
    return;
  }
  el.innerHTML = list.map(r => renderRestaurantCard(r)).join('');
}

function renderRestaurantCard(r) {
  const isFav = favorites.includes(r.id);
  return `
    <a href="menu.html?id=${r.id}" class="restaurant-card">
      <div class="restaurant-img-wrapper">
        <img class="restaurant-img" src="${r.img}" alt="${r.name}" loading="lazy" onerror="this.style.background='var(--surface)'">
        ${r.badge ? `<span class="restaurant-badge ${r.badgeType}">${r.badge}</span>` : ''}
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${r.id}" onclick="event.preventDefault(); toggleFavorite(${r.id})">${isFav ? '❤️' : '🤍'}</button>
      </div>
      <div class="restaurant-info">
        <div class="restaurant-name">${r.name}</div>
        <div class="restaurant-cuisine">${r.cuisine}</div>
        <div class="restaurant-meta">
          <span class="meta-item rating"><span class="icon">⭐</span> ${r.rating} (${(r.reviews / 1000).toFixed(1)}k+)</span>
          <span class="meta-item"><span class="icon">🕐</span> ${r.deliveryTime}</span>
          <span class="meta-item"><span class="icon">📦</span> Min ₹${r.minOrder}</span>
        </div>
      </div>
      <div class="restaurant-footer">
        <span class="price-range">${r.priceRange}</span>
        <span class="delivery-free">${r.deliveryFee === 0 ? '🆓 Free Delivery' : `₹${r.deliveryFee} Delivery`}</span>
      </div>
    </a>`;
}

// ===== OFFERS =====
function renderOffers(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = OFFERS.map(o => `
    <div class="offer-card ${o.style}" onclick="copyCode('${o.code}')">
      <div>
        <div class="offer-title">${o.title}</div>
        <div class="offer-subtitle">${o.subtitle}</div>
      </div>
      <div class="offer-code" title="Click to copy">USE: ${o.code}</div>
      <div class="offer-emoji">${o.emoji}</div>
    </div>`).join('');
}

function copyCode(code) {
  navigator.clipboard.writeText(code).then(() => {
    showToast(`Code "${code}" copied!`, 'Paste it at checkout', 'success');
  });
}

// ===== MENU PAGE =====
function renderMenuPage() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const restaurant = RESTAURANTS.find(r => r.id === id);
  if (!restaurant) { window.location.href = 'restaurants.html'; return; }

  document.title = `${restaurant.name} | FoodRush`;
  const header = document.getElementById('restaurantHeader');
  if (header) {
    header.innerHTML = `
      <div class="restaurant-hero" style="background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(13,13,13,1) 100%), url('${restaurant.img}') center/cover; min-height: 300px; display:flex; align-items:flex-end; padding: 40px 5%; padding-top: 90px;">
        <div>
          <div class="page-breadcrumb" style="margin-bottom:16px"><a href="index.html">Home</a> <span>›</span> <a href="restaurants.html">Restaurants</a> <span>›</span> ${restaurant.name}</div>
          <h1 style="font-size:2.4rem; margin-bottom:8px">${restaurant.name}</h1>
          <p style="color:var(--text-muted); margin-bottom:16px">${restaurant.cuisine}</p>
          <div class="restaurant-meta">
            <span class="meta-item rating"><span class="icon">⭐</span> ${restaurant.rating} (${restaurant.reviews.toLocaleString()} ratings)</span>
            <span class="meta-item"><span class="icon">🕐</span> ${restaurant.deliveryTime}</span>
            <span class="meta-item"><span class="icon">🚚</span> ${restaurant.deliveryFee === 0 ? 'Free Delivery' : `₹${restaurant.deliveryFee} delivery`}</span>
            <span class="meta-item"><span class="icon">📦</span> Min order ₹${restaurant.minOrder}</span>
          </div>
        </div>
      </div>`;
  }
  const menuEl = document.getElementById('menuItems');
  if (menuEl) {
    const items = MENU_ITEMS[id] || [];
    menuEl.innerHTML = items.map(item => renderFoodCard(item, id, restaurant.name)).join('');
    updateQuantityControls();
  }
}

function renderFoodCard(item, restaurantId, restaurantName) {
  const cartItem = cart.find(c => c.id === item.id);
  const qty = cartItem ? cartItem.qty : 0;
  return `
    <div class="food-card" id="foodCard${item.id}">
      <div class="food-img-wrapper">
        <img class="food-img" src="${item.img}" alt="${item.name}" loading="lazy">
        <div class="food-veg-badge ${item.veg ? '' : 'non-veg'}"></div>
        ${item.bestseller ? '<span class="food-bestseller">Bestseller</span>' : ''}
      </div>
      <div class="food-info">
        <div class="food-rating"><span class="star">★</span> ${item.rating} (${item.ratingCount})</div>
        <div class="food-name">${item.name}</div>
        <div class="food-desc">${item.desc}</div>
        <div class="food-footer">
          <div class="food-price">
            ₹${item.price}
            ${item.originalPrice ? `<span class="original">₹${item.originalPrice}</span>` : ''}
          </div>
          <div data-item-id="${item.id}">
            <button class="add-to-cart-btn" ${qty > 0 ? 'style="display:none"' : ''} onclick="addToCart(${JSON.stringify(JSON.stringify(item))}, ${restaurantId}, '${restaurantName}')">
              <span>+</span> Add
            </button>
            <div class="quantity-control" ${qty === 0 ? 'style="display:none"' : ''}>
              <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
              <span class="qty-display">${qty}</span>
              <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

// Fix: parse JSON properly
function addToCartFromCard(itemJson, restaurantId, restaurantName) {
  const item = JSON.parse(itemJson);
  addToCart(item, restaurantId, restaurantName);
}

// ===== CART PAGE =====
function renderCartPage() {
  const el = document.getElementById('cartPage');
  if (!el) return;
  if (cart.length === 0) {
    el.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p style="margin: 12px 0 28px">Add some delicious food to get started!</p>
        <a href="restaurants.html" class="btn btn-primary btn-lg">Browse Restaurants</a>
      </div>`;
    return;
  }
  const subtotal = getCartTotal();
  const deliveryFee = subtotal >= 299 ? 0 : 29;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;

  el.innerHTML = `
    <div class="cart-layout">
      <div>
        <h2 style="font-family:var(--font-display); margin-bottom:24px">Your Cart (${getCartCount()} items)</h2>
        <div class="cart-items-list">
          ${cart.map(item => `
            <div class="cart-item">
              <img class="cart-item-img" src="${item.img}" alt="${item.name}" onerror="this.style.background='var(--surface)'">
              <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-rest">${item.restaurantName}</div>
                <div class="cart-item-price">₹${item.price} each</div>
              </div>
              <div class="cart-item-actions">
                <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                <div class="quantity-control">
                  <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                  <span class="qty-display">${item.qty}</span>
                  <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
                <div style="font-weight:700; font-size:0.95rem">₹${item.price * item.qty}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>
      <div class="order-summary">
        <div class="summary-title">Order Summary</div>
        <div class="coupon-input">
          <input type="text" class="coupon-field" id="couponField" placeholder="Enter promo code">
          <button class="btn btn-outline btn-sm" onclick="applyCoupon()">Apply</button>
        </div>
        <div class="summary-items">
          <div class="summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
          <div class="summary-row"><span>Delivery fee</span><span class="${deliveryFee === 0 ? 'highlight' : ''}">${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
          <div class="summary-row"><span>Taxes & charges</span><span>₹${taxes}</span></div>
          <div class="summary-row total"><span>Total</span><span>₹${total}</span></div>
        </div>
        <a href="checkout.html" class="btn btn-primary btn-full btn-lg">Proceed to Checkout →</a>
        <a href="restaurants.html" class="btn btn-secondary btn-full mt-4">Continue Shopping</a>
      </div>
    </div>`;
}

function applyCoupon() {
  const code = document.getElementById('couponField')?.value.trim().toUpperCase();
  if (!code) return;
  const validCodes = { 'WELCOME60': '60% off applied!', 'FREEDEL': 'Free delivery applied!', 'BOGO50': '50% off desserts!' };
  if (validCodes[code]) {
    showToast(`Coupon "${code}" applied!`, validCodes[code], 'success');
  } else {
    showToast('Invalid coupon code', 'Please check and try again', 'error');
  }
}

// ===== CHECKOUT PAGE =====
function initCheckoutPage() {
  const el = document.getElementById('checkoutSummary');
  if (!el) return;
  const subtotal = getCartTotal();
  const deliveryFee = subtotal >= 299 ? 0 : 29;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;
  el.innerHTML = `
    <div class="summary-title">Order Summary</div>
    <div class="summary-items">
      ${cart.map(item => `<div class="summary-row"><span>${item.name} ×${item.qty}</span><span>₹${item.price * item.qty}</span></div>`).join('')}
    </div>
    <div class="summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
    <div class="summary-row"><span>Delivery</span><span class="${deliveryFee === 0 ? 'highlight' : ''}">${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
    <div class="summary-row"><span>Taxes</span><span>₹${taxes}</span></div>
    <div class="summary-row total"><span>Total</span><span>₹${total}</span></div>
    <button class="btn btn-primary btn-full btn-lg mt-4" onclick="placeOrder()">Place Order 🎉</button>`;
  
  // Payment options
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });
}

function placeOrder() {
  const name = document.getElementById('fullName')?.value;
  const phone = document.getElementById('phone')?.value;
  const address = document.getElementById('address')?.value;
  if (!name || !phone || !address) {
    showToast('Please fill all required fields', '', 'error');
    return;
  }
  const orderId = 'FR' + Date.now().toString().slice(-6);
  const total = getCartTotal() + 29 + Math.round(getCartTotal() * 0.05);
  localStorage.setItem('foodrush_order', JSON.stringify({ orderId, total, name, address, items: cart }));
  clearCart();
  window.location.href = 'confirmation.html';
}

// ===== ORDER CONFIRMATION =====
function initConfirmPage() {
  const order = JSON.parse(localStorage.getItem('foodrush_order'));
  if (!order) return;
  const el = document.getElementById('confirmDetails');
  if (el) {
    el.innerHTML = `
      <div class="confirm-detail-row"><span class="label">Order ID</span><span class="value">#${order.orderId}</span></div>
      <div class="confirm-detail-row"><span class="label">Total Amount</span><span class="value">₹${order.total}</span></div>
      <div class="confirm-detail-row"><span class="label">Delivery To</span><span class="value">${order.name}</span></div>
      <div class="confirm-detail-row"><span class="label">Estimated Time</span><span class="value">35-45 minutes</span></div>`;
  }
  startOrderTracking();
}

function startOrderTracking() {
  const trackingSection = document.getElementById('trackingSection');
  if (!trackingSection) return;
  let step = 0;
  const steps = ['orderPlaced', 'confirmed', 'preparing', 'outForDelivery'];
  const labels = ['Order Placed', 'Restaurant Confirmed', 'Preparing your food', 'Out for Delivery'];
  const times = ['Just now', '2 min ago', '5 min ago', '25 min away'];
  const icons = ['✅', '📋', '👨‍🍳', '🚴'];

  function updateSteps() {
    const stepsHtml = steps.map((s, i) => `
      <div class="tracking-step ${i < step ? 'done' : i === step ? 'active' : ''}">
        <div class="step-icon">${icons[i]}</div>
        <div class="step-content">
          <div class="step-label">${labels[i]}</div>
          ${i <= step ? `<div class="step-time">${times[i]}</div>` : ''}
        </div>
      </div>`).join('');
    trackingSection.querySelector('.tracking-steps').innerHTML = stepsHtml;
  }
  trackingSection.innerHTML = `
    <div class="tracking-title">📍 Live Order Tracking</div>
    <div class="tracking-steps"></div>`;
  updateSteps();
  const interval = setInterval(() => {
    step++;
    updateSteps();
    if (step >= steps.length - 1) clearInterval(interval);
  }, 4000);
}

function toggleTracking() {
  const section = document.getElementById('trackingSection');
  if (section) {
    section.classList.toggle('visible');
    const btn = document.getElementById('trackBtn');
    if (btn) btn.textContent = section.classList.contains('visible') ? '▼ Hide Tracking' : '📍 Track Your Order';
  }
}

// ===== AUTH =====
function initLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;
    const users = JSON.parse(localStorage.getItem('foodrush_users') || '[]');
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
      localStorage.setItem('foodrush_user', JSON.stringify(user));
      showToast(`Welcome back, ${user.name}!`, '', 'success');
      setTimeout(() => window.location.href = 'index.html', 1200);
    } else {
      showToast('Invalid credentials', 'Check your email and password', 'error');
    }
  });
}

function initRegister() {
  const form = document.getElementById('registerForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;
    const confirm = document.getElementById('regConfirm').value;
    if (pass !== confirm) { showToast('Passwords do not match', '', 'error'); return; }
    if (pass.length < 6) { showToast('Password too short', 'Min 6 characters', 'error'); return; }
    const users = JSON.parse(localStorage.getItem('foodrush_users') || '[]');
    if (users.find(u => u.email === email)) { showToast('Email already registered', 'Try logging in', 'error'); return; }
    const user = { name, email, password: pass };
    users.push(user);
    localStorage.setItem('foodrush_users', JSON.stringify(users));
    localStorage.setItem('foodrush_user', JSON.stringify(user));
    showToast(`Welcome to FoodRush, ${name}!`, '', 'success');
    setTimeout(() => window.location.href = 'index.html', 1200);
  });
}

// ===== SEARCH =====
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  const suggestions = document.getElementById('searchSuggestions');
  if (!searchInput) return;
  const allItems = [
    ...RESTAURANTS.map(r => ({ type: 'restaurant', label: r.name, sub: r.cuisine, href: `menu.html?id=${r.id}`, icon: '🏪' })),
    ...Object.values(MENU_ITEMS).flat().map(item => ({ type: 'food', label: item.name, sub: `₹${item.price}`, href: '#', icon: '🍽️' }))
  ];
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    searchQuery = q;
    if (suggestions) {
      if (q.length < 2) { suggestions.classList.remove('visible'); return; }
      const matches = allItems.filter(item => item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)).slice(0, 6);
      if (!matches.length) { suggestions.classList.remove('visible'); return; }
      suggestions.innerHTML = matches.map(m => `
        <div class="suggestion-item" onclick="window.location.href='${m.href}'">
          <span class="icon">${m.icon}</span>
          <div><div style="font-weight:600;font-size:0.9rem">${m.label}</div><div style="font-size:0.78rem;color:var(--text-muted)">${m.sub}</div></div>
        </div>`).join('');
      suggestions.classList.add('visible');
    }
    if (document.getElementById('restaurantsGrid')) {
      renderRestaurants('restaurantsGrid', q);
    }
  });
  document.addEventListener('click', e => {
    if (suggestions && !searchInput.contains(e.target)) suggestions.classList.remove('visible');
  });
  const clearBtn = document.getElementById('searchClear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      if (suggestions) suggestions.classList.remove('visible');
      renderRestaurants('restaurantsGrid', '');
    });
  }
}

// ===== FILTER CHIPS =====
function initFilters() {
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      let list = [...RESTAURANTS];
      if (filter === 'rating') list.sort((a, b) => b.rating - a.rating);
      else if (filter === 'delivery') list.sort((a, b) => a.deliveryFee - b.deliveryFee);
      else if (filter === 'time') list.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
      else if (filter === 'veg') list = list.filter(r => ['healthy', 'dessert'].includes(r.category));
      renderRestaurantsFromList('restaurantsGrid', list);
    });
  });
}

function renderRestaurantsFromList(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = list.map(r => renderRestaurantCard(r)).join('');
}

// ===== CONTACT =====
function initContact() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent!', "We'll get back to you within 24 hours", 'success');
    form.reset();
  });
}

// ===== PASSWORD TOGGLE =====
function togglePassword(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.type = field.type === 'password' ? 'text' : 'password';
}

// ===== FADE IN ANIMATIONS =====
function initAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ===== HERO FOOD GRID =====
function renderHeroFoods() {
  const el = document.getElementById('heroFoods');
  if (!el) return;
  const foods = [
    { name: "Truffle Pizza", price: "₹449", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&q=80" },
    { name: "Smash Burger", price: "₹249", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80" },
    { name: "Salmon Nigiri", price: "₹499", img: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=300&q=80" },
    { name: "Biryani", price: "₹299", img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=300&q=80" },
  ];
  el.innerHTML = `
    <div class="hero-food-card featured">
      <img class="hero-food-img" src="${foods[0].img}" alt="${foods[0].name}">
      <div class="hero-food-info"><div class="hero-food-name">${foods[0].name}</div><div class="hero-food-price">${foods[0].price}</div></div>
    </div>
    ${foods.slice(1).map(f => `
    <div class="hero-food-card">
      <img class="hero-food-img" src="${f.img}" alt="${f.name}">
      <div class="hero-food-info"><div class="hero-food-name">${f.name}</div><div class="hero-food-price">${f.price}</div></div>
    </div>`).join('')}`;
}

// ===== FEATURED FOODS =====
function renderFeaturedFoods() {
  const el = document.getElementById('featuredFoods');
  if (!el) return;
  const featured = [
    ...MENU_ITEMS[1].slice(0, 2).map(i => ({...i, rid: 1, rname: 'Pizzeria Inferno'})),
    ...MENU_ITEMS[2].slice(0, 2).map(i => ({...i, rid: 2, rname: 'Burger Republic'})),
    ...MENU_ITEMS[4].slice(0, 2).map(i => ({...i, rid: 4, rname: 'Spice Garden'})),
    ...MENU_ITEMS[3].slice(0, 2).map(i => ({...i, rid: 3, rname: 'Sakura Sushi Bar'})),
  ];
  el.innerHTML = featured.map(item => renderFoodCard(item, item.rid, item.rname)).join('');
  updateQuantityControls();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSearch();
  initAnimations();
  updateCartUI();

  const page = document.body.dataset.page;
  if (page === 'home') {
    renderHeroFoods();
    renderCategories('categoriesGrid');
    renderRestaurants('restaurantsGrid');
    renderOffers('offersGrid');
    renderFeaturedFoods();
  } else if (page === 'restaurants') {
    renderCategories('categoriesGrid');
    renderRestaurants('restaurantsGrid');
    initFilters();
  } else if (page === 'menu') {
    renderMenuPage();
  } else if (page === 'cart') {
    renderCartPage();
  } else if (page === 'checkout') {
    initCheckoutPage();
  } else if (page === 'confirmation') {
    initConfirmPage();
  } else if (page === 'login') {
    initLogin();
  } else if (page === 'register') {
    initRegister();
  } else if (page === 'contact') {
    initContact();
  }
});
