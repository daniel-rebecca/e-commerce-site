const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
// const closeMenu = document.getElementById("closeMenu");

// navLinks.classList.remove("active");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const menuIcon = menuToggle.querySelector("i");
  if (navLinks.classList.contains("active")) {
    menuIcon.classList.replace("fa-bars", "fa-times");
  } else menuIcon.classList.replace("fa-times", "fa-bars");
});

const productContainer = document.getElementById("productContainer");

const featuredProducts = products.filter(function (product) {
  return product.featured === true;
});

productContainer.innerHTML = featuredProducts
  .map(function (product) {
    return `
    <div class="product-card">
    <a href="product.html?id=${product.id}">
    <img src="${product.image}" alt="${product.name}">
    </a>
    <div class="product-info">
    <h3>${product.name}</h3>
    <p>#${product.price.toLocaleString()}</p>
    <div class="product-actions">
    <a href="product-details.html?id=${product.id}">View Products</a>
    <button class="add-to-cart" data-id=${
      product.id
    } aria-label="Add to Cart" title="Add to Cart">
    <i class="fas fa-cart-plus"></i>
    </button>
    </div>
    </div>
    </div>
    `;
  })
  .join("");

  productContainer.addEventListener("click", function(event){
    const button = event.target.closest(".add-to-cart");

    if (button) {
        const productId = Number(button.dataset.id);

        const cart = JSON.parse(sessionStorage.getItem("elvareCart")) || [];

        const cartItem = {
            id: productId,
            quantity: 1
        };
        cart.push(cartItem);

        sessionStorage.setItem("elvareCart", JSON.stringify(cart));
        alert("Product added to cart!")
    }
  })
