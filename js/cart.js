const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDiscount = document.getElementById("cartDiscount");
const deliveryFee = document.getElementById("deliveryFee");
const cartTotal = document.getElementById("cartTotal");


const discountRate = 0.20;
const deliveryPrice = 2500;

let cart = JSON.parse(sessionStorage.getItem("elvareCart")) || [];
function formatPrice(price) {
    return "#" + price.toLocaleString("en-NG");
}
function getCartProduct(cartItem) {
    const product = products.find(function(product) {
        return product.id == cartItem.id;
    });
    if(product) {
        return { ...product, ...cartItem };
    }
    return cartItem;
}

function displayCart() {
    if(cart.length === 0) {
        cartItems.innerHTML = `
        <div class="empty-cart">
        <i class="fas fa-shopping-bag"></i>
        <h2>Your cart is empty</h2>
        <p>You haven't added any products yet</p>
        <a href="product.html" class="continue-shopping">Continue Shopping</a>
    </div>
        `;
        cartSubtotal.textContent = formatPrice(0);
        cartDiscount.textContent = "-#0";
        deliveryFee.textContent = formatPrice(0);
        cartTotal.textContent = formatPrice(0);
         
        return;
    }
    let subtotal = 0;
    cartItems.innerHTML = cart.map(function(item) {
        const product = getCartProduct(item);

        const quantity = Number(item.quantity) || 1;
        const price = Number(product.price) || 0;

        subtotal += price * quantity;

        return `
           <div class="cart-item">
        <div class="cart-item-image">
            <img src="${product.image}" alt="${product.image}">
        </div>
        <div class="cart-item-details">
            <p class="cart-item-category">
                ${product.category || ""}
            </p>
            <h3 class="cart-item-name">
                ${product.name}
            </h3>
            <p class="cart-item-option">
                Size: ${item.selectedSize || item.size || "Not selected"}
            </p>
            <p class="cart-item-price">
                ${formatPrice(price)}
            </p>
        </div>
        <button class="remove-item"
            data-id="${item.id}"
            title="Remove item">
            <i class="fas fa-trash"></i>
        </button>
        <div class="quantity-control">
            <button data-action="decrease" data-id="${item.id}">
                <i class="fas fa-minus"></i>
            </button>
            <span>${quantity}</span>
            <button data-action="increase" data-id="${item.id}">
                <i class="fas fa-plus"></i>
            </button>
        </div>
    </div>
        `;
    }).join("");
    
    const discount = subtotal * discountRate;
    let delivery = deliveryPrice;

    const total = subtotal - discount + delivery;

    cartSubtotal.textContent = formatPrice(subtotal);
    cartDiscount.textContent = "-" + formatPrice(discount);
    deliveryFee.textContent = formatPrice(delivery);
    cartTotal.textContent = formatPrice(total);
}
function saveCart() {
    sessionStorage.setItem("elvareCart", JSON.stringify(cart));
    displayCart();
}
cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if(!button) {
        return;
    }
    const productId = Number(button.dataset.id);
    if(button.classList.contains("remove-item")) {
        cart = cart.filter(function(item) {
            return item.id !== productId;
        });
        saveCart();
        return;
    }
    const action = button.dataset.action;

    const item = cart.find(function(item) {
        return item.id === productId;
    });
    if(!item) {
        return;
    }
    if(action === "increase") {
        item.quantity++;
    }
    if (action === "decrease") {
        if (item.quantity > 1) {
            item.quantity--;
        }
    }
    saveCart();
});
displayCart();