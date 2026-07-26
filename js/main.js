/* ---------- Theme ---------- */
function initTheme(){
  const saved = localStorage.getItem("souqora_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  const toggle = document.getElementById("themeToggle");
  if (toggle) toggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("souqora_theme", next);
  });
}

/* ---------- Mobile nav ---------- */
function initNavToggle(){
  const btn = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (btn && links) btn.addEventListener("click", () => links.classList.toggle("open"));
}

/* ---------- Cart & Wishlist (localStorage) ---------- */
const CART_KEY = "souqora_cart";
const WISH_KEY = "souqora_wishlist";

function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateBadges(); }

function getWishlist(){ return JSON.parse(localStorage.getItem(WISH_KEY) || "[]"); }
function saveWishlist(list){ localStorage.setItem(WISH_KEY, JSON.stringify(list)); updateBadges(); }

function addToCart(productId, qty = 1){
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  showToast("Cart mein add ho gaya");
}

function removeFromCart(productId){
  saveCart(getCart().filter(i => i.id !== productId));
}

function updateCartQty(productId, qty){
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item){
    item.qty = qty;
    if (item.qty <= 0) return removeFromCart(productId);
  }
  saveCart(cart);
}

function toggleWishlist(productId){
  let list = getWishlist();
  if (list.includes(productId)){
    list = list.filter(i => i !== productId);
    showToast("Wishlist se hata diya");
  } else {
    list.push(productId);
    showToast("Wishlist mein save ho gaya");
  }
  saveWishlist(list);
  return list.includes(productId);
}

function updateBadges(){
  const cartCount = getCart().reduce((sum, i) => sum + i.qty, 0);
  const wishCount = getWishlist().length;
  document.querySelectorAll("[data-cart-badge]").forEach(el => {
    el.textContent = cartCount;
    el.style.display = cartCount > 0 ? "flex" : "none";
  });
  document.querySelectorAll("[data-wish-badge]").forEach(el => {
    el.textContent = wishCount;
    el.style.display = wishCount > 0 ? "flex" : "none";
  });
}

/* ---------- Toast ---------- */
function showToast(msg){
  let toast = document.getElementById("toast");
  if (!toast){
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- Form validation (generic) ---------- */
function validateField(field, rule){
  const input = field.querySelector("input, textarea, select");
  const value = input.value.trim();
  let valid = true;

  if (rule === "required" && value === "") valid = false;
  if (rule === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) valid = false;
  if (rule === "phone" && value !== "" && !/^[0-9+\-\s]{7,15}$/.test(value)) valid = false;
  if (rule === "minlength" && value.length < 10) valid = false;

  field.classList.toggle("invalid", !valid);
  return valid;
}

function initFormValidation(formId, rules){
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let allValid = true;
    Object.entries(rules).forEach(([fieldId, rule]) => {
      const field = document.getElementById(fieldId);
      if (!validateField(field, rule)) allValid = false;
    });
    if (allValid){
      form.reset();
      showToast("Message sent — we'll reply within a day");
    }
  });
}

/* ---------- Init on every page ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavToggle();
  updateBadges();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
