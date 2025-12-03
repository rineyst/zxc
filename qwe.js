document.addEventListener("DOMContentLoaded", () => {

  const addBtns = document.querySelectorAll(".add-btn");
  const cartBtn = document.getElementById("cart-btn");
  const cartCount = document.getElementById("cart-count");
  const cartModal = document.getElementById("cart-modal");
  const closeCart = document.getElementById("close-cart");
  const cartItemsEl = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  const checkoutBtn = document.getElementById("checkout-btn");

  let cart = [];

  addBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);

      const item = cart.find(i => i.id === id);

      if (item) item.qty++;
      else cart.push({ id, name, price, qty: 1 });

      updateCart();
    });
  });

  function updateCart() {
    cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);

    cartItemsEl.innerHTML = "";

    cart.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <span>${item.name} × ${item.qty}</span>
        <span>${item.price * item.qty} ₽</span>
      `;
      cartItemsEl.appendChild(div);
    });

    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    totalPriceEl.textContent = total + " ₽";
  }

  cartBtn.addEventListener("click", () => {
    cartModal.classList.remove("hidden");
  });

  closeCart.addEventListener("click", () => {
    cartModal.classList.add("hidden");
  });

  checkoutBtn.addEventListener("click", () => {
    alert("Заказ оформлен!");
    cart = [];
    updateCart();
    cartModal.classList.add("hidden");
  });

});