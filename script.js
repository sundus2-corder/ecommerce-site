
let products = [

    // CLOTHING

    {
        name: "Nike T-Shirt",
        category: "Clothing",
        brand: "Nike",
        price: 2500,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        name: "Adidas Hoodie",
        category: "Clothing",
        brand: "Adidas",
        price: 4500,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },
    {
        name: "Puma Jacket",
        category: "Clothing",
        brand: "Puma",
        price: 5000,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        name: "Zara Shirt",
        category: "Clothing",
        brand: "Zara",
        price: 3500,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500"
    },
    {
        name: "Gucci Fashion Shirt",
        category: "Clothing",
        brand: "Gucci",
        price: 15000,
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500"
    },

    // SHOES

    {
        name: "Nike Sneakers",
        category: "Shoes",
        brand: "Nike",
        price: 6500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        name: "Adidas Running Shoes",
        category: "Shoes",
        brand: "Adidas",
        price: 7500,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
    },
    {
        name: "Puma Sports Shoes",
        category: "Shoes",
        brand: "Puma",
        price: 5500,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
    },
    {
        name: "Nike Air Shoes",
        category: "Shoes",
        brand: "Nike",
        price: 9000,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500"
    },

    // ELECTRONICS

    {
        name: "Samsung Smartphone",
        category: "Electronics",
        brand: "Samsung",
        price: 45000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        name: "Apple Laptop",
        category: "Electronics",
        brand: "Apple",
        price: 180000,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"
    },
    {
        name: "Sony Headphones",
        category: "Electronics",
        brand: "Sony",
        price: 12000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        name: "Samsung Tablet",
        category: "Electronics",
        brand: "Samsung",
        price: 35000,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"
    },
    {
        name: "Apple Headphones",
        category: "Electronics",
        brand: "Apple",
        price: 25000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },

    // ACCESSORIES

    {
        name: "Nike Watch",
        category: "Accessories",
        brand: "Nike",
        price: 3500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        name: "Adidas Backpack",
        category: "Accessories",
        brand: "Adidas",
        price: 4000,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        name: "Apple Smart Watch",
        category: "Accessories",
        brand: "Apple",
        price: 25000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        name: "Gucci Handbag",
        category: "Accessories",
        brand: "Gucci",
        price: 18000,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },

    // BEAUTY

    {
        name: "Maybelline Makeup",
        category: "Beauty",
        brand: "Maybelline",
        price: 1800,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"
    },
    {
        name: "Maybelline Lipstick",
        category: "Beauty",
        brand: "Maybelline",
        price: 1200,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500"
    },
    {
        name: "Gucci Perfume",
        category: "Beauty",
        brand: "Gucci",
        price: 15000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
    },

    // HOME

    {
        name: "IKEA Chair",
        category: "Home",
        brand: "IKEA",
        price: 8500,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500"
    },
    {
        name: "IKEA Table",
        category: "Home",
        brand: "IKEA",
        price: 12000,
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500"
    },
    {
        name: "IKEA Lamp",
        category: "Home",
        brand: "IKEA",
        price: 3500,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        name: "Home Decoration",
        category: "Home",
        brand: "IKEA",
        price: 2500,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500"
    }

];


// GET ELEMENTS

let container = document.getElementById("productContainer");
let category = document.getElementById("category");
let brand = document.getElementById("brand");
let search = document.getElementById("search");
let priceRange = document.getElementById("priceRange");
let priceValue = document.getElementById("priceValue");
let sort = document.getElementById("sort");

let cartCount = 0;


// DISPLAY PRODUCTS USING FOR LOOP

function displayProducts(data) {

    container.innerHTML = "";

    document.getElementById("resultCount").innerText =
        "Showing " + data.length + " of " + products.length + " products";

    if (data.length === 0) {

        container.innerHTML =
            `<h2 class="no-products">No Products Found!</h2>`;

        return;
    }

    for (let i = 0; i < data.length; i++) {

        container.innerHTML += `

            <div class="product-card">

                <span class="sale">SPECIAL</span>

                <img src="${data[i].image}"
                     alt="${data[i].name}"
                     loading="lazy">

                <h3>${data[i].name}</h3>

                <p>${data[i].category}</p>

                <p>Brand: ${data[i].brand}</p>

                <p class="rating">★★★★★</p>

                <p class="price">
                    Rs. ${data[i].price.toLocaleString("en-PK")}
                </p>

                <button onclick="addToCart()">
                    Add To Cart
                </button>

            </div>

        `;

    }

}


// FILTER PRODUCTS

function filterProducts() {

    let selectedCategory = category.value;
    let selectedBrand = brand.value;
    let searchValue = search.value.toLowerCase().trim();
    let maxPrice = Number(priceRange.value);

    let filteredProducts = [];

    for (let i = 0; i < products.length; i++) {

        let matchCategory =
            selectedCategory === "All" ||
            products[i].category === selectedCategory;

        let matchBrand =
            selectedBrand === "All" ||
            products[i].brand === selectedBrand;

        let matchSearch =
            products[i].name.toLowerCase().includes(searchValue);

        let matchPrice =
            products[i].price <= maxPrice;

        if (
            matchCategory &&
            matchBrand &&
            matchSearch &&
            matchPrice
        ) {

            filteredProducts.push(products[i]);

        }

    }

    // SORT PRODUCTS

    if (sort.value === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    else if (sort.value === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    else if (sort.value === "name") {

        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }

    displayProducts(filteredProducts);

}


// CATEGORY DROPDOWN

category.addEventListener("change", function() {

    document.querySelectorAll('input[name="sideCategory"]')
        .forEach(function(radio) {

            radio.checked = radio.value === category.value;

        });

    filterProducts();

});


// SIDEBAR CATEGORY RADIO BUTTONS

document.querySelectorAll('input[name="sideCategory"]')
.forEach(function(radio) {

    radio.addEventListener("change", function() {

        category.value = this.value;

        filterProducts();

    });

});


// BRAND DROPDOWN

brand.addEventListener("change", filterProducts);


// SEARCH INPUT

search.addEventListener("input", filterProducts);


// SEARCH BUTTON SUPPORT

// PRICE SLIDER

priceRange.addEventListener("input", function() {

    priceValue.innerText =
        Number(this.value).toLocaleString("en-PK");

    filterProducts();

});


// SORTING

sort.addEventListener("change", filterProducts);


// ADD TO CART

function addToCart() {

    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

}


// RESET FILTERS

document.getElementById("resetBtn").addEventListener("click", function() {

    category.value = "All";
    brand.value = "All";
    search.value = "";
    priceRange.value = 200000;
    priceValue.innerText = "200,000";
    sort.value = "default";

    document.querySelector(
        'input[name="sideCategory"][value="All"]'
    ).checked = true;

    filterProducts();

});


// SHOP NOW

function scrollToProducts() {

    document.getElementById("productsSection").scrollIntoView({
        behavior: "smooth"
    });

}


// INITIAL DISPLAY

displayProducts(products);
