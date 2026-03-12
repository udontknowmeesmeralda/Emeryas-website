const products = [
  {
    id: 'p1',
    name: 'Luna Pearl Necklace',
    category: 'pearl',
    type: 'Necklaces',
    price: 129,
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    description:
      'A layered freshwater pearl necklace with gold clasp accents for an elegant day-to-evening look.',
  },
  {
    id: 'p2',
    name: 'Aurelia Bracelet',
    category: 'pearl',
    type: 'Bracelets',
    price: 89,
    image:
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80',
    description:
      'Hand-strung pearls paired with silver highlights, crafted for refined minimal styling.',
  },
  {
    id: 'p3',
    name: 'Serene Waist Chain',
    category: 'pearl',
    type: 'Waist Chains',
    price: 99,
    image:
      'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=900&q=80',
    description:
      'A delicate pearl waist chain designed to contour gracefully over dresses and resortwear.',
  },
  {
    id: 'p4',
    name: 'Ivory Anklet',
    category: 'pearl',
    type: 'Anklets',
    price: 59,
    image:
      'https://images.unsplash.com/photo-1603974372039-adc49044b6bd?auto=format&fit=crop&w=900&q=80',
    description:
      'Minimal handmade pearl anklet with adjustable clasp and subtle gold hardware.',
  },
  {
    id: 'c1',
    name: 'Soleil Crochet Crop Top',
    category: 'crochet',
    type: 'Crop Tops',
    price: 75,
    image:
      'https://images.unsplash.com/photo-1618244972963-dbad68f6d8f4?auto=format&fit=crop&w=900&q=80',
    description:
      'A breathable handmade crochet crop top in soft neutral tones for elevated summer style.',
  },
  {
    id: 'c2',
    name: 'Noir Crochet Cardigan',
    category: 'crochet',
    type: 'Cardigans',
    price: 145,
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    description:
      'Oversized black crochet cardigan with premium yarn and intricate openwork pattern.',
  },
  {
    id: 'c3',
    name: 'Pearl Stitch Shorts',
    category: 'crochet',
    type: 'Shorts',
    price: 82,
    image:
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
    description:
      'High-waisted handmade crochet shorts, lined for comfort and designed for chic leisure.',
  },
  {
    id: 'c4',
    name: 'Étoile Tote Bag',
    category: 'crochet',
    type: 'Tote Bags',
    price: 68,
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
    description:
      'Structured crochet tote with reinforced handles and soft metallic detailing.',
  },
  {
    id: 'c5',
    name: 'Silk Loop Scrunchies',
    category: 'crochet',
    type: 'Scrunchies',
    price: 28,
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    description:
      'Set of handmade crochet scrunchies in white, black, and champagne gold tones.',
  },
  {
    id: 'c6',
    name: 'Moonlight Leg Warmers',
    category: 'crochet',
    type: 'Leg Warmers',
    price: 56,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    description:
      'Soft handcrafted leg warmers with ribbed cuffs for a cozy-luxe silhouette.',
  },
];

const state = {
  cart: JSON.parse(localStorage.getItem('emeryas-cart') || '[]'),
};

const currency = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
});

function saveCart() {
  localStorage.setItem('emeryas-cart', JSON.stringify(state.cart));
}

function getProductById(id) {
  return products.find((product) => product.id === id);
}

function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function cartTotal() {
  return state.cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
}

function productCardTemplate(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-info">
        <p class="tagline">${product.type}</p>
        <h3>${product.name}</h3>
        <p class="price">${currency.format(product.price)}</p>
        <div class="product-actions">
          <a class="link-btn" href="product.html?id=${product.id}">View Detail</a>
          <button class="btn btn-primary" data-add="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const pearlContainer = document.getElementById('pearlProducts');
  const crochetContainer = document.getElementById('crochetProducts');
  const featuredContainer = document.getElementById('featuredProducts');

  if (pearlContainer) {
    pearlContainer.innerHTML = products
      .filter((product) => product.category === 'pearl')
      .map(productCardTemplate)
      .join('');
  }

  if (crochetContainer) {
    crochetContainer.innerHTML = products
      .filter((product) => product.category === 'crochet')
      .map(productCardTemplate)
      .join('');
  }

  if (featuredContainer) {
    featuredContainer.innerHTML = products.slice(0, 4).map(productCardTemplate).join('');
  }

  document.querySelectorAll('[data-add]').forEach((button) => {
    button.addEventListener('click', () => addToCart(button.dataset.add));
  });
}

function renderProductDetail() {
  const detailContainer = document.getElementById('productDetail');
  if (!detailContainer) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = getProductById(id) || products[0];

  detailContainer.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div>
      <p class="tagline">${product.category} / ${product.type}</p>
      <h1>${product.name}</h1>
      <p class="price">${currency.format(product.price)}</p>
      <div class="meta">
        <span>Handmade</span>
        <span>Luxury</span>
        <span>Small Batch</span>
      </div>
      <p>${product.description}</p>
      <button class="btn btn-primary" id="detailAddCart">Add to Cart</button>
    </div>
  `;

  const addButton = document.getElementById('detailAddCart');
  if (addButton) {
    addButton.addEventListener('click', () => addToCart(product.id));
  }
}

function renderCart() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotalElement = document.getElementById('cartTotal');

  if (!cartItems || !cartCount || !cartTotalElement) {
    return;
  }

  const count = state.cart.reduce((total, item) => total + item.qty, 0);
  cartCount.textContent = count;

  if (state.cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    cartItems.innerHTML = state.cart
      .map((item) => {
        const product = getProductById(item.id);
        if (!product) {
          return '';
        }
        return `
          <article class="cart-item">
            <h4>${product.name}</h4>
            <p>${currency.format(product.price)} × ${item.qty}</p>
            <button class="link-btn" data-remove="${item.id}">Remove</button>
          </article>
        `;
      })
      .join('');
  }

  cartTotalElement.textContent = currency.format(cartTotal());

  document.querySelectorAll('[data-remove]').forEach((button) => {
    button.addEventListener('click', () => removeFromCart(button.dataset.remove));
  });
}

function setupCartPanel() {
  const panel = document.getElementById('cartPanel');
  const openButton = document.getElementById('cartToggle');
  const closeButton = document.getElementById('closeCart');

  if (!panel || !openButton || !closeButton) {
    return;
  }

  openButton.addEventListener('click', () => {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
  });

  closeButton.addEventListener('click', () => {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  });
}

function setupMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (!menuToggle || !navLinks) {
    return;
  }

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

function setYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

renderProducts();
renderProductDetail();
renderCart();
setupCartPanel();
setupMobileMenu();
setYear();
