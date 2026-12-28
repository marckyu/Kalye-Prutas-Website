const CATEGORY_LABELS = {
  all: 'Lahat',
  'best-seller': 'Best Sellers',
  seasonal: 'Seasonal',
  sweet: 'Sweet',
  juice: 'Pang-juice',
};

const CATEGORIES = ['all', 'best-seller', 'seasonal', 'sweet', 'juice'];

const fruits = [
  {
    id: 'mangga',
    name: 'Manggang Carabao',
    tagline: 'Ang hari ng mga mangga — matamis at malambot.',
    image: 'fruits/mango.jpg',
    emoji: '🥭',
    categories: ['best-seller', 'sweet', 'seasonal'],
    bestSeller: true,
    badge: 'Best Seller',
    pricePerKg: 180,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 180 },
      { label: '1/2 Kilo', unit: 'kg', price: 95 },
      { label: 'Pack of 3', unit: 'pack', price: 250 },
    ],
    sweetness: 5,
    freshness: 5,
    notes: 'Bagong-pitas ngayong umaga. Sobrang matamis, hinog na hinog.',
  },
  {
    id: 'saging',
    name: 'Saging Lakatan',
    tagline: 'Masarap pang-almusal, pang-merienda, o pang-juice.',
    image: 'fruits/saging.jpg',
    emoji: '🍌',
    categories: ['best-seller', 'sweet'],
    bestSeller: true,
    badge: 'Laging Sold Out',
    soldOut: true,
    pricePerKg: 90,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 90 },
      { label: '1/2 Kilo', unit: 'kg', price: 48 },
      { label: 'Pack of 6', unit: 'pack', price: 120 },
    ],
    sweetness: 4,
    freshness: 4,
    notes: 'Hinog na hinog, tamang tamis. Ubos agad tuwing umaga!',
  },
  {
    id: 'pinya',
    name: 'Pinya Queen',
    tagline: 'Maasim-asim na matamis, perfect pang-juice.',
    image: 'fruits/pinya.jpg',
    emoji: '🍍',
    categories: ['juice', 'sweet', 'seasonal'],
    pricePerKg: 60,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 60 },
      { label: '1/2 Kilo', unit: 'kg', price: 32 },
      { label: 'Pack of 2', unit: 'pack', price: 110 },
    ],
    sweetness: 4,
    freshness: 5,
    notes: 'Bagong ani mula Quezon. Sobrang juicy at mabango.',
  },
  {
    id: 'pakwan',
    name: 'Pakwan (Watermelon)',
    tagline: 'Pang-refresh sa tirik na araw.',
    image: 'fruits/pakwan.jpg',
    emoji: '🍉',
    categories: ['juice', 'seasonal'],
    badge: 'Seasonal',
    pricePerKg: 35,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 35 },
      { label: '1/2 Kilo', unit: 'kg', price: 18 },
      { label: 'Buong Pakwan', unit: 'pack', price: 180 },
    ],
    sweetness: 4,
    freshness: 5,
    notes: 'Malamig at matamis — perfect pang-juice sa tanghali.',
  },
  {
    id: 'ubas',
    name: 'Ubas (Grapes)',
    tagline: 'Malalaking butil, matamis at makatas.',
    image: 'fruits/ubas.jpg',
    emoji: '🍇',
    categories: ['sweet'],
    pricePerKg: 220,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 220 },
      { label: '1/2 Kilo', unit: 'kg', price: 115 },
      { label: 'Pack of 2', unit: 'pack', price: 400 },
    ],
    sweetness: 5,
    freshness: 4,
    notes: 'Imported pero sariwa. Sobrang tamis, walang buto.',
  },
  {
    id: 'dalandan',
    name: 'Dalandan',
    tagline: 'Mabango at maasim-asim — pang-juice o pang-kain.',
    image: 'fruits/dalandan.jpg',
    emoji: '🍊',
    categories: ['juice', 'seasonal'],
    pricePerKg: 70,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 70 },
      { label: '1/2 Kilo', unit: 'kg', price: 38 },
      { label: 'Pack of 6', unit: 'pack', price: 100 },
    ],
    sweetness: 3,
    freshness: 5,
    notes: 'Bagong-pitas, sobrang mabango. Perfect pang-juice.',
  },
  {
    id: 'papaya',
    name: 'Papaya',
    tagline: 'Matamis at malambot, pampadami ng gatas.',
    image: 'fruits/papaya.jpg',
    emoji: '🟠',
    categories: ['sweet', 'seasonal'],
    pricePerKg: 45,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 45 },
      { label: '1/2 Kilo', unit: 'kg', price: 25 },
      { label: 'Buong Papaya', unit: 'pack', price: 80 },
    ],
    sweetness: 4,
    freshness: 4,
    notes: 'Hinog na hinog, tamang tamis. Mabango at malambot.',
  },
  {
    id: 'lansones',
    name: 'Lansones',
    tagline: 'Ang "random na tamis" ng tag-araw.',
    image: 'fruits/lansones.jpg',
    emoji: '🟤',
    categories: ['seasonal', 'sweet'],
    badge: 'Seasonal',
    pricePerKg: 120,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 120 },
      { label: '1/2 Kilo', unit: 'kg', price: 65 },
      { label: 'Pack of 20', unit: 'pack', price: 100 },
    ],
    sweetness: 5,
    freshness: 5,
    notes: 'Bagong ani mula Camiguin. Makatas at matamis.',
  },
  {
    id: 'bayabas',
    name: 'Bayabas (Guava)',
    tagline: 'Mabango at mataas sa Vitamin C.',
    image: 'fruits/bayabas.jpg',
    emoji: '🟢',
    categories: ['juice', 'seasonal'],
    pricePerKg: 50,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 50 },
      { label: '1/2 Kilo', unit: 'kg', price: 28 },
      { label: 'Pack of 4', unit: 'pack', price: 90 },
    ],
    sweetness: 3,
    freshness: 4,
    notes: 'Sariwa at mabango. Perfect pang-juice o pang-kain.',
  },
  {
    id: 'rambutan',
    name: 'Rambutan',
    tagline: 'Makatas at matamis, nakakatuwa ang kulay.',
    image: 'fruits/rambutan.jpg',
    emoji: '🔴',
    categories: ['seasonal', 'sweet'],
    pricePerKg: 110,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 110 },
      { label: '1/2 Kilo', unit: 'kg', price: 60 },
      { label: 'Pack of 15', unit: 'pack', price: 95 },
    ],
    sweetness: 4,
    freshness: 5,
    notes: 'Bagong ani, sobrang sariwa at makatas.',
  },
  {
    id: 'avocado',
    name: 'Avocado',
    tagline: 'Creamy at masustansya — pang-almusal o pang-sweet.',
    image: 'fruits/avocado.jpg',
    emoji: '🥑',
    categories: ['sweet'],
    pricePerKg: 140,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 140 },
      { label: '1/2 Kilo', unit: 'kg', price: 75 },
      { label: 'Pack of 2', unit: 'pack', price: 130 },
    ],
    sweetness: 4,
    freshness: 4,
    notes: 'Creamy at matamis. Perfect sa gatas o sa salad.',
  },
  {
    id: 'santol',
    name: 'Santol',
    tagline: 'Maasim-asim na may tamis — classic Pinoy.',
    image: 'fruits/santol.jpg',
    emoji: '🟡',
    categories: ['seasonal'],
    pricePerKg: 55,
    prices: [
      { label: '1 Kilo', unit: 'kg', price: 55 },
      { label: '1/2 Kilo', unit: 'kg', price: 30 },
      { label: 'Pack of 10', unit: 'pack', price: 70 },
    ],
    sweetness: 3,
    freshness: 4,
    notes: 'Bagong ani. Maasim-asim na perfect pang-kain.',
  },
];

const state = {
  category: 'all',
  search: '',
};

function createCard(fruit, index) {
  const card = document.createElement('button');
  card.className = 'card';
  card.style.animationDelay = `${Math.min(index * 40, 320)}ms`;
  card.setAttribute('aria-label', fruit.name);

  const media = document.createElement('div');
  media.className = 'card-media';

  const img = document.createElement('img');
  img.src = fruit.image;
  img.alt = fruit.name;
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const fb = media.querySelector('.emoji-fallback');
    if (fb) fb.style.display = 'flex';
  });

  const fallback = document.createElement('div');
  fallback.className = 'emoji-fallback';
  fallback.textContent = fruit.emoji;

  media.appendChild(img);
  media.appendChild(fallback);

  if (fruit.badge) {
    const badge = document.createElement('span');
    badge.className = 'badge' + (fruit.soldOut ? ' soldout' : '');
    badge.textContent = '🔥 ' + fruit.badge;
    media.appendChild(badge);
  }

  if (fruit.soldOut) {
    const overlay = document.createElement('div');
    overlay.className = 'soldout-overlay';
    const stamp = document.createElement('span');
    stamp.className = 'soldout-stamp';
    stamp.textContent = 'SOLD OUT';
    overlay.appendChild(stamp);
    media.appendChild(overlay);
  }

  const body = document.createElement('div');
  body.className = 'card-body';

  const head = document.createElement('div');
  head.className = 'card-head';

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = fruit.name;

  const sweet = document.createElement('span');
  sweet.className = 'card-sweet';
  sweet.textContent = '★ ' + fruit.sweetness + '.0';

  head.appendChild(title);
  head.appendChild(sweet);

  const tagline = document.createElement('p');
  tagline.className = 'card-tagline';
  tagline.textContent = fruit.tagline;

  const foot = document.createElement('div');
  foot.className = 'card-foot';

  const priceWrap = document.createElement('div');
  const price = document.createElement('span');
  price.className = 'card-price';
  price.textContent = '₱' + fruit.pricePerKg;
  const unit = document.createElement('span');
  unit.className = 'card-unit';
  unit.textContent = ' / kilo';
  priceWrap.appendChild(price);
  priceWrap.appendChild(unit);

  const status = document.createElement('span');
  status.className = 'status ' + (fruit.soldOut ? 'sold' : 'available');
  status.textContent = fruit.soldOut ? 'Sold Out' : 'Available';

  foot.appendChild(priceWrap);
  foot.appendChild(status);

  body.appendChild(head);
  body.appendChild(tagline);
  body.appendChild(foot);

  card.appendChild(media);
  card.appendChild(body);

  card.addEventListener('click', () => openModal(fruit));

  return card;
}

function renderBestSellers() {
  const container = document.getElementById('best-sellers');
  container.innerHTML = '';
  fruits
    .filter((f) => f.bestSeller)
    .forEach((fruit, i) => container.appendChild(createCard(fruit, i)));
}

function renderAllFruits() {
  const container = document.getElementById('all-fruits');
  const empty = document.getElementById('empty');
  container.innerHTML = '';

  const q = state.search.trim().toLowerCase();
  const filtered = fruits.filter((f) => {
    const matchesCat =
      state.category === 'all' || f.categories.includes(state.category);
    const matchesQuery =
      !q ||
      f.name.toLowerCase().includes(q) ||
      f.tagline.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  filtered.forEach((fruit, i) => container.appendChild(createCard(fruit, i)));
}

function renderCategories() {
  const container = document.getElementById('categories');
  container.innerHTML = '';

  CATEGORIES.forEach((cat) => {
    const chip = document.createElement('button');
    chip.className = 'chip' + (state.category === cat ? ' active' : '');
    chip.textContent = CATEGORY_LABELS[cat];
    chip.addEventListener('click', () => {
      state.category = cat;
      renderCategories();
      renderAllFruits();
    });
    container.appendChild(chip);
  });
}

function meterHTML(value, label, icon) {
  let bars = '';
  for (let i = 1; i <= 5; i++) {
    bars += `<span class="meter-bar${i <= value ? ' filled' : ''}"></span>`;
  }
  return `
    <div class="meter">
      <div class="meter-label">${icon} ${label}</div>
      <div class="meter-bars">${bars}</div>
    </div>
  `;
}

function openModal(fruit) {
  const root = document.getElementById('modal-root');
  let selectedIndex = 0;

  const render = () => {
    const selected = fruit.prices[selectedIndex];
    const orderMessage = encodeURIComponent(
      `Hi! Gusto ko po ng ${fruit.name} (${selected.label}) — ₱${selected.price}. Available pa po ba?`
    );

    const priceOptions = fruit.prices
      .map(
        (p, idx) => `
        <button class="price-opt${idx === selectedIndex ? ' active' : ''}" data-idx="${idx}" ${
          fruit.soldOut ? 'disabled' : ''
        }>
          <div class="price-opt-label">${p.label}</div>
          <div class="price-opt-value">₱${p.price}</div>
        </button>
      `
      )
      .join('');

    root.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal" role="dialog" aria-modal="true" aria-label="${fruit.name}">
          <button class="modal-close" aria-label="Close">✕</button>
          <div class="modal-media">
            <img src="${fruit.image}" alt="${fruit.name}" />
            <div class="emoji-fallback">${fruit.emoji}</div>
            ${fruit.badge ? `<span class="modal-badge">${fruit.badge}</span>` : ''}
          </div>
          <div class="modal-body">
            <div class="modal-head">
              <div>
                <h2 class="modal-title">${fruit.name}</h2>
                <p class="modal-tagline">${fruit.tagline}</p>
              </div>
              <span class="status ${fruit.soldOut ? 'sold' : 'available'}">
                ${fruit.soldOut ? 'Sold Out' : 'Available'}
              </span>
            </div>
            <div class="meters">
              ${meterHTML(fruit.sweetness, 'Tamis', '★')}
              ${meterHTML(fruit.freshness, 'Sariwa', '💧')}
            </div>
            <p class="note-box">${fruit.notes}</p>
            <h3 class="price-label">Piliin ang Sukat</h3>
            <div class="price-options">${priceOptions}</div>
            <div class="modal-actions">
              <a class="btn btn-primary ${fruit.soldOut ? 'disabled' : ''}"
                 href="https://m.me/kalyeprutas?text=${orderMessage}"
                 target="_blank" rel="noreferrer">
                💬 ${fruit.soldOut ? 'Sold Out' : 'Order via Messenger'}
              </a>
              <a class="btn btn-leaf ${fruit.soldOut ? 'disabled' : ''}"
                 href="sms:+639171234567?body=${orderMessage}">
                🛍 SMS
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    const modalImg = root.querySelector('.modal-media img');
    modalImg.addEventListener('error', () => {
      modalImg.style.display = 'none';
      const fb = root.querySelector('.modal-media .emoji-fallback');
      if (fb) fb.style.display = 'flex';
    });

    root.querySelector('.modal-close').addEventListener('click', closeModal);
    root.querySelector('.modal-backdrop').addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop')) closeModal();
    });

    root.querySelectorAll('.price-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedIndex = Number(btn.dataset.idx);
        render();
      });
    });
  };

  render();

  document.body.style.overflow = 'hidden';

  const onKey = (e) => {
    if (e.key === 'Escape') closeModal();
  };
  document.addEventListener('keydown', onKey);

  function closeModal() {
    root.innerHTML = '';
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
  }
}

function init() {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderBestSellers();
  renderCategories();
  renderAllFruits();

  const searchInput = document.getElementById('search');
  const clearBtn = document.getElementById('clear-search');

  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    clearBtn.classList.toggle('visible', state.search.length > 0);
    renderAllFruits();
  });

  clearBtn.addEventListener('click', () => {
    state.search = '';
    searchInput.value = '';
    clearBtn.classList.remove('visible');
    renderAllFruits();
    searchInput.focus();
  });
}

document.addEventListener('DOMContentLoaded', init);