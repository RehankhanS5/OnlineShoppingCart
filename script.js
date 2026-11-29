
// Product details
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499
    },
    {
        id: 3,
        name: "Modern Chair",
        price: 3499
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 1799
    },
    {
        id: 5,
        name: "Digital Camera",
        price: 5999
    }
];

// Shopping cart array
let cart = [];

// Add product to cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

// Increase quantity
function increaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    }

    displayCart();
}

// Decrease quantity
function decreaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            removeFromCart(id);
            return;
        }
    }

    displayCart();
}

// Remove product from cart
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    displayCart();
}

// Display cart items
function displayCart() {

    const cartItems = document.getElementById("cart-items");

    const totalItems = document.getElementById("total-items");

    const totalAmount = document.getElementById("total-amount");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Subtotal: ₹${itemTotal}</p>
                </div>

                <div class="quantity-buttons">

                    <button onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <button onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                    <button class="remove-btn"
                        onclick="removeFromCart(${item.id})">
                        Remove
                    </button>

                </div>

            </div>
        `;
    });

    totalItems.innerText = count;

    totalAmount.innerText = total.toLocaleString("en-IN");
}
