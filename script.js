
// =====================================
// BOLLY FOOD - PRODUCTS
// =====================================

const products = [
  // ENTRÉES
  {
    id: "samoussa", category: "Entrées", price: 400,
    image: "samoussa.jpg", fr: "Samoussa ×3", ar: "سمبوسة ×3",
    descFr: "Délicieux samoussas croustillants.",
    descAr: "سمبوسة هندية مقرمشة."
  },
  {
    id: "brochette-tandoori", category: "Entrées", price: 600,
    image: "brochettes-tandoori.jpg",
    fr: "Brochettes Tandoori ×3", ar: "أسياخ تندوري ×3",
    descFr: "Brochettes marinées aux épices tandoori.",
    descAr: "أسياخ دجاج متبلة بتوابل التندوري."
  },
  {
    id: "brochette-curry", category: "Entrées", price: 600,
    image: "brochettes-curry.jpg",
    fr: "Brochettes Curry ×3", ar: "أسياخ كاري ×3",
    descFr: "Brochettes aux saveurs curry.",
    descAr: "أسياخ بتوابل الكاري."
  },
  {
    id: "nuggets-4", category: "Entrées", price: 350,
    image: "nuggets.jpg", fr: "Nuggets ×4", ar: "ناغتس ×4",
    descFr: "4 pièces de nuggets croustillants.",
    descAr: "4 قطع دجاج مقرمشة."
  },
  {
    id: "nuggets-6", category: "Entrées", price: 450,
    image: "nuggets.jpg", fr: "Nuggets ×6", ar: "ناغتس ×6",
    descFr: "6 pièces de nuggets croustillants.",
    descAr: "6 قطع دجاج مقرمشة."
  },
  {
    id: "nuggets-9", category: "Entrées", price: 600,
    image: "nuggets.jpg", fr: "Nuggets ×9", ar: "ناغتس ×9",
    descFr: "9 pièces de nuggets croustillants.",
    descAr: "9 قطع دجاج مقرمشة."
  },

  // BOWLS
  {
    id: "massala", category: "Bowls", price: 850,
    image: "chicken-massala.jpg",
    fr: "Chicken Massala", ar: "دجاج ماسالا",
    descFr: "Poulet aux épices massala.",
    descAr: "دجاج بتوابل الماسالا."
  },
  {
    id: "butter-chicken", category: "Bowls", price: 850,
    image: "bowl-butter-chicken.jpg",
    fr: "Butter Chicken", ar: "دجاج بالزبدة",
    descFr: "Poulet dans une sauce crémeuse au beurre.",
    descAr: "دجاج بصلصة الزبدة الكريمية."
  },
  {
    id: "chicken-curry", category: "Bowls", price: 850,
    image: "chicken-curry.jpg",
    fr: "Chicken Curry", ar: "دجاج بالكاري",
    descFr: "Poulet mijoté aux épices curry.",
    descAr: "دجاج مطهو بتوابل الكاري."
  },

  // SANDWICHS NAAN
  {
    id: "naan-tandoori", category: "Sandwichs Naan", price: 750,
    image: "naan-tandoori.jpg",
    fr: "Chicken Tandoori", ar: "دجاج تندوري",
    descFr: "Sandwich naan au poulet tandoori.",
    descAr: "ساندويتش نان بدجاج التندوري."
  },
  {
    id: "naan-curry", category: "Sandwichs Naan", price: 750,
    image: "naan-curry.jpg",
    fr: "Chicken Curry", ar: "دجاج بالكاري",
    descFr: "Sandwich naan au poulet curry.",
    descAr: "ساندويتش نان بدجاج الكاري."
  },
  {
    id: "naan-crousty", category: "Sandwichs Naan", price: 750,
    image: "naan-crousty.jpg",
    fr: "Chicken Crousty", ar: "دجاج كروستي",
    descFr: "Sandwich naan au poulet croustillant.",
    descAr: "ساندويتش نان بالدجاج المقرمش."
  },

  // BURGERS NAAN
  {
    id: "burger-tandoori", category: "Burgers Naan", price: 700,
    image: "burger-tandoori.jpg",
    fr: "Burger Tandoori", ar: "برغر تندوري",
    descFr: "Burger naan au poulet tandoori.",
    descAr: "برغر نان بدجاج التندوري."
  },
  {
    id: "burger-curry", category: "Burgers Naan", price: 700,
    image: "burger-curry.jpg",
    fr: "Burger Curry", ar: "برغر كاري",
    descFr: "Burger naan aux saveurs curry.",
    descAr: "برغر نان بنكهة الكاري."
  },
  {
    id: "burger-crousty", category: "Burgers Naan", price: 700,
    image: "burger-crousty.jpg",
    fr: "Burger Crousty", ar: "برغر كروستي",
    descFr: "Burger naan au poulet croustillant.",
    descAr: "برغر نان بالدجاج المقرمش."
  },

  // NAANIZZAS
  {
    id: "naanizza-curry", category: "Naanizzas", price: 550,
    image: "naanizza-curry.jpg",
    fr: "Naanizza Curry", ar: "نانيتزا كاري",
    descFr: "Naan pizza aux saveurs curry.",
    descAr: "نان بيتزا بنكهة الكاري."
  },
  {
    id: "naanizza-tandoori", category: "Naanizzas", price: 550,
    image: "naanizza-tandoori.jpg",
    fr: "Naanizza Tandoori", ar: "نانيتزا تندوري",
    descFr: "Naan pizza au poulet tandoori.",
    descAr: "نان بيتزا بدجاج التندوري."
  },

  // ACCOMPAGNEMENTS
  {
    id: "fries", category: "Accompagnements", price: 200,
    image: "fries.jpg", fr: "Frites", ar: "بطاطا مقلية",
    descFr: "Frites classiques.",
    descAr: "بطاطا مقلية كلاسيكية."
  },
  {
    id: "spicy-fries", category: "Accompagnements", price: 250,
    image: "spicy-fries.jpg",
    fr: "Frites épicées", ar: "بطاطا حارة",
    descFr: "Frites relevées aux épices.",
    descAr: "بطاطا مقلية بالتوابل الحارة."
  },

  // BOISSONS
  {
    id: "drink", category: "Boissons", price: 100,
    image: null, fr: "Boisson", ar: "مشروب",
    descFr: "Boisson fraîche.",
    descAr: "مشروب منعش."
  },

  // SAUCES
  {
    id: "green-chutney", category: "Sauces", price: 50,
    image: null, fr: "Green Chutney", ar: "صلصة خضراء",
    descFr: "Sauce verte indienne.",
    descAr: "صلصة هندية خضراء."
  },
  {
    id: "red-spicy", category: "Sauces", price: 50,
    image: null, fr: "Red Spicy", ar: "صلصة حمراء حارة",
    descFr: "Sauce rouge épicée.",
    descAr: "صلصة حمراء حارة."
  },
  {
    id: "yellow-curry", category: "Sauces", price: 50,
    image: null, fr: "Yellow Curry", ar: "صلصة كاري صفراء",
    descFr: "Sauce curry jaune.",
    descAr: "صلصة الكاري الصفراء."
  },

  // MENU ENFANT
  {
    id: "kids-menu", category: "Menu Enfant", price: 650,
    image: "kids-menu.jpg",
    fr: "Menu Enfant", ar: "وجبة الأطفال",
    descFr: "Un menu spécial pour les enfants.",
    descAr: "وجبة خاصة بالأطفال."
  }
];

// =====================================
// TRANSLATIONS
// =====================================

const translations = {
  fr: {
    navHome: "Accueil",
    navMenu: "Menu",
    navAbout: "À propos",
    navContact: "Contact",

    heroEyebrow: "INDIAN STREET FOOD",
    heroTitle: "A TASTE OF INDIA.",
    heroText: "Découvrez une explosion de saveurs et de couleurs.",
    heroButton: "Découvrir notre menu",
    heroScroll: "SCROLL TO DISCOVER",

    menuEyebrow: "NOS SPÉCIALITÉS",
    menuTitle: "Notre Menu",
    menuText: "Explorez nos spécialités indiennes.",

    aboutEyebrow: "NOTRE UNIVERS",
    aboutTitle: "Bienvenue chez BOLLY FOOD",
    aboutText: "Une expérience de street food inspirée des saveurs de l'Inde.",

    contactEyebrow: "RENDEZ-VOUS",
    contactTitle: "Retrouvez-nous",
    contactText: "Venez découvrir nos spécialités à Annaba.",
    phoneButton: "Nous appeler",
    location: "Annaba, Algérie",

    footerText: "Tous droits réservés.",

    cartTitle: "Mon panier",
    cartTotal: "Total",
    cartOrder: "Commander sur WhatsApp",
    cartNote: "Votre commande sera confirmée par téléphone.",
    cartEmpty: "Votre panier est vide.",
    addButton: "Ajouter au panier",
    whatsappMissing: "Le numéro WhatsApp du restaurant sera ajouté prochainement.",

    all: "Tout",

    categories: {
      "Entrées": "Entrées",
      "Bowls": "Bowls",
      "Sandwichs Naan": "Sandwichs Naan",
      "Burgers Naan": "Burgers Naan",
      "Naanizzas": "Naanizzas",
      "Accompagnements": "Accompagnements",
      "Boissons": "Boissons",
      "Sauces": "Sauces",
      "Menu Enfant": "Menu Enfant"
    }
  },

  ar: {
    navHome: "الرئيسية",
    navMenu: "القائمة",
    navAbout: "من نحن",
    navContact: "اتصل بنا",

    heroEyebrow: "مأكولات الشارع الهندية",
    heroTitle: "نكهة الهند بين يديك.",
    heroText: "اكتشفوا تجربة مليئة بالنكهات والألوان.",
    heroButton: "اكتشف قائمتنا",
    heroScroll: "اكتشف المزيد",

    menuEyebrow: "تخصصاتنا",
    menuTitle: "قائمة الطعام",
    menuText: "اكتشفوا أشهى أطباقنا الهندية.",

    aboutEyebrow: "عالمنا",
    aboutTitle: "مرحباً بكم في BOLLY FOOD",
    aboutText: "تجربة مأكولات الشارع مستوحاة من نكهات الهند.",

    contactEyebrow: "زورونا",
    contactTitle: "تواصلوا معنا",
    contactText: "اكتشفوا تخصصاتنا في عنابة.",
    phoneButton: "اتصل بنا",
    location: "عنابة، الجزائر",

    footerText: "جميع الحقوق محفوظة.",

    cartTitle: "سلة المشتريات",
    cartTotal: "المجموع",
    cartOrder: "اطلب عبر واتساب",
    cartNote: "سيتم تأكيد طلبكم عبر الهاتف.",
    cartEmpty: "سلتك فارغة حالياً.",
    addButton: "أضف إلى السلة",
    whatsappMissing: "سيتم إضافة رقم واتساب المطعم لاحقاً.",

    all: "الكل",

    categories: {
      "Entrées": "المقبلات",
      "Bowls": "الباول",
      "Sandwichs Naan": "ساندويتش نان",
      "Burgers Naan": "برغر نان",
      "Naanizzas": "نانيتزا",
      "Accompagnements": "المرافقات",
      "Boissons": "المشروبات",
      "Sauces": "الصلصات",
      "Menu Enfant": "وجبة الأطفال"
    }
  }
};

// =====================================
// GLOBAL VARIABLES
// =====================================

let currentLanguage =
  localStorage.getItem("bolly-language") || "fr";

if (!translations[currentLanguage]) {
  currentLanguage = "fr";
}

let activeCategory = "all";

const validProductIds = new Set(products.map(p => p.id));

let cart = [];

try {
  const savedCart = JSON.parse(
    localStorage.getItem("bolly-cart")
  );

  if (Array.isArray(savedCart)) {
    cart = savedCart
      .filter(item =>
        item &&
        validProductIds.has(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
  }
} catch (error) {
  cart = [];
}

// ضع رقم المطعم هنا لاحقاً دون + أو مسافات
const WHATSAPP_NUMBER = "";

const menuGrid = document.getElementById("menuGrid");
const categoriesContainer = document.getElementById("categories");

const languageBtn = document.getElementById("languageBtn");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const whatsappOrder = document.getElementById("whatsappOrder");

// =====================================
// SAVE CART
// =====================================

function saveCart() {
  localStorage.setItem("bolly-cart", JSON.stringify(cart));
}

// =====================================
// GET PRODUCT QUANTITY
// =====================================

function getProductQuantity(productId) {
  const item = cart.find(item => item.id === productId);
  return item ? item.quantity : 0;
}

// =====================================
// RENDER CATEGORIES
// =====================================

function renderCategories() {
  const t = translations[currentLanguage];

  const categories = [
    "all",
    ...new Set(products.map(product => product.category))
  ];

  categoriesContainer.innerHTML = categories.map(category => {
    const label = category === "all"
      ? t.all
      : t.categories[category];

    const active = activeCategory === category;

    return `
      <button
        type="button"
        class="category-btn ${active ? "active" : ""}"
        data-category="${category}"
        aria-pressed="${active}">
        ${label}
      </button>
    `;
  }).join("");
}

// =====================================
// PRODUCT ACTION HTML
// =====================================

function getProductActionHTML(productId) {
  const quantity = getProductQuantity(productId);
  const t = translations[currentLanguage];

  if (quantity > 0) {
    return `
      <div class="quantity-control">

        <button
          type="button"
          data-product-action="decrease"
          data-id="${productId}"
          aria-label="Diminuer">
          −
        </button>

        <span>${quantity}</span>

        <button
          type="button"
          data-product-action="increase"
          data-id="${productId}"
          aria-label="Augmenter">
          +
        </button>

      </div>
    `;
  }

  return `
    <button
      type="button"
      class="add-to-cart"
      data-product-action="add"
      data-id="${productId}">
      ${t.addButton}
    </button>
  `;
}

// =====================================
// RENDER PRODUCTS BY CATEGORY
// =====================================

function renderProducts() {
  const categories = activeCategory === "all"
    ? [...new Set(products.map(product => product.category))]
    : [activeCategory];

  menuGrid.innerHTML = categories.map(category => {

    const categoryProducts = products.filter(
      product => product.category === category
    );

    const categoryName =
      translations[currentLanguage].categories[category];

    const productsHTML = categoryProducts.map(product => {

      const name = product[currentLanguage];

      const description = product[
        currentLanguage === "fr" ? "descFr" : "descAr"
      ];

      const imageHTML = product.image
        ? `
          <img
            class="product-image"
            src="assets/images/${product.image}"
            alt="${name}"
            loading="lazy"
            onerror="this.style.display='none'">
        `
        : "";

      return `
        <article
          class="product-card"
          data-product-card="${product.id}">

          ${imageHTML}

          <div class="product-info">

            <h3>${name}</h3>

            <p class="product-description">
              ${description}
            </p>

            <div class="product-bottom">
              <span class="product-category">${categoryName}</span>
              <span class="product-price">${product.price} DA</span>
            </div>

            <div class="product-action-area">
              ${getProductActionHTML(product.id)}
            </div>

          </div>

        </article>
      `;
    }).join("");

    return `
      <section class="menu-category-section">

        <div class="menu-category-heading">
          <span class="menu-category-title">
            ${categoryName}
          </span>

          <span class="menu-category-line"></span>
        </div>

        <div class="products-grid">
          ${productsHTML}
        </div>

      </section>
    `;

  }).join("");
}

// =====================================
// UPDATE ONE PRODUCT ONLY
// =====================================

function updateProductControls(productId) {
  const card = Array.from(
    menuGrid.querySelectorAll("[data-product-card]")
  ).find(element =>
    element.dataset.productCard === productId
  );

  if (!card) return;

  const actionArea = card.querySelector(
    ".product-action-area"
  );

  if (!actionArea) return;

  actionArea.innerHTML = getProductActionHTML(productId);
}

// =====================================
// ADD TO CART
// =====================================

function addToCart(productId) {
  const product = products.find(p => p.id === productId);

  if (!product) return;

  const existingItem = cart.find(
    item => item.id === productId
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  saveCart();

  updateProductControls(productId);
  renderCart();
}

// =====================================
// CHANGE QUANTITY
// =====================================

function changeCartQuantity(productId, amount) {
  const item = cart.find(
    p => p.id === productId
  );

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(
      p => p.id !== productId
    );
  }

  saveCart();

  updateProductControls(productId);
  renderCart();
}

// =====================================
// REMOVE PRODUCT
// =====================================

function removeFromCart(productId) {
  cart = cart.filter(
    item => item.id !== productId
  );

  saveCart();

  updateProductControls(productId);
  renderCart();
}

// =====================================
// RENDER CART
// =====================================

function renderCart() {
  const t = translations[currentLanguage];

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="cart-empty">
        ${t.cartEmpty}
      </p>
    `;
  } else {
    cartItems.innerHTML = cart.map(item => {
      const product = products.find(
        p => p.id === item.id
      );

      if (!product) return "";

      const name = product[currentLanguage];

      return `
        <div class="cart-item">

          <div class="cart-item-info">
            <h4>${name}</h4>
            <p>${product.price} DA</p>
          </div>

          <div class="cart-item-actions">

            <button
              type="button"
              data-cart-action="decrease"
              data-id="${item.id}">
              −
            </button>

            <span>${item.quantity}</span>

            <button
              type="button"
              data-cart-action="increase"
              data-id="${item.id}">
              +
            </button>

            <button
              type="button"
              data-cart-action="remove"
              data-id="${item.id}">
              ×
            </button>

          </div>

        </div>
      `;
    }).join("");
  }

  const total = cart.reduce((sum, item) => {
    const product = products.find(
      p => p.id === item.id
    );

    return sum + (
      product ? product.price * item.quantity : 0
    );
  }, 0);

  cartTotal.textContent = `${total} DA`;

  whatsappOrder.disabled = cart.length === 0;
}

// =====================================
// PRODUCT CARD EVENTS
// =====================================

menuGrid.addEventListener("click", event => {
  const button = event.target.closest(
    "[data-product-action]"
  );

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.productAction;

  if (action === "add") {
    addToCart(id);
  }

  if (action === "increase") {
    changeCartQuantity(id, 1);
  }

  if (action === "decrease") {
    changeCartQuantity(id, -1);
  }
});

// =====================================
// CART OPEN / CLOSE
// =====================================

cartBtn.addEventListener("click", () => {
  renderCart();
  cartOverlay.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) {
    cartOverlay.classList.remove("active");
  }
});

// =====================================
// CART BUTTON EVENTS
// =====================================

cartItems.addEventListener("click", event => {
  const button = event.target.closest(
    "[data-cart-action]"
  );

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.cartAction;

  if (action === "increase") {
    changeCartQuantity(id, 1);
  }

  if (action === "decrease") {
    changeCartQuantity(id, -1);
  }

  if (action === "remove") {
    removeFromCart(id);
  }
});

// =====================================
// WHATSAPP ORDER
// =====================================

whatsappOrder.addEventListener("click", () => {
  if (cart.length === 0) return;

  if (!WHATSAPP_NUMBER) {
    alert(
      translations[currentLanguage].whatsappMissing
    );
    return;
  }

  const isArabic = currentLanguage === "ar";

  let message = isArabic
    ? "مرحباً BOLLY FOOD، أريد تأكيد طلبي:\n\n"
    : "Bonjour BOLLY FOOD, je souhaite confirmer ma commande :\n\n";

  let total = 0;

  cart.forEach(item => {
    const product = products.find(
      p => p.id === item.id
    );

    if (!product) return;

    const subtotal = product.price * item.quantity;

    total += subtotal;

    message +=
      `${product[currentLanguage]} x ${item.quantity} = ${subtotal} DA\n`;
  });

  message += `\n${isArabic ? "المجموع" : "Total"} : ${total} DA`;

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});

// =====================================
// UPDATE LANGUAGE
// =====================================

function updatePageLanguage() {
  const t = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;

  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (t[key] !== undefined) {
      element.textContent = t[key];
    }
  });

  languageBtn.textContent =
    currentLanguage === "fr" ? "العربية" : "Français";

  renderCategories();
  renderProducts();
  renderCart();
}

// =====================================
// LANGUAGE BUTTON
// =====================================

languageBtn.addEventListener("click", () => {
  currentLanguage =
    currentLanguage === "fr" ? "ar" : "fr";

  localStorage.setItem(
    "bolly-language",
    currentLanguage
  );

  updatePageLanguage();
});

// =====================================
// CATEGORY FILTER
// =====================================

categoriesContainer.addEventListener("click", event => {
  const button = event.target.closest(
    "[data-category]"
  );

  if (!button) return;

  activeCategory = button.dataset.category;

  renderCategories();
  renderProducts();
});

// =====================================
// MOBILE NAVIGATION
// =====================================

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("active");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.textContent = "☰";
  });
});

// =====================================
// INITIALIZE WEBSITE
// =====================================

saveCart();
updatePageLanguage();

// FORCE WEBSITE TO START FROM TOP
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function startFromTop() {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
}

window.addEventListener("pageshow", function () {
  setTimeout(startFromTop, 100);
});

window.addEventListener("load", startFromTop);

/* ==================================
   BOLLY FOOD - SCROLL PARALLAX
================================== */

(function () {
  const smokeBackground = () => {
    const scrollAmount = Math.min(window.scrollY * 0.08, 120);

    document.documentElement.style.setProperty(
      "--parallax-y",
      `${-scrollAmount}px`
    );
  };

  let scrollFrame = null;

  window.addEventListener("scroll", function () {
    if (scrollFrame) return;

    scrollFrame = requestAnimationFrame(function () {
      smokeBackground();
      scrollFrame = null;
    });
  }, { passive: true });

  smokeBackground();
})();

/* =================================
   BOLLY FOOD - FOOD MOOD
================================= */

const foodMoodMessages = [
  "HUNGRY? LET'S GO!",
  "SPICE UP YOUR DAY!",
  "CRAVING SOMETHING BOLD?",
  "GOOD FOOD. CRAZY VIBES.",
  "TODAY IS A BOLLY DAY!",
  "READY FOR BIG FLAVORS?"
];

const foodMoodElement = document.getElementById("foodMoodText");

if (foodMoodElement) {
  let currentMood = -1;

  function changeFoodMood() {
    let nextMood;

    do {
      nextMood = Math.floor(
        Math.random() * foodMoodMessages.length
      );
    } while (nextMood === currentMood);

    currentMood = nextMood;

    foodMoodElement.classList.add("mood-changing");

    setTimeout(() => {
      foodMoodElement.textContent =
        foodMoodMessages[currentMood];

      foodMoodElement.classList.remove("mood-changing");
    }, 350);
  }

  changeFoodMood();

  setInterval(changeFoodMood, 5000);
}

// =====================================
// BOLLY FOOD - MUSIC PLAYER
// =====================================

const bollyMusic = document.getElementById("bollyMusic");
const musicToggle = document.getElementById("musicToggle");

if (bollyMusic && musicToggle) {
  const musicIcon = musicToggle.querySelector("i");
  const musicText = musicToggle.querySelector("span");

  bollyMusic.volume = 0.25;

  musicToggle.addEventListener("click", async () => {
    if (bollyMusic.paused) {
      try {
        await bollyMusic.play();

        musicIcon.className = "fa-solid fa-pause";
        musicText.textContent = "Pause";
        musicToggle.classList.add("playing");
        musicToggle.setAttribute("aria-label", "Pause music");

      } catch (error) {
        console.error("Music could not start:", error);
      }
    } else {
      bollyMusic.pause();

      musicIcon.className = "fa-solid fa-play";
      musicText.textContent = "Music";
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-label", "Play music");
    }
  });

  bollyMusic.addEventListener("ended", () => {
    musicIcon.className = "fa-solid fa-play";
    musicText.textContent = "Music";
    musicToggle.classList.remove("playing");
  });
}

