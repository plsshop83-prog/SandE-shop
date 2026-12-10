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
