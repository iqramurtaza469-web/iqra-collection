// Complete Product Catalog for Iqra Collection with Unique USD Prices
const productsData = {
  silver: [
    { id: 's1', name: 'Pearl Swirl Crystal Studs', desc: 'Luminous pearl framed in pavé crystals', price: '$24.00', img: 'images/silver-1.jpg' },
    { id: 's2', name: 'Pavé Heart Pearl Drops', desc: 'Crystal heart stud with dangling pearl', price: '$28.50', img: 'images/silver-2.jpg' },
    { id: 's3', name: 'Dainty Bow Tulip Drops', desc: 'Delicate ribbon bow with white tulip buds', price: '$26.00', img: 'images/silver-3.jpg' },
    { id: 's4', name: 'Teardrop Crystal Threaders', desc: 'Minimalist diamond-cut chain threaders', price: '$22.00', img: 'images/silver-4.jpg' },
    { id: 's5', name: 'Vintage Marcasite Leaf', desc: 'Antique oxidized silver paisley scroll', price: '$34.00', img: 'images/silver-5.jpg' },
    { id: 's6', name: 'Royal Solitaire Halo Hoops', desc: 'Baguette & marquise zircon cluster hoops', price: '$45.00', img: 'images/silver-6.jpg' },
    { id: 's7', name: 'Celestial Ear Cuff Set', desc: 'Multi-piercing sterling spike & cuff set', price: '$31.00', img: 'images/silver-7.jpg' },
    { id: 's8', name: 'Sterling Infinity Loops', desc: 'Polished 925 silver figure-eight hooks', price: '$29.00', img: 'images/silver-8.jpg' },
    { id: 's9', name: 'Filigree Silver Bell Jhumkas', desc: 'Handcrafted silver dome with pearl drops', price: '$38.50', img: 'images/silver-9.jpg' },
    { id: 's10', name: 'Grand Mirror Chandbalis', desc: 'Oversized double-hoop crystal chandbalis', price: '$52.00', img: 'images/silver-10.jpg' },
    { id: 's11', name: 'Bridal Chandelier Cascades', desc: 'Tiered pear-cut cubic zirconia drops', price: '$58.00', img: 'images/silver-11.jpg' },
    { id: 's12', name: 'Hammered Triple Disc Drops', desc: 'Modern textured silver geometric tiers', price: '$33.00', img: 'images/silver-12.jpg' },
    { id: 's13', name: 'Angel Wing Ear Jackets', desc: 'Feathered silver wing front-back studs', price: '$27.50', img: 'images/silver-13.jpg' },
    { id: 's14', name: 'Triple Pearl Linear Drops', desc: 'Square solitaire post with trio pearls', price: '$30.00', img: 'images/silver-14.jpg' },
    { id: 's15', name: 'Oxidized Heritage Combo', desc: 'Classic tribal silver jhumka & dancer set', price: '$42.00', img: 'images/silver-15.jpg' },
    { id: 's16', name: 'Diamond Waterfall Chandeliers', desc: 'Evening couture crystal fringe earrings', price: '$64.00', img: 'images/silver-16.jpg' }
  ],
  golden: [
    { id: 'g1', name: 'Crystal Hoop Mini Jhumkas', desc: '22K gold-tone pavé hoop bell jhumkas', price: '$35.00', img: 'images/gold-1.jpg' },
    { id: 'g2', name: 'Bridal Pearl Sahara Jhumkas', desc: 'Mint bead & pearl dome with ear chain', price: '$68.00', img: 'images/gold-2.jpg' },
    { id: 'g3', name: 'Three-Tier Temple Jhumkas', desc: 'Antique sculptural cascade bell earrings', price: '$74.00', img: 'images/gold-3.jpg' },
    { id: 'g4', name: 'Crimson Ruby Antique Jhumkas', desc: 'Deep red cabochon stones with pearl trim', price: '$44.00', img: 'images/gold-4.jpg' },
    { id: 'g5', name: 'Maharani Bahubali Jhumkas', desc: 'Multi-layered pearl chain ear-cuff jhumkas', price: '$79.00', img: 'images/gold-5.jpg' },
    { id: 'g6', name: 'Ornate Arabesque Gold Jhumkas', desc: 'Engraved filigree top with gold ghungroos', price: '$39.00', img: 'images/gold-6.jpg' },
    { id: 'g7', name: 'Noir & Ivory Beaded Jhumkas', desc: 'Classic antique gold with monochrome beads', price: '$32.00', img: 'images/gold-7.jpg' },
    { id: 'g8', name: 'Peacock Onyx Gold Jhumkas', desc: 'Black stone floral motif with pearl fringe', price: '$46.00', img: 'images/gold-8.jpg' },
    { id: 'g9', name: 'Polki Jhumka Bali Hoops', desc: 'Oversized pearl-rimmed hoops with jhumkas', price: '$54.00', img: 'images/gold-9.jpg' },
    { id: 'g10', name: '24K Heritage Bridal Jhumkas', desc: 'Intricate granular gold-work dome bells', price: '$82.00', img: 'images/gold-10.jpg' },
    { id: 'g11', name: 'Heart Lattice Crystal Jhumkas', desc: 'Openwork heart-cut crystal dome drops', price: '$41.00', img: 'images/gold-11.jpg' },
    { id: 'g12', name: 'Two-Tone Floral Drop Studs', desc: 'Diamond-cut gold flower with tassel bell', price: '$36.50', img: 'images/gold-12.jpg' },
    { id: 'g13', name: 'Golden Feather Chain Drops', desc: 'Pave crystal leaf with sleek snake chains', price: '$29.50', img: 'images/gold-13.jpg' },
    { id: 'g14', name: 'Ivory Seed-Bead Chandeliers', desc: 'Handwoven pearl-white & gold fringe drops', price: '$48.00', img: 'images/gold-14.jpg' },
    { id: 'g15', name: 'Butterfly Chain Ear Climber', desc: 'Gold butterfly cuff linked to twin studs', price: '$34.00', img: 'images/gold-15.jpg' }
  ],
  multicolor: [
    { id: 'm1', name: 'Rainbow Sapphire Cluster Drops', desc: 'Multi-gemstone double-diamond danglers', price: '$55.00', img: 'images/multi-1.jpg' },
    { id: 'm2', name: 'Bohemian Meenakari Bali Jhumkas', desc: 'Enamel painted dome with colorful beads', price: '$37.00', img: 'images/multi-2.jpg' },
    { id: 'm3', name: 'Navratna Bridal Hoop Jhumkas', desc: 'Heavy festive floral hoop & pearl jhumkas', price: '$72.00', img: 'images/multi-3.jpg' },
    { id: 'm4', name: 'Turquoise Mandala Coin Drops', desc: 'Antique bronze disc with vibrant crystals', price: '$43.00', img: 'images/multi-4.jpg' },
    { id: 'm5', name: 'Prism Double-Ring Chandbalis', desc: 'Oxidized silver hoops set with rainbow gems', price: '$49.00', img: 'images/multi-5.jpg' },
    { id: 'm6', name: 'Royal 4-Tier Kundan Chandeliers', desc: 'Mirror kundan crescents with agate drops', price: '$76.00', img: 'images/multi-6.jpg' },
    { id: 'm7', name: 'Lotus Petal Navratna Studs', desc: 'Sparkling white halo around colorful petals', price: '$31.50', img: 'images/multi-7.jpg' },
    { id: 'm8', name: 'Emerald & Ruby Temple Jhumkas', desc: 'Matte gold star stud with dual-tone beads', price: '$45.00', img: 'images/multi-8.jpg' },
    { id: 'm9', name: 'Jhumka Crescent Kundan Drops', desc: 'Grand kundan fan fringed with rainbow stones', price: '$65.00', img: 'images/multi-9.jpg' },
    { id: 'm10', name: 'Pastel Aqua & Coral Chandbalis', desc: 'Soft pastel gemstone beads with kundan work', price: '$53.00', img: 'images/multi-10.jpg' },
    { id: 'm11', name: 'Afghani Tribal Multicolor Jhumkas', desc: 'Silver triangular tops with colorful charms', price: '$59.00', img: 'images/multi-11.jpg' },
    { id: 'm12', name: 'Pinwheel Enamel Festive Jhumkas', desc: 'Hand-painted colorful swirl dome earrings', price: '$38.00', img: 'images/multi-12.jpg' },
    { id: 'm13', name: 'Artisan Mosaic Kite Drops', desc: 'Inlaid semi-precious stones with bead accents', price: '$34.50', img: 'images/multi-13.jpg' }
  ]
};

let bagCount = 0;

// Render Product Cards into Each Tab
function renderCollections() {
  Object.keys(productsData).forEach((category) => {
    const grid = document.getElementById(`grid-${category}`);
    if (!grid) return;

    grid.innerHTML = productsData[category]
      .map(
        (item, index) => `
        <article class="product-card" style="transition-delay: ${index * 45}ms">
          <div class="card-img-box" onclick="openModal('${category}', '${item.id}')">
            <span class="price-badge">${item.price}</span>
            <img src="${item.img}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="card-body">
            <h3 class="card-title">${item.name}</h3>
            <p class="card-sub">${item.desc}</p>
            <div class="card-footer">
              <button class="btn-card" onclick="openModal('${category}', '${item.id}')">Quick View</button>
              <button class="btn-card" onclick="addToBag('${item.name}')">+ Add to Bag</button>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  });

  triggerCardAnimations();
}

// Switch Between Home, Silver, Golden, and Multicolor Tabs
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  document.querySelectorAll('.tab-content').forEach((section) => {
    section.classList.remove('active');
  });

  const targetSection = document.getElementById(`tab-${tabName}`);
  if (targetSection) {
    targetSection.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(triggerCardAnimations, 80);
  }
}

// Staggered Reveal Animation for Cards
function triggerCardAnimations() {
  const activeCards = document.querySelectorAll('.tab-content.active .product-card');
  activeCards.forEach((card) => {
    card.classList.remove('visible');
    requestAnimationFrame(() => {
      card.classList.add('visible');
    });
  });
}

// Add to Bag Counter & Toast
function addToBag(productName) {
  bagCount++;
  document.getElementById('bag-count').textContent = bagCount;

  const toast = document.getElementById('toast');
  toast.textContent = `✦ "${productName}" added to your bag`;
  toast.classList.add('show');

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// Quick View Modal
function openModal(category, productId) {
  const item = productsData[category].find((p) => p.id === productId);
  if (!item) return;

  document.getElementById('modal-img').src = item.img;
  document.getElementById('modal-cat').textContent = `${category.toUpperCase()} COLLECTION`;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('modal-price').textContent = item.price;

  const addBtn = document.getElementById('modal-add-btn');
  addBtn.onclick = () => {
    addToBag(item.name);
    document.getElementById('product-modal').classList.remove('open');
  };

  document.getElementById('product-modal').classList.add('open');
}

function closeModal(event) {
  if (
    !event ||
    event.target.id === 'product-modal' ||
    event.target.classList.contains('modal-close')
  ) {
    document.getElementById('product-modal').classList.remove('open');
  }
}

// Initialize Website on Load
document.addEventListener('DOMContentLoaded', renderCollections);
