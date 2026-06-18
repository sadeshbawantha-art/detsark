'use strict';

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 2900);
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50
    ? '0 4px 24px rgba(0,0,0,0.35)'
    : 'none';
});

/* ===== HAMBURGER / MOBILE MENU ===== */
const hamburger   = document.getElementById('hamburger');
const navLinks    = document.getElementById('nav-links');
const mobileOverlay = document.getElementById('mobileOverlay');

function closeMobileMenu() {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
  mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  mobileOverlay.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

mobileOverlay.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(l => l.classList.remove('active'));
      const target = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (target) target.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

/* ===== SEARCH ===== */
const searchToggle = document.getElementById('searchToggle');
const searchBar    = document.getElementById('searchBar');
const searchClose  = document.getElementById('searchClose');
const searchInput  = document.getElementById('searchInput');

searchToggle.addEventListener('click', () => {
  searchBar.classList.toggle('open');
  if (searchBar.classList.contains('open')) searchInput.focus();
});
searchClose.addEventListener('click', () => {
  searchBar.classList.remove('open');
  searchInput.value = '';
});

/* ===== HERO SLIDER ===== */
const slides   = document.querySelectorAll('.hero-slide');
const dots     = document.querySelectorAll('.dot');
const heroPrev = document.getElementById('heroPrev');
const heroNext = document.getElementById('heroNext');
let current = 0;
let autoSlide;

function goToSlide(index) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (index + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(current + 1), 5500);
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

heroNext.addEventListener('click', () => { goToSlide(current + 1); resetAutoSlide(); });
heroPrev.addEventListener('click', () => { goToSlide(current - 1); resetAutoSlide(); });
dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); resetAutoSlide(); }));

startAutoSlide();

/* ===== PRODUCT FILTER ===== */
const filterBtns    = document.querySelectorAll('.filter-btn');
const productCards  = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productCards.forEach(card => {
      const cats = card.dataset.category || '';
      const show = filter === 'all' || cats.split(' ').includes(filter);
      card.classList.toggle('hidden', !show);
      if (show) {
        card.style.animation = 'none';
        card.offsetHeight;
        card.style.animation = 'fadeIn 0.4s ease forwards';
      }
    });
  });
});

/* ===== CART ===== */
const cartState = { items: [] };

const cartSidebar  = document.getElementById('cartSidebar');
const cartOverlay  = document.getElementById('cartOverlay');
const cartToggle   = document.getElementById('cartToggle');
const closeCart    = document.getElementById('closeCart');
const cartCount    = document.getElementById('cartCount');
const cartItemCount = document.getElementById('cartItemCount');
const cartBody     = document.getElementById('cartBody');
const cartEmpty    = document.getElementById('cartEmpty');
const cartItemsEl  = document.getElementById('cartItems');
const cartFooter   = document.getElementById('cartFooter');
const cartTotalEl  = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCartBtn');

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCartFn() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartToggle.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartFn);
cartOverlay.addEventListener('click', closeCartFn);

const cartShopBtn = document.getElementById('cartShopBtn');
if (cartShopBtn) cartShopBtn.addEventListener('click', closeCartFn);

function renderCart() {
  const count = cartState.items.reduce((s, i) => s + i.qty, 0);
  const total = cartState.items.reduce((s, i) => s + i.price * i.qty, 0);

  cartCount.textContent = count;
  cartCount.classList.toggle('visible', count > 0);
  cartItemCount.textContent = `(${count})`;
  cartTotalEl.textContent = `Rs. ${total.toLocaleString()}`;

  const isEmpty = cartState.items.length === 0;
  cartEmpty.style.display  = isEmpty ? 'flex' : 'none';
  cartItemsEl.style.display = isEmpty ? 'none' : 'flex';
  cartFooter.style.display  = isEmpty ? 'none' : 'flex';

  cartItemsEl.innerHTML = cartState.items.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-img"><i class="fa fa-tshirt"></i></div>
      <div class="cart-item-info">
        <h5>${item.name}</h5>
        <span>Rs. ${item.price.toLocaleString()}</span>
        <div class="cart-item-controls">
          <button class="qty-btn qty-minus" data-id="${item.id}">&#8722;</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn qty-plus"  data-id="${item.id}">&#43;</button>
          <button class="remove-item" data-id="${item.id}" style="margin-left:auto"><i class="fa fa-trash"></i></button>
        </div>
      </div>
      <span class="cart-item-price">Rs. ${(item.price * item.qty).toLocaleString()}</span>
    </div>
  `).join('');

  cartItemsEl.querySelectorAll('.qty-minus').forEach(btn =>
    btn.addEventListener('click', () => adjustQty(btn.dataset.id, -1))
  );
  cartItemsEl.querySelectorAll('.qty-plus').forEach(btn =>
    btn.addEventListener('click', () => adjustQty(btn.dataset.id, 1))
  );
  cartItemsEl.querySelectorAll('.remove-item').forEach(btn =>
    btn.addEventListener('click', () => removeItem(btn.dataset.id))
  );
}

function addToCart(id, name, price) {
  const existing = cartState.items.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cartState.items.push({ id, name, price: parseFloat(price), qty: 1 });
  }
  renderCart();
  showToast(`"${name}" added to your bag`);
}

function adjustQty(id, delta) {
  const item = cartState.items.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cartState.items = cartState.items.filter(i => i.id !== id);
  renderCart();
}

function removeItem(id) {
  cartState.items = cartState.items.filter(i => i.id !== id);
  renderCart();
}

clearCartBtn.addEventListener('click', () => {
  cartState.items = [];
  renderCart();
});

document.querySelectorAll('.quick-add').forEach(btn => {
  btn.addEventListener('click', () => {
    addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price);
    openCart();
  });
});

/* ===== WISHLIST BUTTONS ===== */
document.querySelectorAll('.wish-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const icon = btn.querySelector('i');
    if (icon.classList.contains('far')) {
      icon.classList.replace('far', 'fas');
      btn.classList.add('active');
      showToast('Added to wishlist');
    } else {
      icon.classList.replace('fas', 'far');
      btn.classList.remove('active');
    }
  });
});

/* ===== TOAST ===== */
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
}

/* ===== NEWSLETTER ===== */
const newsletterForm    = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('emailInput').value;
  if (!email) return;
  newsletterForm.style.display = 'none';
  newsletterSuccess.classList.add('show');
  showToast('Welcome to Detsark! Check your inbox.');
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you soon.');
  contactForm.reset();
});

/* ===== SCROLL ANIMATIONS ===== */
const fadeTargets = document.querySelectorAll(
  '.product-card, .collection-card, .testimonial-card, .about-img-main, .about-img-accent, .about-stat-card, .contact-form, .value-item, .section-header'
);

fadeTargets.forEach(el => el.classList.add('fade-up'));

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

fadeTargets.forEach(el => fadeObserver.observe(el));

/* ===== TESTIMONIALS SCROLL (mobile) ===== */
const tPrev  = document.getElementById('tPrev');
const tNext  = document.getElementById('tNext');
const tTrack = document.getElementById('testimonialsTrack');

tPrev.addEventListener('click', () => {
  tTrack.scrollBy({ left: -360, behavior: 'smooth' });
});
tNext.addEventListener('click', () => {
  tTrack.scrollBy({ left: 360, behavior: 'smooth' });
});

/* ===== BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 20;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

/* init */
renderCart();
