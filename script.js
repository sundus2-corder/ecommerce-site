const products = [
    {
      id: "prod_101",
      title: "BrewCraft Precision Conical Burr Coffee Grinder",
      brand: "BrewCraft",
      group: "home",
      pricing: { regular_price: 129.99, sale_price: 109.99 },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "BrewCraft grinder" }],
      ratings: { average: 4.7, review_count: 215 }
    },
    {
      id: "prod_102",
      title: "Verdant Glow Hyaluronic & Vitamin C Face Serum",
      brand: "Verdant Glow",
      group: "lifestyle",
      pricing: { regular_price: 38.00, sale_price: null },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "Verdant Glow serum" }],
      ratings: { average: 4.5, review_count: 430 }
    },
    {
      id: "prod_103",
      title: "TrailPeak AeroStride Men's Trail Running Shoes",
      brand: "TrailPeak",
      group: "lifestyle",
      pricing: { regular_price: 145.00, sale_price: 116.00 },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "TrailPeak shoe" }],
      ratings: { average: 4.6, review_count: 98 }
    },
    {
      id: "prod_104",
      title: "NordicForm Standing Desk with Solid Oak Top",
      brand: "NordicForm",
      group: "home",
      pricing: { regular_price: 649.00, sale_price: 579.00 },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "NordicForm desk" }],
      ratings: { average: 4.9, review_count: 152 }
    },
    {
      id: "prod_105",
      title: "KeyPulse K75 Wireless Mechanical Keyboard",
      brand: "KeyPulse",
      group: "tech",
      pricing: { regular_price: 115.00, sale_price: null },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "KeyPulse keyboard" }],
      ratings: { average: 4.8, review_count: 276 }
    },
    {
      id: "prod_106",
      title: "PawHaven Orthopedic Memory Foam Dog Bed",
      brand: "PawHaven",
      group: "home",
      pricing: { regular_price: 89.99, sale_price: 74.99 },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "PawHaven bed" }],
      ratings: { average: 4.7, review_count: 512 }
    },
    {
      id: "prod_107",
      title: "Solstice Nomad 28L Weatherproof Commuter Backpack",
      brand: "Solstice Gear",
      group: "lifestyle",
      pricing: { regular_price: 135.00, sale_price: null },
      inventory: { in_stock: false },
      media: [{ url: "https://gstatic.com", alt_text: "Solstice backpack" }],
      ratings: { average: 4.6, review_count: 144 }
    },
    {
      id: "prod_108",
      title: "TerraVerde Single-Estate Extra Virgin Olive Oil",
      brand: "TerraVerde Foods",
      group: "home",
      pricing: { regular_price: 26.50, sale_price: 22.50 },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "TerraVerde olive oil" }],
      ratings: { average: 4.9, review_count: 88 }
    },
    {
      id: "prod_109",
      title: "LumaSense Smart Wi-Fi LED Color Bulbs (4-Pack)",
      brand: "LumaSense",
      group: "tech",
      pricing: { regular_price: 39.99, sale_price: 29.99 },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "LumaSense bulbs" }],
      ratings: { average: 4.4, review_count: 620 }
    },
    {
      id: "prod_110",
      title: "BrickWorks Starlight Observatory Modular Building Set",
      brand: "BrickWorks",
      group: "lifestyle",
      pricing: { regular_price: 119.99, sale_price: null },
      inventory: { in_stock: true },
      media: [{ url: "https://gstatic.com", alt_text: "BrickWorks set" }],
      ratings: { average: 4.8, review_count: 173 }
    }
  ];
  
  let cartCount = 0;
  let activeFilter = "all";
  
  const grid = document.getElementById("product-grid");
  const cartBadge = document.getElementById("cart-badge");
  const cartBtn = document.getElementById("cart-btn");
  const filterButtons = document.querySelectorAll("#nav-filters button");
  
  function renderProducts() {
    const filtered = products.filter((product) => {
      return activeFilter === "all" || product.group === activeFilter;
    });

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
  
  grid.addEventListener("click", (e) => {
    if (e.target.matches(".btn") && !e.target.disabled) {
      cartCount++;
      cartBadge.textContent = cartCount;
    }
  });
  
  cartBtn.addEventListener("click", () => {
    alert(`Items in cart: ${cartCount}`);
  });
  
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });
  
  renderProducts();
