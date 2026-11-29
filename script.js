
/* =====================================
   TECHZONE ONLINE SHOPPING CART
   ===================================== */

// 1. PRODUCT DETAILS

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Modern Chair",
        price: 3499,
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400"
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 1799,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 5,
        name: "Digital Camera",
        price: 5999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400"
    }
];


// 2. LOAD CART FROM LOCALSTORAGE

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("shoppingCart")
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart
            .filter(item =>
                products.some(product => product.id === item.id) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            )
            .map(item => {
                const product = products.find(
                    product => product.id === item.id
                );

                return {
                    ...product,
                    quantity: item.quantity
                };
            });

    } catch (error) {
        return [];
    }
}

let cart = loadCart();


// 3. SAVE CART

function saveCart() {
    localStorage.setItem(
        "shoppingCart",
        JSON.stringify(cart)
    );
}


// 4. DISPLAY PRODUCTS

function displayProducts(productList) {

    const container = document.getElementById(
        "products-container"
    );

    const noProducts = document.getElementById(
        "no-products"
    );

    container.innerHTML = "";

    if (productList.length === 0) {
        noProducts.hidden = false;
        return;
    }

    noProducts.hidden = true;

    productList.forEach(product => {

        container.innerHTML += `
            <div class="product">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <span class="category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p>
                    Price: ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}


// 5. SEARCH AND CATEGORY FILTER

function filterProducts() {

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const selectedCategory = document
        .getElementById("categoryFilter")
        .value;

    const filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}


// 6. ADD TO CART

function addToCart(id) {

    const product = products.find(
        item => item.id === id
    );

    const cartItem = cart.find(
        item => item.id === id
    );

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
}


// 7. INCREASE QUANTITY

function increaseQuantity(id) {

    const item = cart.find(
        item => item.id === id
    );

    if (item) {
        item.quantity++;
    }

    saveCart();
    displayCart();
}


// 8. DECREASE QUANTITY

function decreaseQuantity(id) {

    const item = cart.find(
        item => item.id === id
    );

    if (item) {

        if (item.quantity > 1) {
            item.quantity--;
        } else {
            removeFromCart(id);
            return;
        }
    }

    saveCart();
    displayCart();
}


// 9. REMOVE PRODUCT

function removeFromCart(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    saveCart();
    displayCart();
}


// 10. DISPLAY SHOPPING CART

function displayCart() {

    const cartItems = document.getElementById(
        "cart-items"
    );

    const totalItems = document.getElementById(
        "total-items"
    );

    const totalAmount = document.getElementById(
        "total-amount"
    );

    const checkoutButton = document.getElementById(
        "checkout-btn"
    );

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>${item.name}</h3>

                    <p>Price: ₹${item.price.toLocaleString("en-IN")}</p>

                    <p>Quantity: ${item.quantity}</p>

                    <p>
                        Subtotal:
                        ₹${itemTotal.toLocaleString("en-IN")}
                    </p>

                </div>

                <div class="quantity-buttons">

                    <button onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <button onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                    <button
                        class="remove-btn"
                        onclick="removeFromCart(${item.id})"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `;
    });

    totalItems.innerText = count;

    totalAmount.innerText =
        total.toLocaleString("en-IN");

    checkoutButton.disabled = cart.length === 0;
}


// 11. CALCULATE BILLING DETAILS

function calculateBilling() {

    const subtotal = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    // Free delivery for orders above ₹3000
    const deliveryCharge = subtotal === 0
        ? 0
        : subtotal >= 3000 ? 0 : 99;

    const finalAmount = subtotal + deliveryCharge;

    return {
        subtotal,
        deliveryCharge,
        finalAmount
    };
}


// 12. OPEN CHECKOUT

function openCheckout() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    document.getElementById(
        "checkout-section"
    ).hidden = false;

    document.getElementById(
        "confirmation-section"
    ).hidden = true;

    displayCheckoutSummary();

    document.getElementById(
        "checkout-section"
    ).scrollIntoView({
        behavior: "smooth"
    });
}


// 13. DISPLAY ORDER SUMMARY

function displayCheckoutSummary() {

    const checkoutItems = document.getElementById(
        "checkout-items"
    );

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        checkoutItems.innerHTML += `

            <div class="checkout-product">

                <span>
                    ${item.name} x ${item.quantity}
                </span>

                <strong>
                    ₹${itemTotal.toLocaleString("en-IN")}
                </strong>

            </div>
        `;
    });

    const bill = calculateBilling();

    document.getElementById(
        "checkout-subtotal"
    ).innerText = bill.subtotal.toLocaleString("en-IN");

    document.getElementById(
        "delivery-charge"
    ).innerText = bill.deliveryCharge;

    document.getElementById(
        "final-amount"
    ).innerText = bill.finalAmount.toLocaleString("en-IN");
}


// 14. CLOSE CHECKOUT

function closeCheckout() {

    document.getElementById(
        "checkout-section"
    ).hidden = true;

    document.getElementById(
        "cart-section"
    )?.scrollIntoView({
        behavior: "smooth"
    });
}


// 15. PLACE ORDER

document.getElementById(
    "checkout-form"
).addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        closeCheckout();
        return;
    }

    // Get customer details
    const customerName = document.getElementById(
        "customerName"
    ).value.trim();

    const customerEmail = document.getElementById(
        "customerEmail"
    ).value.trim();

    const customerPhone = document.getElementById(
        "customerPhone"
    ).value.trim();

    const customerAddress = document.getElementById(
        "customerAddress"
    ).value.trim();

    const paymentMethod = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    // Calculate final bill
    const bill = calculateBilling();

    // Generate unique order ID
    const orderId =
        "TZ" + Date.now().toString().slice(-10);

    // Create order object
    const order = {

        orderId: orderId,

        customer: {
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            address: customerAddress
        },

        products: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            subtotal: item.price * item.quantity
        })),

        subtotal: bill.subtotal,

        deliveryCharge: bill.deliveryCharge,

        totalAmount: bill.finalAmount,

        paymentMethod: paymentMethod,

        orderDate: new Date().toLocaleString("en-IN")
    };

    // Save order history
    try {

        const previousOrders = JSON.parse(
            localStorage.getItem("orders") || "[]"
        );

        if (!Array.isArray(previousOrders)) {
            throw new Error("Invalid order history");
        }

        previousOrders.push(order);

        localStorage.setItem(
            "orders",
            JSON.stringify(previousOrders)
        );

    } catch (error) {

        alert("Unable to save order. Please check browser storage.");
        return;
    }

    // Display confirmation
    document.getElementById(
        "order-id"
    ).textContent = order.orderId;

    document.getElementById(
        "order-customer"
    ).textContent = customerName;

    document.getElementById(
        "order-payment"
    ).textContent = paymentMethod;

    document.getElementById(
        "order-total"
    ).textContent =
        bill.finalAmount.toLocaleString("en-IN");

    // Clear shopping cart
    cart = [];

    saveCart();

    displayCart();

    // Reset form
    document.getElementById(
        "checkout-form"
    ).reset();

    // Hide checkout and show confirmation
    document.getElementById(
        "checkout-section"
    ).hidden = true;

    document.getElementById(
        "confirmation-section"
    ).hidden = false;

    document.getElementById(
        "confirmation-section"
    ).scrollIntoView({
        behavior: "smooth"
    });

});


// 16. CONTINUE SHOPPING

function continueShopping() {

    document.getElementById(
        "confirmation-section"
    ).hidden = true;

    document.getElementById(
        "searchInput"
    ).value = "";

    document.getElementById(
        "categoryFilter"
    ).value = "All";

    displayProducts(products);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// 17. INITIAL PAGE LOAD

displayProducts(products);

displayCart();
