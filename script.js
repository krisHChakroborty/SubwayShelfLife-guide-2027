// Exact data from the shared Subway India shelf-life chart (origin brackets added only for Vegetables)
const shelfLifeData = [
  // Bakery / Carriers
  { name: "Bread (White/Multigrain)", category: "Bakery / Carriers", primary: "Freezer 3 months (-18°C)", thaw: "Retarder 8–12 hours", secondary: "Bread cabinet 8 hours", tertiary: "Not Applicable" },
  { name: "Cookies (Dark Chunk / Double Dark Chunk / Oatmeal & Raisins)", category: "Bakery / Carriers", primary: "Freezer 6–9 months (-18°C)", thaw: "Not Applicable", secondary: "Cookie Display 24 hours", tertiary: "Not Applicable" },
  { name: "Wraps 11.5\" (Spinach/Multigrain)", category: "Bakery / Carriers", primary: "Freezer 12 months (-18°C)", thaw: "Retarder 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Bread cabinet 12 hours" },
  { name: "Mexican Rice", category: "Bakery / Carriers", primary: "Freezer 12 months (-18°C)", thaw: "Chiller 18–24 hours", secondary: "Chiller 24/120 hours", tertiary: "Bowl 2 hours" },

  // Sauces
  { name: "Barbeque Sauce", category: "Sauces", primary: "Dry 6–9 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Biryani Sauce", category: "Sauces", primary: "Dry 6 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Chilli Mayonnaise", category: "Sauces", primary: "Dry 4 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Garlic Mayonnaise", category: "Sauces", primary: "Dry 6 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Honey Mustard Sauce", category: "Sauces", primary: "Dry 4–5 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Mint Mayonnaise", category: "Sauces", primary: "Dry 3–4 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Red Chilli Sauce", category: "Sauces", primary: "Dry 6–9 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Southwest Chipotle Mayonnaise", category: "Sauces", primary: "Dry 4–6 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Sweet Onion Sauce", category: "Sauces", primary: "Dry 6 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Tandoori Mayonnaise", category: "Sauces", primary: "Dry 4–6 months", thaw: "Pre-chill", secondary: "Chiller 72 hours", tertiary: "Not Applicable" },
  { name: "Teriyaki Sauce", category: "Sauces", primary: "Dry 6 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "FIFO 120 hours" },
  { name: "Veg Mayonnaise Regular", category: "Sauces", primary: "Dry 4–6 months", thaw: "Pre-chill", secondary: "Chiller 72 hours", tertiary: "Cambro 48 hours" },

  // Cheese
  { name: "Cheese Slice", category: "Cheese", primary: "Chiller 6 months (1–5°C)", thaw: "Not Applicable", secondary: "Chiller 120 hours", tertiary: "Cambro 48 hours" },
  { name: "Mozzarella Cheese", category: "Cheese", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },

  // Proteins / Fillings
  { name: "Aloo Patty", category: "Proteins / Fillings", primary: "Freezer 18 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Baked Aloo Patty", category: "Proteins / Fillings", primary: "Not Applicable", thaw: "Not Applicable", secondary: "Not Applicable", tertiary: "Not Applicable" },
  { name: "Baked Chicken Patty", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken 65", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken Meatball / Chicken Kofta", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken Chunks", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken Pepperoni", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken Peri Peri Mince", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken Seekh Kebab", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken Slice", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Chicken Teriyaki", category: "Proteins / Fillings", primary: "Not Applicable", thaw: "Not Applicable", secondary: "Chiller 48 hours", tertiary: "Cambro 48 hours" },
  { name: "Chicken Tikka", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Corn & Peas", category: "Proteins / Fillings", primary: "Freezer 12 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 72 hours", tertiary: "72 hours" },
  { name: "Corn & Peas (mixed with eggless mayo)", category: "Proteins / Fillings", primary: "Not Applicable", thaw: "Not Applicable", secondary: "Chiller 24 hours", tertiary: "Cambro 24 hours" },
  { name: "Egg", category: "Proteins / Fillings", primary: "Freezer 12 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 72 hours", tertiary: "Back of House chiller 72 hours" },
  { name: "Lamb Pepperoni", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Mexican Veg Patty / Mexican Bean Patty", category: "Proteins / Fillings", primary: "Freezer 12 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Mixed Beans", category: "Proteins / Fillings", primary: "Freezer 12 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Paneer Patty", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Paneer Tikka", category: "Proteins / Fillings", primary: "Freezer 6–9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Pepper Chicken", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Peri Peri Chicken", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Potato Crispers", category: "Proteins / Fillings", primary: "Freezer 18 months (-18°C)", thaw: "Chiller 24 hours", secondary: "Chiller 24 hours", tertiary: "Cambro 12 hours" },
  { name: "Smoked Chicken Strips", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Spicy Chicken Patty", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Tuna Flakes in brine", category: "Proteins / Fillings", primary: "Dry 18 months", thaw: "Not Applicable", secondary: "Not Applicable", tertiary: "Not Applicable" },
  { name: "Tuna (mixed with eggless mayonnaise)", category: "Proteins / Fillings", primary: "Not Applicable", thaw: "Not Applicable", secondary: "Chiller 48 hours", tertiary: "Cambro 48 hours" },
  { name: "Vegetable & Chickpea Patty", category: "Proteins / Fillings", primary: "Freezer 9 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Veg Shami / Shami Kebab", category: "Proteins / Fillings", primary: "Freezer 12 months (-18°C)", thaw: "Chiller 8–12 hours", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },

  // Vegetables (origin brackets)
  { name: "Cucumber (Indian / Common in India)", category: "Vegetables", primary: "Chiller 168 hours", thaw: "Pre-chill", secondary: "Chiller 48 hours", tertiary: "Cambro 48 hours" },
  { name: "Green Capsicum (Indian / Common in India)", category: "Vegetables", primary: "Chiller 120 hours", thaw: "Pre-chill", secondary: "Chiller 48 hours", tertiary: "Cambro 48 hours" },
  { name: "Jalapenos (Foreign - Mexico)", category: "Vegetables", primary: "Chiller 9 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Lettuce (Indian / Common in India)", category: "Vegetables", primary: "Chiller 120 hours", thaw: "Pre-chill", secondary: "Chiller 48 hours", tertiary: "Cambro 48 hours" },
  { name: "Olives (Foreign - Mediterranean)", category: "Vegetables", primary: "Chiller 36 months", thaw: "Pre-chill", secondary: "Chiller 168 hours", tertiary: "Cambro 168 hours" },
  { name: "Onions (Indian / Common in India)", category: "Vegetables", primary: "Dry 168 hours", thaw: "Pre-chill", secondary: "Chiller 48 hours", tertiary: "Cambro 48 hours" },
  { name: "Pickles (Foreign - Western / Global)", category: "Vegetables", primary: "Chiller 9 months", thaw: "Pre-chill", secondary: "Chiller 120 hours", tertiary: "Cambro 120 hours" },
  { name: "Tomato (Indian / Common in India)", category: "Vegetables", primary: "Chiller 120 hours", thaw: "Pre-chill", secondary: "Chiller 48 hours", tertiary: "Cambro 48 hours" },

  // Seasonings & Misc
  { name: "Honey Oats Bread Topping", category: "Seasonings & Misc", primary: "Dry 6 months", thaw: "Not Applicable", secondary: "Ambient 30 days", tertiary: "Tray End of Day" },
  { name: "Parmesan Oregano Bread Topping", category: "Seasonings & Misc", primary: "Dry 6 months", thaw: "Not Applicable", secondary: "Ambient 30 days", tertiary: "Tray End of Day" },
  { name: "Roasted Garlic Bread Topping", category: "Seasonings & Misc", primary: "Dry 6 months", thaw: "Not Applicable", secondary: "Ambient 30 days", tertiary: "Tray End of Day" },
  { name: "7 Grain Seasoning", category: "Seasonings & Misc", primary: "Dry 6 months", thaw: "Not Applicable", secondary: "Ambient 30 days", tertiary: "Tray End of Day" },
  { name: "Salt & Pepper Seasoning", category: "Seasonings & Misc", primary: "Dry 6 months", thaw: "Not Applicable", secondary: "Ambient 30 days", tertiary: "Sprinkler 168 hours" },
  { name: "White Sugar", category: "Seasonings & Misc", primary: "Dry 24 months", thaw: "Not Applicable", secondary: "Not Applicable", tertiary: "Not Applicable" },
  { name: "Brown Sugar", category: "Seasonings & Misc", primary: "Dry 36 months", thaw: "Not Applicable", secondary: "Not Applicable", tertiary: "Not Applicable" },
  { name: "Sugarfree", category: "Seasonings & Misc", primary: "Dry 36 months", thaw: "Not Applicable", secondary: "Chiller 48 hours", tertiary: "End of Day" },
  { name: "Milk - Tetra Toned", category: "Seasonings & Misc", primary: "Dry 6 months", thaw: "Not Applicable", secondary: "Ambient 72 hours", tertiary: "Milk chamber End of Day" },
  { name: "Coffee Beans", category: "Seasonings & Misc", primary: "Dry 9 months", thaw: "Not Applicable", secondary: "Chiller 48 hours", tertiary: "48 hours" },
  { name: "Cool M Cold Coffee", category: "Seasonings & Misc", primary: "Chiller 5 months", thaw: "Not Applicable", secondary: "Not Applicable", tertiary: "Not Applicable" }
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const stageFilter = document.getElementById("stageFilter");
const unitFilter = document.getElementById("unitFilter");
const tableBody = document.getElementById("tableBody");

const openMrdBtn = document.getElementById("openMrdBtn");
const closeMrdBtn = document.getElementById("closeMrdBtn");
const mrdModal = document.getElementById("mrdModal");

function formatTimeText(text, unit) {
  if (!text || text === "Not Applicable") return "Not Applicable";

  return text.replace(/(\d+)(?:–(\d+))?\s*hours\b/g, (match, h1, h2) => {
    const hrs1 = Number(h1);
    const d1 = +(hrs1 / 24).toFixed(hrs1 % 24 === 0 ? 0 : 1);

    if (h2) {
      const hrs2 = Number(h2);
      const d2 = +(hrs2 / 24).toFixed(hrs2 % 24 === 0 ? 0 : 1);
      if (unit === "hours") return `${hrs1}–${hrs2} hours`;
      if (unit === "days") return `${d1}–${d2} days`;
      return `${hrs1}–${hrs2} hours (${d1}–${d2} days)`;
    }

    if (unit === "hours") return `${hrs1} hours`;
    if (unit === "days") return `${d1} ${d1 === 1 ? "day" : "days"}`;
    return `${hrs1} hours (${d1} ${d1 === 1 ? "day" : "days"})`;
  });
}

function renderTable() {
  const query = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const stage = stageFilter.value;
  const unit = unitFilter.value;

  document.querySelectorAll("th[data-col]").forEach(th => {
    th.classList.toggle("highlight", th.dataset.col === stage);
  });

  const filtered = shelfLifeData.filter(item => {
    const matchName = item.name.toLowerCase().includes(query);
    const matchCat = cat === "All" || item.category === cat;
    return matchName && matchCat;
  });

  tableBody.innerHTML = "";

  filtered.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td data-label="Item Name"><strong>${item.name}</strong></td>
      <td data-label="Category"><span class="cat-badge">${item.category}</span></td>
      <td data-label="Primary (Sealed)" class="${stage === "primary" ? "highlight" : ""}">${formatTimeText(item.primary, unit)}</td>
      <td data-label="Thaw / Prep" class="${stage === "thaw" ? "highlight" : ""}">${formatTimeText(item.thaw, unit)}</td>
      <td data-label="Secondary (Open/Baked)" class="${stage === "secondary" ? "highlight" : ""}">${formatTimeText(item.secondary, unit)}</td>
      <td data-label="Tertiary (Front Counter/Line)" class="${stage === "tertiary" ? "highlight" : ""}">${formatTimeText(item.tertiary, unit)}</td>
    `;
    tableBody.appendChild(tr);
  });
}

// Modal Open / Close
function openModal() {
  mrdModal.classList.add("open");
  mrdModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  mrdModal.classList.remove("open");
  mrdModal.setAttribute("aria-hidden", "true");
}

openMrdBtn.addEventListener("click", openModal);
closeMrdBtn.addEventListener("click", closeModal);
mrdModal.addEventListener("click", (e) => {
  if (e.target === mrdModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

[searchInput, categoryFilter, stageFilter, unitFilter].forEach(el => {
  el.addEventListener("input", renderTable);
  el.addEventListener("change", renderTable);
});

renderTable();