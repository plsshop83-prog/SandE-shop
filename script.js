
// =================================
// S&E ELECTRONICS STORE
// Main JavaScript
// =================================

const products = [
  ...document.querySelectorAll(".product-card")
];

let cart = JSON.parse(localStorage.getItem("se-cart") || "[]");

const searchInput = document.querySelector(".search input");
const cartButton = document.querySelector(".cart");

// تبدیل اعداد فارسی به انگلیسی
function toEnglishNumber(value) {
  return String(value)
    .replace(/[۰-۹]/g, digit =>
      "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)
    )
    .replace(/,/g, "")
    .replace(/٬/g, "");
}

// تبدیل قیمت به عدد
function getPrice(value) {
  const number = Number(toEnglishNumber(value).replace(/[^\d]/g, ""));
  return Number.isFinite(number) ? number : 0;
}

// نمایش قیمت به فارسی
function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

// ذخیره سبد خرید
function saveCart() {
  localStorage.setItem("se-cart", JSON.stringify(cart));
}

// به‌روزرسانی شمارنده
function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  cartButton.innerHTML = `سبد خرید <span>${new Intl.NumberFormat("fa-IR").format(count)}</span>`;
}

// اضافه کردن محصول
products.forEach((product, index) => {
  const title = product.querySelector("h3").textContent.trim();
  const price = getPrice(product.querySelector("strong").textContent);

  product.dataset.id = index;

  const button = product.querySelector("button");
  button.textContent = "افزودن به سبد خرید";

  button.addEventListener("click", () => {
    const existing = cart.find(item => item.id === index);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        id: index,
        title,
        price,
        quantity: 1
      });
    }

    saveCart();
    updateCartCount();

    button.textContent = "به سبد اضافه شد ✓";

    setTimeout(() => {
      button.textContent = "افزودن به سبد خرید";
    }, 1200);
  });
});

// جستجوی محصولات
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  products.forEach(product => {
    const title = product.textContent.toLowerCase();
    product.style.display = title.includes(query) ? "" : "none";
  });
});

// ساخت پنجره سبد خرید
const cartPanel = document.createElement("div");

cartPanel.className = "cart-panel";

cartPanel.innerHTML = `
  <div class="cart-header">
    <h2>سبد خرید S&E</h2>
    <button class="close-cart">×</button>
  </div>
  <div class="cart-items"></div>
  <div class="cart-footer">
    <h3 class="cart-total"></h3>
    <button class="clear-cart">خالی کردن سبد خرید</button>
  </div>
`;

document.body.appendChild(cartPanel);

// نمایش سبد خرید
function renderCart() {
  const container = cartPanel.querySelector(".cart-items");
  const totalElement = cartPanel.querySelector(".cart-total");

  container.innerHTML = "";

  if (cart.length === 0) {
    container.textContent = "سبد خرید شما خالی است.";
    totalElement.textContent = "مجموع: ۰ تومان";
    return;
  }

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = item.title;

    const price = document.createElement("p");
    price.textContent = formatPrice(item.price);

    info.append(name, price);

    const controls = document.createElement("div");
    controls.className = "cart-controls";

    const decrease = document.createElement("button");
    decrease.textContent = "−";

    const quantity = document.createElement("span");
    quantity.textContent = new Intl.NumberFormat("fa-IR").format(item.quantity);

    const increase = document.createElement("button");
    increase.textContent = "+";

    const remove = document.createElement("button");
    remove.textContent = "حذف";

    decrease.addEventListener("click", () => {
      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== item.id);
      }

      refreshCart();
    });

    increase.addEventListener("click", () => {
      item.quantity++;
      refreshCart();
    });

    remove.addEventListener("click", () => {
      cart = cart.filter(product => product.id !== item.id);
      refreshCart();
    });

    controls.append(decrease, quantity, increase, remove);
    row.append(info, controls);
    container.appendChild(row);
  });

  totalElement.textContent = "مجموع: " + formatPrice(total);
}

function refreshCart() {
  saveCart();
  updateCartCount();
  renderCart();
}

// باز کردن سبد
cartButton.addEventListener("click", () => {
  renderCart();
  cartPanel.classList.add("active");
});

// بستن سبد
cartPanel.querySelector(".close-cart").addEventListener("click", () => {
  cartPanel.classList.remove("active");
});

// خالی کردن سبد
cartPanel.querySelector(".clear-cart").addEventListener("click", () => {
  cart = [];
  refreshCart();
});

// راه‌اندازی اولیه
updateCartCount();
renderCart();

console.log("S&E Store is ready!");
