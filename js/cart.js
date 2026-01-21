let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Elementos
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Botones
document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", e => {
        e.preventDefault();

        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);

        addToCart(name, price);
    });
});

document.getElementById("verCarrito").addEventListener("click", e => {
    e.preventDefault();
    renderCart();
    cartModal.style.display = "flex";
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartModal.style.display = "none";
});

document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
});

// Funciones

function addToCart(name, price) {
    const existing = cart.find(p => p.name === name);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    saveCart();
    updateCount();
}

function removeFromCart(name) {
    cart = cart.filter(p => p.name !== name);
    saveCart();
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(p => {
        total += p.price * p.qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${p.name} x${p.qty}</span>
                <span>$${p.price * p.qty}</span>
                <button onclick="removeFromCart('${p.name}')">quitar</button>
            </div>
        `;
    });

    cartTotal.textContent = total;
}

function updateCount() {
    const count = cart.reduce((sum, p) => sum + p.qty, 0);
    cartCount.textContent = count;
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

updateCount();
