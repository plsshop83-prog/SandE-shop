const cart = [];

const cartButton = document.querySelector(".cart");
const cartCount = cartButton.querySelector("span");
const products = document.querySelectorAll(".product-card");

function updateCart() {
  cartCount.textContent = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  localStorage.setItem("se-cart", JSON.stringify(cart));
}

products.forEach((product) => {
  const name = product.querySelector("h3").textContent;
  const priceText = product.querySelector("strong").textContent;
  const price = Number(priceText.replace(/[^\d]/g, ""));

  const button = product.querySelector("button");
  button.textContent = "افزودن به سبد خرید";

  button.addEventListener("click", () => {
    const existing = cart.find((item) => item.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();
    alert(name + " به سبد خرید اضافه شد.");
  });
});

updateCart();
// نمایش سبد خرید
const cartPanel = document.createElement("div");
cartPanel.className = "cart-panel";

cartPanel.innerHTML = `
  <h2>سبد خرید شما</h2>
  <div class="cart-items"></div>
  <p class="cart-total">مجموع: ۰ تومان</p>
  <button class="close-cart">بستن</button>
`;

document.body.appendChild(cartPanel);

function showCart() {
  const itemsContainer = cartPanel.querySelector(".cart-items");

  itemsContainer.innerHTML = "";

  cart.forEach((item) => {
    const row = document.createElement("p");
    row.textContent =
      item.name + " × " + item.quantity +
      " — " + (item.price * item.quantity).toLocaleString("fa-IR") +
      " تومان";

    itemsContainer.appendChild(row);
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartPanel.querySelector(".cart-total").textContent =
    "مجموع: " + total.toLocaleString("fa-IR") + " تومان";

  cartPanel.style.display = "block";
}

cartButton.addEventListener("click", showCart);

cartPanel.querySelector(".close-cart").addEventListener("click", () => {
  cartPanel.style.display = "none";
});
