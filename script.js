const products = [
  {
    id: "prod_101",
    title: "BrewCraft Precision Conical Burr Coffee Grinder",
    brand: "BrewCraft",
    category: "kitchen",
    pricing: { regular_price: 129.99, sale_price: 109.99 },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "BrewCraft grinder" }],
    ratings: { average: 4.7, review_count: 215 }
  },
  {
    id: "prod_102",
    title: "Verdant Glow Hyaluronic & Vitamin C Face Serum",
    brand: "Verdant Glow",
    category: "skincare",
    pricing: { regular_price: 38.00, sale_price: null },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "Verdant Glow serum" }],
    ratings: { average: 4.5, review_count: 430 }
  },
  {
    id: "prod_103",
    title: "TrailPeak AeroStride Men's Trail Running Shoes",
    brand: "TrailPeak",
    category: "accessories",
    pricing: { regular_price: 145.00, sale_price: 116.00 },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "TrailPeak shoe" }],
    ratings: { average: 4.6, review_count: 98 }
  },
  {
    id: "prod_104",
    title: "NordicForm Standing Desk with Solid Oak Top",
    brand: "NordicForm",
    category: "home-appliances",
    pricing: { regular_price: 649.00, sale_price: 579.00 },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "NordicForm desk" }],
    ratings: { average: 4.9, review_count: 152 }
  },
  {
    id: "prod_105",
    title: "KeyPulse K75 Wireless Mechanical Keyboard",
    brand: "KeyPulse",
    category: "accessories",
    pricing: { regular_price: 115.00, sale_price: null },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "KeyPulse keyboard" }],
    ratings: { average: 4.8, review_count: 276 }
  },
  {
    id: "prod_106",
    title: "PawHaven Orthopedic Memory Foam Dog Bed",
    brand: "PawHaven",
    category: "home-appliances",
    pricing: { regular_price: 89.99, sale_price: 74.99 },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "PawHaven bed" }],
    ratings: { average: 4.7, review_count: 512 }
  },
  {
    id: "prod_107",
    title: "Solstice Nomad 28L Weatherproof Commuter Backpack",
    brand: "Solstice Gear",
    category: "accessories",
    pricing: { regular_price: 135.00, sale_price: null },
    inventory: { in_stock: false },
    media: [{ url: "https://gstatic.com", alt_text: "Solstice backpack" }],
    ratings: { average: 4.6, review_count: 144 }
  },
  {
    id: "prod_108",
    title: "TerraVerde Single-Estate Extra Virgin Olive Oil",
    brand: "TerraVerde Foods",
    category: "kitchen",
    pricing: { regular_price: 26.50, sale_price: 22.50 },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "TerraVerde olive oil" }],
    ratings: { average: 4.9, review_count: 88 }
  },
  {
    id: "prod_109",
    title: "LumaSense Smart Wi-Fi LED Color Bulbs (4-Pack)",
    brand: "LumaSense",
    category: "home-appliances",
    pricing: { regular_price: 39.99, sale_price: 29.99 },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "LumaSense bulbs" }],
    ratings: { average: 4.4, review_count: 620 }
  },
  {
    id: "prod_110",
    title: "BrickWorks Starlight Observatory Modular Building Set",
    brand: "BrickWorks",
    category: "accessories",
    pricing: { regular_price: 119.99, sale_price: null },
    inventory: { in_stock: true },
    media: [{ url: "https://gstatic.com", alt_text: "BrickWorks set" }],
    ratings: { average: 4.8, review_count: 173 }
  }
];

let cartCount = 0;
let activeCategory = "all";
let activeBrand = "all";
let searchTerm = "";

const grid = document.getElementById("product-grid");
const cartBadge = document.getElementById("cart-badge");
const cartBtn = document.getElementById("cart-btn");
const categorySelect = document.getElementById("category-select");
const brandSelect = document.getElementById("brand-select");
const searchInput = document.getElementById("search-input");

/* ---------- Brand dropdown (depends on category) ---------- */
function populateBrands() {
  const brands = [
    ...new Set(
      products
        .filter((p) => activeCategory === "all" || p.category === activeCategory)
        .map((p) => p.brand)
    )
  ].sort();

  brandSelect.innerHTML =
    `<option value="all">All Brands</option>` +
    brands.map((b) => `<option value="${b}">${b}</option>`).join("");

  activeBrand = "all";
  brandSelect.value = "all";
}

/* ---------- Render products ---------- */
function renderProducts() {
  const term = searchTerm.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchCategory = activeCategory === "all" || product.category === activeCategory;
    const matchBrand = activeBrand === "all" || product.brand === activeBrand;
    const matchSearch =
      !term ||
      product.title.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term);
    return matchCategory && matchBrand && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="no-results">No products found.</p>`;
    return;
  }

  let html = "";
  for (const product of filtered) {
    const { regular_price, sale_price } = product.pricing;
    const isOnSale = sale_price !== null && sale_price < regular_price;
    const currentPrice = isOnSale ? sale_price : regular_price;

    html += `
      <article class="card" data-id="${product.id}">
        <img class="card-img" src="${product.media[0].url}" alt="${product.media[0].alt_text}" />
        <div class="card-body">
          <div class="brand">${product.brand}</div>
          <h2 class="title">${product.title}</h2>
          <div class="rating">
            ★ ${product.ratings.average} <span>(${product.ratings.review_count})</span>
          </div>
          <div class="price-row">
            <span class="price-current">$${currentPrice.toFixed(2)}</span>
            ${isOnSale ? `<span class="price-old">$${regular_price.toFixed(2)}</span>` : ""}
          </div>
          <button
            class="btn"
            data-product-id="${product.id}"
            ${!product.inventory.in_stock ? "disabled" : ""}
          >
            ${product.inventory.in_stock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </article>
    `;
  }

  grid.innerHTML = html;
}

/* ---------- Events ---------- */
grid.addEventListener("click", (e) => {
  if (e.target.matches(".btn") && !e.target.disabled) {
    cartCount++;
    cartBadge.textContent = cartCount;
  }
});

cartBtn.addEventListener("click", () => {
  alert(`Items in cart: ${cartCount}`);
});

function setCategory(value) {
  activeCategory = value;
  categorySelect.value = value;
  populateBrands();
  renderProducts();
}

categorySelect.addEventListener("change", () => setCategory(categorySelect.value));

brandSelect.addEventListener("change", () => {
  activeBrand = brandSelect.value;
  renderProducts();
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  renderProducts();
});

/* ---------- Slider ---------- */
const slidesEl = document.getElementById("slides");
const slideCount = slidesEl.children.length;
const dotsEl = document.getElementById("slider-dots");
const sliderEl = document.getElementById("slider");
let currentSlide = 0;
let autoPlay;

for (let i = 0; i < slideCount; i++) {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
  dot.addEventListener("click", () => goToSlide(i));
  dotsEl.appendChild(dot);
}

function goToSlide(index) {
  currentSlide = (index + slideCount) % slideCount;
  slidesEl.style.transform = `translateX(-${currentSlide * 100}%)`;
  [...dotsEl.children].forEach((d, i) =>
    d.classList.toggle("active", i === currentSlide)
  );
}

function startAutoPlay() {
  stopAutoPlay();
  autoPlay = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

function stopAutoPlay() {
  clearInterval(autoPlay);
}

document.getElementById("slider-prev").addEventListener("click", () => {
  goToSlide(currentSlide - 1);
  startAutoPlay();
});

document.getElementById("slider-next").addEventListener("click", () => {
  goToSlide(currentSlide + 1);
  startAutoPlay();
});

sliderEl.addEventListener("mouseenter", stopAutoPlay);
sliderEl.addEventListener("mouseleave", startAutoPlay);

// Slide buttons select a category and scroll to the products
document.querySelectorAll(".slide-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    setCategory(btn.dataset.category);
    document.querySelector(".main-content").scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------- Init ---------- */
populateBrands();
renderProducts();
goToSlide(0);
startAutoPlay();
