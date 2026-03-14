// ===== SHARED COMPONENTS =====
function getNavbar() {
  return `
  <nav class="navbar" id="navbar">
    <a href="index.html" class="nav-logo">
      <div class="logo-icon">🔥</div>
      <span class="logo-text">Food<span>Rush</span></span>
    </a>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="restaurants.html">Restaurants</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <a href="cart.html" class="cart-btn" title="Cart">
        🛒
        <span class="cart-count hidden">0</span>
      </a>
      <a href="login.html" class="btn btn-primary btn-sm" id="authBtn">Sign In</a>
    </div>
    <button class="hamburger" id="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="mobile-menu" id="mobileMenu">
    <a href="index.html">🏠 Home</a>
    <a href="restaurants.html">🍽️ Restaurants</a>
    <a href="cart.html">🛒 Cart</a>
    <a href="contact.html">📞 Contact</a>
    <a href="login.html">👤 Sign In</a>
  </div>`;
}

function getFooter() {
  return `
  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo" style="margin-bottom:0">
          <div class="logo-icon">🔥</div>
          <span class="logo-text">Food<span>Rush</span></span>
        </a>
        <p class="brand-desc">Delivering happiness to your doorstep. Fresh food from the best restaurants near you.</p>
        <div class="social-links">
          <a href="#" class="social-link" title="Instagram">📸</a>
          <a href="#" class="social-link" title="Twitter">🐦</a>
          <a href="#" class="social-link" title="Facebook">👍</a>
          <a href="#" class="social-link" title="YouTube">▶️</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul class="footer-links">
          <li><a href="#">About Us</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Press</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>For You</h4>
        <ul class="footer-links">
          <li><a href="restaurants.html">Restaurants</a></li>
          <li><a href="#">Offers</a></li>
          <li><a href="#">FoodRush Pro</a></li>
          <li><a href="contact.html">Help Center</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Legal</h4>
        <ul class="footer-links">
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Use</a></li>
          <li><a href="#">Cookie Policy</a></li>
          <li><a href="#">Refund Policy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2025 FoodRush. Made with ❤️ for food lovers.</span>
      <div class="app-badges">
        <a href="#" class="app-badge">📱 App Store</a>
        <a href="#" class="app-badge">🤖 Google Play</a>
      </div>
    </div>
  </footer>
  <div class="toast-container" id="toastContainer"></div>`;
}

// Update auth button
function updateAuthButton() {
  const user = JSON.parse(localStorage.getItem('foodrush_user'));
  const btn = document.getElementById('authBtn');
  if (btn && user) {
    btn.textContent = `👤 ${user.name.split(' ')[0]}`;
    btn.href = '#';
    btn.onclick = () => {
      if (confirm(`Logout, ${user.name}?`)) {
        localStorage.removeItem('foodrush_user');
        location.reload();
      }
    };
  }
}

document.addEventListener('DOMContentLoaded', updateAuthButton);
