// ====== Données (modifie / ajoute tes restaurants ici) ======
const review=document.getElementById("review")
console.log(review)
/*const restaurants = [
  { note: "", emplacement: "", statutentreprise: ""},
  { name: "Trattoria Bella", city: "Valence", cuisine: "Italienne", price: 2, rating: 4.2, vegetarian: true, terrace: true, emoji: "🍝", desc: "Pâtes fraîches maison et pizzas au feu de bois." },
  { name: "Sakura", city: "Grenoble", cuisine: "Japonaise", price: 3, rating: 4.7, vegetarian: true, terrace: false, emoji: "🍣", desc: "Sushis, sashimis et ramen préparés à la minute." },
  { name: "Le Petit Maghreb", city: "Valence", cuisine: "Maghrébine", price: 1, rating: 4.3, vegetarian: true, terrace: false, emoji: "🥘", desc: "Tajines et couscous généreux à petit prix." },
  { name: "Burger Factory", city: "Lyon", cuisine: "Burger", price: 1, rating: 3.9, vegetarian: true, terrace: true, emoji: "🍔", desc: "Burgers maison, frites fraîches et milkshakes." },
  { name: "Taj Mahal", city: "Grenoble", cuisine: "Indienne", price: 2, rating: 4.4, vegetarian: true, terrace: false, emoji: "🍛", desc: "Currys parfumés, naans au fromage et lassi." },
  { name: "La Table d'Émilie", city: "Valence", cuisine: "Française", price: 3, rating: 4.8, vegetarian: false, terrace: true, emoji: "🍷", desc: "Cuisine gastronomique de saison, menu dégustation." },
  { name: "El Camino", city: "Lyon", cuisine: "Mexicaine", price: 1, rating: 4.0, vegetarian: true, terrace: true, emoji: "🌮", desc: "Tacos, burritos et guacamole fait minute." },
  { name: "Pho 79", city: "Valence", cuisine: "Vietnamienne", price: 1, rating: 4.1, vegetarian: true, terrace: false, emoji: "🍜", desc: "Soupes phở, bò bún et nems croustillants." },
  { name: "Bistro du Port", city: "Lyon", cuisine: "Française", price: 2, rating: 4.1, vegetarian: false, terrace: true, emoji: "🐟", desc: "Poissons du jour et fruits de mer en bord de Saône." },
  { name: "Green Garden", city: "Grenoble", cuisine: "Végétarienne", price: 2, rating: 4.6, vegetarian: true, terrace: true, emoji: "🥗", desc: "Bowls, salades et plats 100 % végétaux." },
  { name: "Osaka Ramen", city: "Valence", cuisine: "Japonaise", price: 2, rating: 4.3, vegetarian: false, terrace: false, emoji: "🍥", desc: "Ramen au bouillon mijoté 12 heures." },
  { name: "La Pizza di Napoli", city: "Lyon", cuisine: "Italienne", price: 1, rating: 4.4, vegetarian: true, terrace: false, emoji: "🍕", desc: "Vraie pizza napolitaine à la pâte longuement levée." },
  { name: "Casa Paella", city: "Grenoble", cuisine: "Espagnole", price: 2, rating: 4.2, vegetarian: false, terrace: true, emoji: "🥘", desc: "Paella, tapas et sangria dans une ambiance conviviale." },
  { name: "Le Comptoir Grec", city: "Valence", cuisine: "Grecque", price: 1, rating: 4.0, vegetarian: true, terrace: true, emoji: "🥙", desc: "Gyros, moussaka et salade grecque à emporter ou sur place." },
  { name: "Dragon d'Or", city: "Lyon", cuisine: "Chinoise", price: 2, rating: 3.8, vegetarian: true, terrace: false, emoji: "🥡", desc: "Dim sum, canard laqué et woks traditionnels." },
  { name: "Bangkok Street", city: "Grenoble", cuisine: "Thaïlandaise", price: 2, rating: 4.5, vegetarian: true, terrace: false, emoji: "🍲", desc: "Pad thaï, curry vert et soupe tom yum épicée." },
  { name: "L'Atelier Gourmand", city: "Lyon", cuisine: "Française", price: 3, rating: 4.9, vegetarian: false, terrace: false, emoji: "👨‍🍳", desc: "Table étoilée, cuisine créative et accords mets-vins." },
  { name: "Crêperie Bretonne", city: "Valence", cuisine: "Française", price: 1, rating: 4.3, vegetarian: true, terrace: true, emoji: "🥞", desc: "Galettes de sarrasin et crêpes au beurre salé." },
  { name: "Istanbul Grill", city: "Grenoble", cuisine: "Turque", price: 1, rating: 4.1, vegetarian: true, terrace: false, emoji: "🍢", desc: "Kebabs, pides et baklavas faits maison." },
  { name: "Seoul Kitchen", city: "Lyon", cuisine: "Coréenne", price: 2, rating: 4.6, vegetarian: false, terrace: false, emoji: "🍱", desc: "Bibimbap, barbecue coréen et kimchi maison." },
  { name: "Le Bouchon Gourmand", city: "Valence", cuisine: "Française", price: 2, rating: 4.4, vegetarian: false, terrace: true, emoji: "🥩", desc: "Plats mijotés, viandes grillées et desserts du terroir." },
  { name: "Falafel & Co", city: "Grenoble", cuisine: "Libanaise", price: 1, rating: 4.2, vegetarian: true, terrace: true, emoji: "🧆", desc: "Mezzés, falafels croustillants et houmous onctueux." },
  { name: "Poke Bowl Lab", city: "Lyon", cuisine: "Hawaïenne", price: 2, rating: 4.0, vegetarian: true, terrace: false, emoji: "🥑", desc: "Poke bowls frais à composer selon tes envies." }
];

// ====== Éléments du DOM ======
const els = {
  search: document.getElementById("search"),
  cuisine: document.getElementById("cuisine"),
  chips: document.querySelectorAll("#price-chips .chip"),
  rating: document.getElementById("rating"),
  ratingValue: document.getElementById("rating-value"),
  sort: document.getElementById("sort"),
  vegetarian: document.getElementById("vegetarian"),
  terrace: document.getElementById("terrace"),
  reset: document.getElementById("reset"),
  results: document.getElementById("results"),
  count: document.getElementById("count"),
  empty: document.getElementById("empty")
};

const selectedPrices = new Set();

// ====== Initialisation ======
function init() {
  const cuisines = [...new Set(restaurants.map(r => r.cuisine))].sort((a, b) => a.localeCompare(b, "fr"));
  cuisines.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    els.cuisine.appendChild(opt);
  });

  [els.search, els.cuisine, els.rating, els.sort, els.vegetarian, els.terrace]
    .forEach(el => el.addEventListener("input", render));

  els.chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const p = Number(chip.dataset.price);
      if (selectedPrices.has(p)) selectedPrices.delete(p);
      else selectedPrices.add(p);
      chip.classList.toggle("active");
      render();
    });
  });

  els.reset.addEventListener("click", resetFilters);
  render();
}

function resetFilters() {
  els.search.value = "";
  els.cuisine.value = "";
  els.rating.value = 0;
  els.sort.value = "rating";
  els.vegetarian.checked = false;
  els.terrace.checked = false;
  selectedPrices.clear();
  els.chips.forEach(c => c.classList.remove("active"));
  render();
}

// Retire les accents pour une recherche plus souple
const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ====== Filtrage + tri ======
function getFiltered() {
  const q = normalize(els.search.value.trim());
  const cuisine = els.cuisine.value;
  const minRating = Number(els.rating.value);

  const list = restaurants.filter(r => {
    const text = normalize(`${r.name} ${r.city} ${r.cuisine} ${r.desc}`);
    return (
      (!q || text.includes(q)) &&
      (!cuisine || r.cuisine === cuisine) &&
      (selectedPrices.size === 0 || selectedPrices.has(r.price)) &&
      r.rating >= minRating &&
      (!els.vegetarian.checked || r.vegetarian) &&
      (!els.terrace.checked || r.terrace)
    );
  });

  const sorts = {
    "rating": (a, b) => b.rating - a.rating,
    "price-asc": (a, b) => a.price - b.price || b.rating - a.rating,
    "price-desc": (a, b) => b.price - a.price || b.rating - a.rating,
    "name": (a, b) => a.name.localeCompare(b.name, "fr")
  };
  return list.sort(sorts[els.sort.value]);
}

// ====== Affichage ======
function render() {
  els.ratingValue.textContent = Number(els.rating.value).toFixed(1);
  const list = getFiltered();

  els.results.innerHTML = list.map(r => `
    <article class="card">
      <div class="card-img" aria-hidden="true">${r.emoji}</div>
      <div class="card-body">
        <div class="card-title">
          <h3>${r.name}</h3>
          <span class="rating">★ ${r.rating.toFixed(1)}</span>
        </div>
        <div class="meta">${r.cuisine} · ${"€".repeat(r.price)} · ${r.city}</div>
        <p class="desc">${r.desc}</p>
        <div class="tags">
          ${r.vegetarian ? '<span class="tag">🌱 Végétarien</span>' : ""}
          ${r.terrace ? '<span class="tag">☀️ Terrasse</span>' : ""}
        </div>
      </div>
    </article>
  `).join("");

  els.count.textContent = `${list.length} restaurant${list.length > 1 ? "s" : ""} trouvé${list.length > 1 ? "s" : ""}`;
  els.empty.hidden = list.length > 0;
}

init();
*/