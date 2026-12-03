const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortProducts = document.getElementById("sortProducts");

function displayProducts(productList) {
    productContainer.innerHTML = productList.map(function(product) {
        return `
        <div class="product-card">
        <a href="product-details.html?id=${product.id}">
        <img src="${product.image}" alt=${product.name}>
        </a>
        <div class="product-info">
        <p>${product.category}</p>
        <h3>
      <a href="product-details.html?id=${product.id}">
      ${product.name}
        </h3>
        <div class="product-price">
        <span>#${product.price.toLocaleString()}
        </span>
        </div>
        <button class="add-to-cart" data-id="${product.id}">
      
        Add to Cart
        </button>
        </div>
        </div>
        `;
    }).join("");
}
function filterProducts() {
    let filteredProducts = products;
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    filteredProducts = filteredProducts.filter(function(product) {
        return product.name.toLowerCase().includes(searchValue);
    });
    if (selectedCategory !== "All"){
        filterProducts.filter(function(product){
            return product.category === selectedCategory;

        });
    }
    if (sortProducts.value === "low") {
        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });
    } else if(sortProducts.value === "high") {
        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });
    }
     displayProducts(filteredProducts);
}
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
sortProducts.addEventListener("change", filterProducts);

displayProducts(products);

productContainer.addEventListener("click", function(event){
    const button = event.target.closest(".add-to-cart");
    if (!button) {
        return;
    }
    const productId = Number(button.dataset.id);
    const cart = JSON.parse(sessionStorage.getItem("elvareCart")) || [];
    const existingItem = cart.find(function(item){
        return item.id === productId;
    });
    if (existingItem) {
        existingItem.quantity++;

    }else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }
    sessionStorage.setItem("elvareCart", JSON.stringify(cart));
    button.innerHTML = "Added to Cart"
});