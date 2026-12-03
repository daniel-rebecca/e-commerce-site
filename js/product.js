const productId = Number(window.location.search.split("=")[1]);

const selectedProduct = products.find(function(product) {
    return product.id === productId;
});

const productImage = document.getElementById("productImage");
const productCategory = document.getElementById("productCategory");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const oldPrice = document.getElementById("oldPrice");
const productDescription = document.getElementById("productDescription");
const productSize = document.getElementById("productSize");
const productColor = document.getElementById("productColor");
const productQuantity = document.getElementById("productQuantity");
const productStock = document.getElementById("productStock");
const addToCart = document.getElementById("addToCart");
const productDetails = document.getElementById("productDetails");

if(selectedProduct) {
    productImage.src = selectedProduct.image;
    productImage.alt = selectedProduct.name;

    productCategory.textContent=selectedProduct.category;
    productName.textContent = selectedProduct.name;

    productPrice.textContent ="#" + selectedProduct.price.toLocaleString();

    productDescription.textContent = selectedProduct.description;
    
    productStock.textContent = "Available stock: " + selectedProduct.stock;

    if(selectedProduct.oldPrice) {
        oldPrice.textContent = "#" + selectedProduct.oldPrice.toLocaleString(); 
    } else{
        oldPrice.style.display ="none";
    }

    selectedProduct.sizes.forEach(function(size) {
        productSize.innerHTML += `<option value="${size}">${size}</option>`;
    });

    selectedProduct.colors.forEach(function(color) {
        productColor.innerHTML += `<option value="${color}">${color}</option>`;
    });
} else {
    productName.textContent = "Product not found";
    productDetails.innerHTML = "<h2>Sorry, this product is unavailable</h2>"
}



addToCart.addEventListener("click", function () {
    const size = productSize.value;
    const color = productColor.value;
    const quantity = Number(productQuantity.value);

    if(selectedProduct && size !== "" && color !== "" && quantity > 0)
    {
        const cart = JSON.parse(sessionStorage.getItem("elvareCart")) || [];
        const cartItem = {
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            image: selectedProduct.image,
            size: size,
            color: color,
            quantity: quantity
        };
        cart.push(cartItem);
        
    sessionStorage.setItem("elvareCart", JSON.stringify(cart));
    alert("product added to cart successfully!");
    } else{
        alert("Please select a size, color and valid quantity");
    }
});