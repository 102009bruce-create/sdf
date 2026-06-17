const menuData = [
  {
    category: "找好茶",
    items: [
      { name: "茉莉香片", medium: 30, large: 35 },
      { name: "四季春青茶", medium: 30, large: 35 },
      { name: "黃金烏龍", medium: 30, large: 35 },
      { name: "蕎麥茶", medium: 35, large: 45 },
      { name: "清香烏龍", medium: 35, large: 45 },
      { name: "日月潭紅茶", medium: 35, large: 45 },
      { name: "梅果青茶", medium: 40, large: 55 },
      { name: "柚香綠茶", medium: 40, large: 55 },
      { name: "桃花烏龍", medium: 40, large: 55 },
      { name: "冰淇淋紅茶", medium: 40, large: 55 },
      { name: "多多綠茶", medium: 40, large: 55 },
      { name: "多多檸檬綠", medium: 50, large: 65 }
    ]
  },
  {
    category: "找奶茶",
    items: [
      { name: "奶茶", medium: 40, large: 55 },
      { name: "奶綠", medium: 40, large: 55 },
      { name: "烏龍奶茶", medium: 40, large: 55 },
      { name: "珍珠奶茶", medium: 40, large: 55 },
      { name: "珍珠鮮奶茶", medium: 50, large: 65 },
      { name: "紅茶拿鐵", medium: 40, large: 55 },
      { name: "綠茶拿鐵", medium: 40, large: 55 },
      { name: "阿華田", medium: 45, large: 60 },
      { name: "紅豆粉粿鮮奶", medium: 50, large: 65 },
      { name: "杏仁凍五桐奶茶", medium: 50, large: 65 }
    ]
  },
  {
    category: "找拿鐵",
    items: [
      { name: "紅茶拿鐵", medium: 50, large: 65 },
      { name: "綠茶拿鐵", medium: 50, large: 65 },
      { name: "烏龍拿鐵", medium: 50, large: 65 },
      { name: "珍珠紅茶拿鐵", medium: 55, large: 75 },
      { name: "芋香珍珠拿鐵", medium: 55, large: 75 },
      { name: "可可芭蕾拿鐵", medium: 55, large: 75 }
    ]
  },
  {
    category: "找新鮮",
    items: [
      { name: "檸檬冬瓜", medium: 40, large: 55 },
      { name: "8冰茶", medium: 40, large: 55 },
      { name: "檸檬汁", medium: 50, large: 65 },
      { name: "金桔檸檬", medium: 50, large: 65 },
      { name: "檸檬梅子", medium: 50, large: 65 },
      { name: "柳橙綠茶", medium: 55, large: 75 },
      { name: "老實人紅柚綠", medium: 55, large: 75 }
    ]
  },
  {
    category: "季節限定",
    items: [
      { name: "仙草凍奶茶", medium: 40, large: 55 },
      { name: "綠豆沙牛奶", medium: 50, large: 65 },
      { name: "芋泥鮮奶／奶綠", medium: 50, large: 65 },
      { name: "綠豆沙", medium: 55, large: 75 },
      { name: "檸檬蘆薈", medium: 55, large: 75 },
      { name: "金桔檸檬蘆薈", medium: 55, large: 75 }
    ]
  }
];

const sweetnessOptions = ["正常糖", "少糖", "半糖", "微糖", "二分糖", "一分糖", "無糖"];
const iceOptions = ["正常冰", "少冰", "微冰", "去冰", "完全去冰", "熱"];
const sizeOptions = [
  { label: "中杯", key: "medium" },
  { label: "大杯", key: "large" }
];

const menuCategoriesEl = document.getElementById("menuCategories");
const sizeEl = document.getElementById("size");
const sweetnessEl = document.getElementById("sweetness");
const iceLevelEl = document.getElementById("iceLevel");
const selectedNameEl = document.getElementById("selectedName");
const selectedPriceEl = document.getElementById("selectedPrice");
const quantityEl = document.getElementById("quantity");
const noteEl = document.getElementById("note");
const addToCartBtn = document.getElementById("addToCartBtn");
const orderForm = document.getElementById("orderForm");
const cartListEl = document.getElementById("cartList");
const totalCountEl = document.getElementById("totalCount");
const totalPriceEl = document.getElementById("totalPrice");

let selectedDrink = null;
let selectedSizeKey = "large";
let cart = [];

function renderOptions(selectEl, options) {
  selectEl.innerHTML = options
    .map((option) => {
      if (typeof option === "string") {
        return `<option value="${option}">${option}</option>`;
      }

      return `<option value="${option.key}">${option.label}</option>`;
    })
    .join("");
}

function formatPrice(drink) {
  return `中杯 NT$ ${drink.medium} / 大杯 NT$ ${drink.large}`;
}

function renderMenu() {
  menuCategoriesEl.innerHTML = menuData
    .map(
      (group) => `
        <article class="category">
          <div class="category__header">
            <h3>${group.category}</h3>
            <span class="category__count">${group.items.length} 款</span>
          </div>
          <div class="drink-list">
            ${group.items
              .map(
                (drink) => `
                  <button
                    type="button"
                    class="drink-btn"
                    data-name="${drink.name}"
                    data-medium="${drink.medium}"
                    data-large="${drink.large}"
                  >
                    <strong>${drink.name}</strong>
                    <span>${formatPrice(drink)}</span>
                  </button>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  menuCategoriesEl.querySelectorAll(".drink-btn").forEach((button) => {
    button.addEventListener("click", () => {
      menuCategoriesEl.querySelectorAll(".drink-btn").forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      selectedDrink = {
        name: button.dataset.name,
        medium: Number(button.dataset.medium),
        large: Number(button.dataset.large)
      };

      selectedNameEl.textContent = selectedDrink.name;
      selectedPriceEl.textContent = `價格：${formatPrice(selectedDrink)}`;
      addToCartBtn.disabled = false;
    });
  });
}

function renderCart() {
  if (!cart.length) {
    cartListEl.className = "cart-list empty";
    cartListEl.innerHTML = "尚未加入任何飲品。";
    totalCountEl.textContent = "0";
    totalPriceEl.textContent = "NT$ 0";
    return;
  }

  cartListEl.className = "cart-list";
  cartListEl.innerHTML = cart
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-item__top">
            <strong>${item.name}（${item.size}）</strong>
            <strong>NT$ ${item.subtotal}</strong>
          </div>
          <p class="cart-item__meta">
            甜度：${item.sweetness}｜冰塊：${item.iceLevel}｜杯數：${item.quantity}<br />
            備註：${item.note || "無"}
          </p>
        </article>
      `
    )
    .join("");

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.subtotal, 0);
  totalCountEl.textContent = String(totalCount);
  totalPriceEl.textContent = `NT$ ${totalPrice}`;
}

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selectedDrink) return;

  const quantity = Math.max(1, Number(quantityEl.value) || 1);
  const size = sizeOptions.find((option) => option.key === selectedSizeKey)?.label || "大杯";
  const unitPrice = selectedDrink[selectedSizeKey];

  cart.push({
    name: selectedDrink.name,
    size,
    sweetness: sweetnessEl.value,
    iceLevel: iceLevelEl.value,
    quantity,
    note: noteEl.value.trim(),
    subtotal: unitPrice * quantity
  });

  noteEl.value = "";
  quantityEl.value = "1";
  renderCart();
});

sizeEl.addEventListener("change", () => {
  selectedSizeKey = sizeEl.value;
});

renderOptions(sizeEl, sizeOptions);
renderOptions(sweetnessEl, sweetnessOptions);
renderOptions(iceLevelEl, iceOptions);
renderMenu();
renderCart();
