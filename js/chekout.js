const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutDiscount = document.getElementById("checkoutDiscount");
const checkoutShipping = document.getElementById("checkoutShipping");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

let cart = JSON.parse(sessionStorage.getItem("elvareCart")) || [];
const discountRate = 0.20;
const expressShippingPrice = 2500;

let subtotal= 0;

function formatPrice(price) {
    return "#" + price.toLocaleString("en-NG");
}

function getProduct(cartItem) {
    const product = products.find(function(product) {
        return product.id == cartItem.id;
        });
        if (product) {
            return { ...product, ...cartItem };
        }
        return cartItem;
}

function displayCheckoutItems() {
    subtotal = 0;
    if (cart.length === 0) {
        checkoutItems.innerHTML = `
        <p>Your cart is empty.</p>
        <a href="product.html">Continue Shopping</a>
        `;
        updateCheckoutTotal();
        return;
    }
    checkoutItems.innerHTML = cart.map(function(item) {
        const product = getProduct(item);
        const price = Number(product.price) || 0;
        const qunatity = Number(item.quantity) || 1;
        subtotal += price * quantity;
        
        return `
        <div class="checkout-product">
        <div class="checkout-product-image"><img src="${product.image}" alt="${product.name}"></div>
        <div class="checkout-product-info">
            <h3>${product.name}</h3>
            <p>Quantity: ${quantity}</p>
        </div>
        <div class="checkout-product-price">
            ${formatPrice(price * quantity)}
        </div>
    </div>
        `;
    }).join("");
    updateCheckoutTotal();
}
function updateCheckoutTotal() {
    const discount = subtotal * discountRate;
    const selectedShipping = document.querySelector('input[name="shippingMethod"]:checked');
    let shipping = 0;
    if (selectedShipping && selectedShipping.value === "express") {
        shipping = expressShippingPrice;
    }
    const total = subtotal - discount + shipping;
    checkoutSubtotal.textContent= formatPrice(subtotal);
    checkoutDiscount.textContent= "-" + formatPrice(discount);
    checkoutShipping.textContent = formatPrice(shipping);
    checkoutTotal.textContent = formatPrice(total);
}
const shippingOptions = document.querySelectorAll('input[name="shippingMethod"]');
shippingOptions.forEach(function(option) {
    option.addEventListener("change", function() {
        updateCheckoutTotal();
    });
});
checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if(cart.length === 0) {
        alert("Your cart is empty. Please add a product first.");
        return;
    }
    alert("Your shipping details have been entered. Payment processing will be added next.");
});

displayCheckoutItems();
