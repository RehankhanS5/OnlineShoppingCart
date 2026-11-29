
// ======================================
// TECHZONE ADMIN DASHBOARD
// ======================================

// Load orders from LocalStorage
function getOrders() {

    try {
        const orders = JSON.parse(
            localStorage.getItem("orders") || "[]"
        );

        return Array.isArray(orders) ? orders : [];

    } catch (error) {
        console.error("Unable to load orders:", error);
        return [];
    }
}


// Format currency
function formatPrice(amount) {

    return Number(amount || 0).toLocaleString("en-IN");
}


// Create a safe table cell
function createCell(value) {

    const cell = document.createElement("td");

    cell.textContent = value ?? "";

    return cell;
}


// ======================================
// DISPLAY DASHBOARD STATISTICS
// ======================================

function displayStatistics() {

    const orders = getOrders();

    const totalOrders = orders.length;

    const totalSales = orders.reduce(
        (sum, order) => sum + Number(order.totalAmount || 0),
        0
    );

    const customers = new Set(
        orders.map(order => order.customer?.email?.toLowerCase())
            .filter(Boolean)
    );

    const pendingOrders = orders.filter(
        order => (order.status || "Pending") === "Pending"
    ).length;

    document.getElementById("total-orders").textContent =
        totalOrders;

    document.getElementById("total-sales").textContent =
        formatPrice(totalSales);

    document.getElementById("total-customers").textContent =
        customers.size;

    document.getElementById("pending-orders").textContent =
        pendingOrders;
}


// ======================================
// DISPLAY CUSTOMER ORDERS
// ======================================

function displayOrders() {

    const orders = getOrders();

    const table = document.getElementById("orders-table");

    const noOrders = document.getElementById("no-orders");

    const searchValue = document.getElementById(
        "orderSearch"
    ).value.toLowerCase().trim();

    const selectedStatus = document.getElementById(
        "statusFilter"
    ).value;

    table.innerHTML = "";

    const filteredOrders = orders.filter(order => {

        const customerName = order.customer?.name || "";

        const orderId = order.orderId || "";

        const status = order.status || "Pending";

        const matchesSearch =
            orderId.toLowerCase().includes(searchValue) ||
            customerName.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "All" ||
            selectedStatus === status;

        return matchesSearch && matchesStatus;
    });

    noOrders.hidden = filteredOrders.length !== 0;

    filteredOrders.forEach(order => {

        const row = document.createElement("tr");

        const products = (order.products || [])
            .map(product =>
                `${product.name} x ${product.quantity}`
            )
            .join(", ");

        const details = [
            order.orderId || "N/A",
            order.customer?.name || "N/A",
            products,
            "₹" + formatPrice(order.totalAmount),
            order.paymentMethod || "N/A",
            order.orderDate || "N/A"
        ];

        details.forEach(value => {
            row.appendChild(createCell(value));
        });

        // Status dropdown
        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        ["Pending", "Shipped", "Delivered", "Cancelled"]
            .forEach(status => {

                const option = document.createElement("option");

                option.value = status;
                option.textContent = status;

                statusSelect.appendChild(option);
            });

        statusSelect.value = order.status || "Pending";

        statusCell.appendChild(statusSelect);

        row.appendChild(statusCell);

        // Update button
        const actionCell = document.createElement("td");

        const updateButton = document.createElement("button");

        updateButton.textContent = "Update";

        updateButton.addEventListener("click", () => {

            updateOrderStatus(
                order.orderId,
                statusSelect.value
            );

        });

        actionCell.appendChild(updateButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

}


// ======================================
// UPDATE ORDER STATUS
// ======================================

function updateOrderStatus(orderId, newStatus) {

    const orders = getOrders();

    const order = orders.find(
        item => item.orderId === orderId
    );

    if (!order) {
        alert("Order not found!");
        return;
    }

    order.status = newStatus;

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    alert("Order status updated successfully!");

    loadDashboard();
}


// ======================================
// DISPLAY CUSTOMER DETAILS
// ======================================

function displayCustomers() {

    const orders = getOrders();

    const table = document.getElementById(
        "customers-table"
    );

    table.innerHTML = "";

    const customers = new Map();

    orders.forEach(order => {

        const customer = order.customer;

        if (customer?.email) {

            customers.set(
                customer.email.toLowerCase(),
                customer
            );
        }

    });

    customers.forEach(customer => {

        const row = document.createElement("tr");

        row.appendChild(
            createCell(customer.name)
        );

        row.appendChild(
            createCell(customer.email)
        );

        row.appendChild(
            createCell(customer.phone)
        );

        row.appendChild(
            createCell(customer.address)
        );

        table.appendChild(row);

    });

}


// ======================================
// LOAD COMPLETE DASHBOARD
// ======================================

function loadDashboard() {

    displayStatistics();

    displayOrders();

    displayCustomers();

}


// ======================================
// SEARCH AND FILTER EVENTS
// ======================================

document.getElementById(
    "orderSearch"
).addEventListener("input", displayOrders);


document.getElementById(
    "statusFilter"
).addEventListener("change", displayOrders);


// Initial dashboard loading
loadDashboard();
