
const products = [
  // ENTRÉES
  {
    name: "Samoussa (x3)",
    category: "Entrées",
    price: 400,
    description: "Croustillant et savoureux.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
  },
  {
    name: "Brochette Tandoori (x3)",
    category: "Entrées",
    price: 600,
    description: "Brochettes aux épices indiennes.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0"
  },
  {
    name: "Brochette Curry (x3)",
    category: "Entrées",
    price: 600,
    description: "Saveur curry délicieuse.",
    image: "https://images.unsplash.com/photo-1532634896-26909d0d4b6d"
  },
  {
    name: "Nuggets (x4)",
    category: "Entrées",
    price: 350,
    description: "Poulet croustillant.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710"
  },
  {
    name: "Nuggets (x6)",
    category: "Entrées",
    price: 450,
    description: "Poulet croustillant.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710"
  },
  {
    name: "Nuggets (x9)",
    category: "Entrées",
    price: 600,
    description: "Poulet croustillant.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710"
  },

  // BOWLS
  {
    name: "Chicken Massala",
    category: "Bowls",
    price: 850,
    description: "Riz et poulet aux épices massala.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
  },
  {
    name: "Butter Chicken",
    category: "Bowls",
    price: 850,
    description: "Poulet crémeux et riz.",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db"
  },
  {
    name: "Chicken Curry",
    category: "Bowls",
    price: 850,
    description: "Poulet curry accompagné de riz.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641"
  },

  // SANDWICHS NAAN
  {
    name: "Chicken Tandoori",
    category: "Sandwichs Naan",
    price: 750,
    description: "Naan généreux au poulet tandoori.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },
  {
    name: "Chicken Curry",
    category: "Sandwichs Naan",
    price: 750,
    description: "Naan au poulet curry.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
  },
  {
    name: "Chicken Crousty",
    category: "Sandwichs Naan",
    price: 750,
    description: "Poulet croustillant dans un naan.",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f"
  },

  // BURGERS NAAN
  {
    name: "Burger Tandoori",
    category: "Burgers Naan",
    price: 700,
    description: "Burger naan au poulet tandoori.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },
  {
    name: "Burger Curry",
    category: "Burgers Naan",
    price: 700,
    description: "Burger naan aux saveurs curry.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a"
  },
  {
    name: "Burger Crousty",
    category: "Burgers Naan",
    price: 700,
    description: "Burger naan croustillant.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },

  // NAANIZZAS
  {
    name: "Naanizza Curry",
    category: "Naanizzas",
    price: 550,
    description: "Pizza naan aux saveurs curry.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47"
  },
  {
    name: "Naanizza Tandoori",
    category: "Naanizzas",
    price: 550,
    description: "Pizza naan au poulet tandoori.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591"
  },

  // WRAPS
  {
    name: "Wrap Tandoori",
    category: "Wraps",
    price: 650,
    description: "Wrap au poulet tandoori.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f"
  },
  {
    name: "Wrap Curry",
    category: "Wraps",
    price: 650,
    description: "Wrap au poulet curry.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f"
  },
  {
    name: "Wrap Crousty",
    category: "Wraps",
    price: 650,
    description: "Wrap au poulet croustillant.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f"
  },

  // ACCOMPAGNEMENTS
  {
    name: "Frites",
    category: "Accompagnements",
    price: 200,
    description: "Portion de frites.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877"
  },
  {
    name: "Frites épicées",
    category: "Accompagnements",
    price: 250,
    description: "Frites aux épices.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877"
  },

  // BOISSONS
  {
    name: "Boisson",
    category: "Boissons",
    price: 100,
    description: "Boisson fraîche.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4"
  },

  // SAUCES
  {
    name: "Green Chutney",
    category: "Sauces",
    price: 50,
    description: "Sauce verte indienne.",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc"
  },
  {
    name: "Red Spicy",
    category: "Sauces",
    price: 50,
    description: "Sauce rouge épicée.",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc"
  },
  {
    name: "Yellow Curry",
    category: "Sauces",
    price: 50,
    description: "Sauce curry.",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc"
  },

  // MENU ENFANT
  {
    name: "Menu Enfant",
    category: "Menu Enfant",
    price: 650,
    description: "Nuggets x4, frites, yaourt et boisson.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710"
  }
];

const menuGrid = document.getElementById("menu-grid");
const categoryButtons = document.querySelectorAll(".category");

function displayProducts(category = "Tout") {

  const filteredProducts = category === "Tout"
    ? products
    : products.filter(product => product.category === category);

  menuGrid.innerHTML = filteredProducts.map(product => `
    <article class="food-card">
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="food-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="food-bottom">
          <span class="price">${product.price} DA</span>
          <span class="food-tag">${product.category}</span>
        </div>
      </div>
    </article>
  `).join("");
}

// CATEGORY FILTER
categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    categoryButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    displayProducts(button.textContent.trim());

  });

});

// INITIAL DISPLAY
displayProducts();

