(function () {
  "use strict";

  const cart = [];
  const cartCountEl = document.getElementById("cartCount");
  const cartItemsListEl = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toastInstance = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    if (cartCountEl) {
      cartCountEl.textContent = String(cart.length);
    }

    if (cartItemsListEl) {
      cartItemsListEl.innerHTML = "";
      if (cart.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "list-group-item text-muted";
        emptyItem.textContent = "Your cart is empty.";
        cartItemsListEl.appendChild(emptyItem);
      } else {
        cart.forEach((item) => {
          const li = document.createElement("li");
          li.className = "list-group-item d-flex justify-content-between align-items-center";
          li.innerHTML = `<span>${item.name}</span><strong>RM ${item.price.toFixed(2)}</strong>`;
          cartItemsListEl.appendChild(li);
        });
      }
    }

    if (cartTotalEl) {
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      cartTotalEl.textContent = `RM ${total.toFixed(2)}`;
    }
  }

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name") || "Item";
      const price = Number(btn.getAttribute("data-price")) || 0;
      cart.push({ name, price });
      renderCart();

      if (toastBodyEl && toastInstance) {
        toastBodyEl.textContent = `${name} added to cart.`;
        toastInstance.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  renderCart();
})();
