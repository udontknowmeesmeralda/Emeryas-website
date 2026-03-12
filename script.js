const products = [
  {
    id: 'pj-necklace',
    name: 'Luna Pearl Necklace',
    category: 'pearl',
    type: 'Necklace',
    price: 55,
    image: 'images/pearl-necklace.svg',
    description: 'Hand-strung pearls with a soft gold clasp for elegant layering.',
  },
  {
    id: 'pj-bracelet',
    name: 'Opal Pearl Bracelet',
    category: 'pearl',
    type: 'Bracelet',
    price: 36,
    image: 'images/pearl-bracelet.svg',
    description: 'Minimal pearl bracelet with silver accent loops and adjustable fit.',
  },
  {
    id: 'pj-waist',
    name: 'Halo Waist Chain',
    category: 'pearl',
    type: 'Waist Chain',
    price: 40,
    image: 'images/pearl-waistchain.svg',
    description: 'Delicate handcrafted waist chain designed for luxury resort looks.',
  },
  {
    id: 'pj-anklet',
    name: 'Iris Pearl Anklet',
    category: 'pearl',
    type: 'Anklet',
    price: 30,
    image: 'images/pearl-anklet.svg',
    description: 'Classic pearl anklet with polished hardware for a clean finish.',
  },
  {
    id: 'cc-crop',
    name: 'Soleil Crochet Crop Top',
    category: 'crochet',
    type: 'Crop Top',
    price: 45,
    image: 'images/crochet-croptop.svg',
    description: 'Breathable handmade crop top in elegant neutral tones.',
  },
  {
    id: 'cc-cardigan',
    name: 'Noir Openwork Cardigan',
    category: 'crochet',
    type: 'Cardigan',
    price: 110,
    image: 'images/crochet-cardigan.svg',
    description: 'Premium longline cardigan with textured crochet detailing.',
  },
  {
    id: 'cc-shorts',
    name: 'Cloud Stitch Shorts',
    category: 'crochet',
    type: 'Shorts',
    price: 24,
    image: 'images/crochet-shorts.svg',
    description: 'Comfortable handmade shorts with soft lining for daily wear.',
  },
  {
    id: 'cc-tote',
    name: 'Étoile Crochet Tote',
    category: 'crochet',
    type: 'Tote Bag',
    price: 38,
    image: 'images/crochet-tote.svg',
    description: 'Structured tote with reinforced handles and luxury minimalist silhouette.',
  },
  {
    id: 'cc-scrunchie',
    name: 'Silk Loop Scrunchie Set',
    category: 'crochet',
    type: 'Scrunchies',
    price: 12,
    image: 'images/crochet-scrunchie.svg',
    description: 'Soft handcrafted scrunchies in black, white, and gold-inspired tones.',
  },
  {
    id: 'cc-warmers',
    name: 'Moonlight Warmers',
    category: 'crochet',
    type: 'Leg / Elbow Warmers',
    price: 30,
    image: 'images/crochet-warmers.svg',
    description: 'Multi-wear warmers designed to style as leg or elbow accessories.',
  },
  {
    id: 'cc-blanket',
    name: 'Auric Crochet Throw',
    category: 'crochet',
    type: 'Blanket / Tape',
    price: 120,
    image: 'images/crochet-blanket.svg',
    description: 'Statement handmade crochet blanket/tape piece for luxe interiors.',
  },
];

const appState = {
  cart: JSON.parse(localStorage.getItem('emeryas-cart') || '[]'),
};

const money = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
});

function byId(id) {
  return document.getElementById(id);
}

function getProduct(productId) {
  return products.find((product) => product.id === productId);
}

function saveCart() {
  localStorage.setItem('emeryas-cart', JSON.stringify(appState.cart));
}

function addToCart(productId) {
  const item = appState.cart.find((entry) => entry.id === productId);
  if (item) {
    item.qty += 1;
  } else {
    appState.cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  appState.cart = appState.cart.filter((entry) => entry.id !== productId);
  saveCart();
  renderCart();
}

function getCartTotal() {
  return appState.cart.reduce((total, item) => {
    const product = getProduct(item.id);
    if (!product) {
      return total;
    }
    return total + product.price * item.qty;
  }, 0);
}

function productCard(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-body">
        <p class="type-label">${product.type}</p>
        <h3>${product.name}</h3>
        <p class="price">${money.format(product.price)}</p>
        <div class="card-actions">
          <a class="link-btn" href="product.html?id=${product.id}">View Details</a>
          <button class="btn btn-gold" data-add="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function bindAddButtons() {
  document.querySelectorAll('[data-add]').forEach((button) => {
    button.addEventListener('click', () => {
      addToCart(button.dataset.add);
    });
  });
}

function renderHomeProducts() {
  const featured = byId('featuredProducts');
  if (!featured) {
    return;
  }

  featured.innerHTML = products.slice(0, 4).map(productCard).join('');
  bindAddButtons();
}

function renderProductLists() {
  const pearlRoot = byId('pearlProducts');
  const crochetRoot = byId('crochetProducts');

  if (!pearlRoot || !crochetRoot) {
    return;
  }

  pearlRoot.innerHTML = products
    .filter((product) => product.category === 'pearl')
    .map(productCard)
    .join('');

  crochetRoot.innerHTML = products
    .filter((product) => product.category === 'crochet')
    .map(productCard)
    .join('');

  bindAddButtons();
}

function renderProductDetail() {
  const root = byId('productDetail');
  if (!root) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = getProduct(productId) || products[0];

  root.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div>
      <p class="eyebrow">${product.category} / ${product.type}</p>
      <h1>${product.name}</h1>
      <p class="price">${money.format(product.price)}</p>
      <div class="meta">
        <span>Handmade</span>
        <span>Luxury</span>
        <span>Small Batch</span>
      </div>
      <p>${product.description}</p>
      <button class="btn btn-gold" id="detailAddButton">Add to Cart</button>
    </div>
  `;

  const addButton = byId('detailAddButton');
  if (addButton) {
    addButton.addEventListener('click', () => addToCart(product.id));
  }
}

function renderCart() {
  const list = byId('cartItems');
  const total = byId('cartTotal');
  const count = byId('cartCount');

  if (!list || !total || !count) {
    return;
  }

  const itemCount = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  count.textContent = String(itemCount);

  if (appState.cart.length === 0) {
    list.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    list.innerHTML = appState.cart
      .map((item) => {
        const product = getProduct(item.id);
        if (!product) {
          return '';
        }
        return `
          <article class="cart-item">
            <h4>${product.name}</h4>
            <p>${money.format(product.price)} × ${item.qty}</p>
            <button class="link-btn" data-remove="${item.id}">Remove</button>
          </article>
        `;
      })
      .join('');
  }

  total.textContent = money.format(getCartTotal());

  document.querySelectorAll('[data-remove]').forEach((button) => {
    button.addEventListener('click', () => removeFromCart(button.dataset.remove));
  });
}

function setupCartPanel() {
  const panel = byId('cartPanel');
  const open = byId('cartToggle');
  const close = byId('closeCart');

  if (!panel || !open || !close) {
    return;
  }

  open.addEventListener('click', () => {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
  });

  close.addEventListener('click', () => {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  });
}

function setupMobileMenu() {
  const toggle = byId('menuToggle');
  const nav = byId('navLinks');

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
}

function setFooterYear() {
  const year = byId('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

function initPage() {
  const page = document.body.dataset.page;

  if (page === 'home') {
    renderHomeProducts();
  }

  if (page === 'products') {
    renderProductLists();
  }

  if (page === 'product') {
    renderProductDetail();
  }

  renderCart();
  setupCartPanel();
  setupMobileMenu();
  setFooterYear();
}

initPage();
