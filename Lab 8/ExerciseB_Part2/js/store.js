document.addEventListener("DOMContentLoaded", function () {
  const cart = [];
  const badgeEl = document.getElementById("cartCount");
  const cartItemsEl = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotal");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toast = toastEl ? new bootstrap.Toast(toastEl) : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }
    if (!cartItemsEl || !cartTotalEl) return;

    if (cart.length === 0) {
      cartItemsEl.innerHTML =
        '<li class="list-group-item text-muted">Your cart is empty.</li>';
      cartTotalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cartItemsEl.innerHTML = cart
      .map(function (item) {
        total += item.price;
        return (
          '<li class="list-group-item d-flex justify-content-between align-items-center">' +
          "<span>" +
          item.name +
          "</span>" +
          "<strong>RM " +
          item.price.toFixed(2) +
          "</strong>" +
          "</li>"
        );
      })
      .join("");
    cartTotalEl.textContent = "RM " + total.toFixed(2);
  }

  document.querySelectorAll(".add-to-cart-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-name");
      const price = parseFloat(btn.getAttribute("data-price")) || 0;
      cart.push({ name: name, price: price });
      renderCart();

      if (toast && toastBodyEl) {
        toastBodyEl.textContent = name + " added to cart.";
        toast.show();
      }
    });
  });

  renderCart();
});
