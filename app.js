/* ================================================
   MENON'S KITCHEN — app.js
   Strict data from user. No AI-generated recipes.
   ================================================ */

/* ---- RECIPE DATA (exact as provided) ---- */
const MEALS = [
  {
    id: 1,
    day: "Day 1",
    name: "Aloo Sabji (Dhaba Style)",
    emoji: "🥔",
    type: "veg",
    servingHint: "Serves 3–4",
    ingredients: [
      "3–4 potatoes (boiled & cubed)",
      "2 onions (finely chopped)",
      "2 tomatoes (pureed)",
      "1 tbsp ginger-garlic paste",
      "2 green chilies",
      "1 tsp cumin seeds",
      "½ tsp turmeric",
      "1 tsp red chili powder",
      "1 tsp coriander powder",
      "½ tsp garam masala",
      "Salt",
      "Fresh coriander",
      "2 tbsp oil + 1 tbsp butter"
    ],
    steps: [
      "Heat oil + butter and add cumin seeds.",
      "Add onions and cook till golden brown.",
      "Add ginger-garlic paste and sauté till raw smell goes.",
      "Add tomato puree and cook till oil separates.",
      "Add turmeric, red chili powder, coriander powder, and salt.",
      "Add potatoes and mash slightly.",
      "Add little water and simmer for 5–7 minutes.",
      "Finish with garam masala and fresh coriander."
    ],
    tip: "Add a pinch of kasuri methi for restaurant taste."
  },
  {
    id: 2,
    day: "Day 2",
    name: "Paneer Butter Masala",
    emoji: "🧀",
    type: "veg",
    servingHint: "Serves 2–3",
    ingredients: [
      "200g paneer cubes",
      "2 tomatoes (puree)",
      "1 onion",
      "1 tbsp ginger-garlic paste",
      "10 cashews (paste)",
      "½ cup milk or cream",
      "1 tsp red chili powder",
      "1 tsp coriander powder",
      "½ tsp turmeric",
      "1 tsp garam masala",
      "Butter + oil"
    ],
    steps: [
      "Lightly fry paneer (optional).",
      "Heat butter and sauté onion.",
      "Add ginger-garlic paste.",
      "Add tomato puree and cook till thick.",
      "Add cashew paste and mix.",
      "Add spices.",
      "Add milk or cream and simmer.",
      "Add paneer and cook for 5 minutes."
    ],
    tip: "Add a pinch of sugar for authentic taste.",
    altOption: {
      name: "Paneer Do Pyaza (Option)",
      steps: [
        "Use same gravy base as paneer butter masala.",
        "Add sautéed large onion cubes.",
        "Add paneer and cook well."
      ]
    }
  },
  {
    id: 3,
    day: "Day 3",
    name: "Aloo Baingan",
    emoji: "🍆",
    type: "veg",
    servingHint: "Serves 2–3",
    ingredients: [
      "1 brinjal",
      "2 potatoes",
      "Mustard seeds + cumin seeds",
      "Onion, tomato",
      "Ginger-garlic paste",
      "Turmeric, red chili powder, coriander powder"
    ],
    steps: [
      "Heat oil and add mustard + cumin seeds.",
      "Add onion and cook till golden.",
      "Add ginger-garlic paste.",
      "Add tomato and cook well.",
      "Add chopped brinjal and potato.",
      "Add spices and little water.",
      "Cover and cook till soft."
    ],
    tip: "Finish with coriander and lemon juice."
  },
  {
    id: 4,
    day: "Day 4",
    name: "Dahi Aloo",
    emoji: "🥣",
    type: "veg",
    servingHint: "Serves 2–3",
    ingredients: [
      "Boiled potatoes",
      "1 cup curd (whisked)",
      "1 onion",
      "Ginger-garlic paste",
      "Turmeric, red chili powder",
      "Mustard + cumin seeds"
    ],
    steps: [
      "Heat oil and add mustard + cumin seeds.",
      "Add onion and cook till golden.",
      "Add ginger-garlic paste.",
      "Add spices.",
      "Lower flame and add curd slowly.",
      "Add potatoes and cook 5–7 minutes."
    ],
    tip: null
  },
  {
    id: 5,
    day: "Day 5",
    name: "Bhindi Masala",
    emoji: "🥬",
    type: "veg",
    servingHint: "Serves 2–3",
    ingredients: [
      "250g bhindi",
      "Onion + tomato",
      "Ginger-garlic paste",
      "Spices",
      "Amchur powder"
    ],
    steps: [
      "Fry bhindi separately till non-sticky.",
      "Prepare onion-tomato masala with spices.",
      "Add bhindi and mix well.",
      "Add amchur powder."
    ],
    tip: "Do not cover while cooking."
  },
  {
    id: 6,
    day: "Day 6",
    name: "Egg Curry",
    emoji: "🥚",
    type: "non-veg",
    servingHint: "Serves 2",
    ingredients: [
      "4 boiled eggs",
      "Onion + tomato",
      "Ginger-garlic paste",
      "Whole spices (bay leaf, cinnamon)",
      "Garam masala"
    ],
    steps: [
      "Lightly fry boiled eggs.",
      "Prepare onion-tomato gravy.",
      "Add spices and water.",
      "Add eggs and simmer for 10 minutes."
    ],
    tip: "Add kasuri methi and butter for better taste."
  },
  {
    id: 7,
    day: "Day 7",
    name: "Chicken Curry",
    emoji: "🍗",
    type: "non-veg",
    servingHint: "Serves 3–4",
    ingredients: [
      "500g chicken",
      "2 onions",
      "2 tomatoes",
      "Ginger-garlic paste",
      "Whole spices (bay leaf, cloves, cinnamon)",
      "Turmeric, red chili powder, coriander powder",
      "Garam masala"
    ],
    steps: [
      "Heat oil and add whole spices.",
      "Add onion and cook till brown.",
      "Add ginger-garlic paste.",
      "Add tomato and cook till oil separates.",
      "Add chicken and spices.",
      "Add water and cook for 20–25 minutes.",
      "Finish with garam masala and coriander."
    ],
    tip: "Add a little curd while cooking for softer chicken."
  }
];

/* ---- STATE ---- */
let currentMeal = null;
let currentStep = 0;
let currentModalTab = 'ingredients';
let isDark = true;

/* ===============================
   INIT
   =============================== */
document.addEventListener('DOMContentLoaded', () => {
  // Apply stored theme
  const savedTheme = localStorage.getItem('mk-theme') || 'dark';
  applyTheme(savedTheme);

  renderMealGrid();
  renderGroceryList();

  // Close modal on overlay click
  document.getElementById('recipeModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
});

/* ===============================
   THEME
   =============================== */
function applyTheme(theme) {
  isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeIcon').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('mk-theme', theme);
}

document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(isDark ? 'light' : 'dark');
});

/* ===============================
   SECTION NAV
   =============================== */
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('section-' + id).classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
}

/* ===============================
   MEAL GRID
   =============================== */
function renderMealGrid() {
  const grid = document.getElementById('mealGrid');
  grid.innerHTML = MEALS.map(meal => `
    <article class="meal-card" id="meal-card-${meal.id}" onclick="openRecipe(${meal.id})" tabindex="0" role="button" aria-label="Open ${meal.name} recipe">
      <div class="card-emoji">${meal.emoji}</div>
      <div class="card-body">
        <div class="card-day-badge">${meal.day}</div>
        <div class="card-name">${meal.name}</div>
        <div>
          <span class="card-tag ${meal.type}">${meal.type === 'veg' ? '🌿 Veg' : '🍖 Non-Veg'}</span>
          <span class="card-tag">${meal.servingHint}</span>
        </div>
      </div>
      <span class="card-arrow">›</span>
    </article>
  `).join('');
}

/* ===============================
   MODAL — OPEN / CLOSE
   =============================== */
function openRecipe(mealId) {
  currentMeal = MEALS.find(m => m.id === mealId);
  currentStep = 0;

  // Populate
  document.getElementById('modalDayBadge').textContent = currentMeal.day;
  document.getElementById('modalTitle').textContent = currentMeal.name;

  // Ingredients
  const list = document.getElementById('ingredientList');
  list.innerHTML = currentMeal.ingredients.map((ing, i) => `
    <li class="ingredient-item">
      <input type="checkbox" id="ing-${mealId}-${i}" />
      <label for="ing-${mealId}-${i}">${ing}</label>
    </li>
  `).join('');

  // Alt option for day 2
  // (appended after main list if exists)
  if (currentMeal.altOption) {
    const altDiv = document.createElement('div');
    altDiv.style.marginTop = '14px';
    altDiv.innerHTML = `
      <div style="font-size:0.78rem;font-weight:700;color:var(--clr-brand);letter-spacing:0.06em;text-transform:uppercase;margin-bottom:8px;">
        ✨ Alternate Option: ${currentMeal.altOption.name}
      </div>
      <ol style="list-style:none;display:flex;flex-direction:column;gap:6px;">
        ${currentMeal.altOption.steps.map((s, i) => `
          <li style="background:var(--bg-surface);border:1px solid var(--border);border-radius:8px;padding:9px 12px;font-size:0.83rem;color:var(--text-secondary);display:flex;gap:10px;align-items:flex-start;">
            <span style="color:var(--clr-brand);font-weight:700;flex-shrink:0;">${i + 1}.</span>${s}
          </li>
        `).join('')}
      </ol>
    `;
    list.parentNode.insertBefore(altDiv, list.nextSibling);
  }

  // Tip
  const tipBox = document.getElementById('tipBox');
  if (currentMeal.tip) {
    document.getElementById('tipText').textContent = currentMeal.tip;
    tipBox.style.display = 'flex';
  } else {
    tipBox.style.display = 'none';
  }

  // Reset modal tab
  switchModalTab('ingredients');

  // Show
  document.getElementById('recipeModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('recipeModal').classList.remove('open');
  document.body.style.overflow = '';
  // Clean up alt option nodes
  const altEls = document.getElementById('mpane-ingredients').querySelectorAll('div[style*="margin-top"]');
  altEls.forEach(el => el.remove());
}

/* ===============================
   MODAL TABS
   =============================== */
function switchModalTab(tab) {
  currentModalTab = tab;
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.modal-pane').forEach(p => p.classList.remove('active'));
  document.getElementById('mtab-' + tab).classList.add('active');
  document.getElementById('mpane-' + tab).classList.add('active');

  if (tab === 'cook') {
    renderCookStep();
  }
}

/* ===============================
   COOK MODE
   =============================== */
function renderCookStep() {
  if (!currentMeal) return;
  const steps = currentMeal.steps;
  const total = steps.length;
  const isDone = currentStep >= total;

  const pane = document.getElementById('mpane-cook');

  if (isDone) {
    // Done screen
    pane.innerHTML = `
      <div class="cook-done-card">
        <div class="cook-done-emoji">🎉</div>
        <h3 class="cook-done-title">Recipe Complete!</h3>
        <p class="cook-done-sub" style="max-width:260px;margin:0 auto 24px;">${currentMeal.name} is ready. Enjoy your meal!</p>
        ${currentMeal.tip ? `
          <div class="tip-box" style="text-align:left;margin-bottom:20px;">
            <span class="tip-icon">💡</span>
            <p>${currentMeal.tip}</p>
          </div>
        ` : ''}
        <button class="btn btn-outline btn-full" onclick="restartCook()">🔄 Cook Again</button>
      </div>
    `;
    return;
  }

  const progress = ((currentStep) / total) * 100;
  const stepNum = currentStep + 1;

  pane.innerHTML = `
    <div class="cook-mode">
      <div class="cook-progress-bar">
        <div class="cook-progress-fill" style="width:${progress}%"></div>
      </div>
      <p class="cook-step-counter">Step ${stepNum} of ${total}</p>
      <div class="cook-step-card" data-step-num="Step ${stepNum}">
        <p class="cook-step-text">${steps[currentStep]}</p>
      </div>
      <div class="cook-nav">
        <button class="btn btn-outline cook-nav-btn" onclick="prevStep()" ${currentStep === 0 ? 'disabled style="opacity:0.4;pointer-events:none;"' : ''}>← Prev</button>
        <button class="btn btn-primary cook-nav-btn" onclick="nextStep()">
          ${currentStep === total - 1 ? '✅ Done' : 'Next →'}
        </button>
      </div>
      ${currentMeal.tip ? `
        <div class="tip-box">
          <span class="tip-icon">💡</span>
          <p>${currentMeal.tip}</p>
        </div>
      ` : ''}
    </div>
  `;
}

function nextStep() {
  if (!currentMeal) return;
  if (currentStep < currentMeal.steps.length) {
    currentStep++;
    renderCookStep();
  }
}

function prevStep() {
  if (!currentMeal) return;
  if (currentStep > 0) {
    currentStep--;
    renderCookStep();
  }
}

function restartCook() {
  currentStep = 0;
  renderCookStep();
}

/* ===============================
   GROCERY LIST
   =============================== */
function renderGroceryList() {
  const container = document.getElementById('groceryList');

  // Group all ingredients by meal
  const html = MEALS.map(meal => {
    const items = meal.ingredients.map((ing, i) => {
      const id = `gr-${meal.id}-${i}`;
      return `
        <div class="grocery-item">
          <input type="checkbox" id="${id}" onchange="handleGroceryCheck(this)" />
          <label for="${id}">${ing}</label>
          <span class="grocery-day-tag">${meal.day}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="grocery-category">
        <div class="grocery-category-header">
          <span>${meal.emoji}</span>
          <span>${meal.name}</span>
        </div>
        ${items}
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

function handleGroceryCheck(checkbox) {
  const item = checkbox.closest('.grocery-item');
  if (checkbox.checked) {
    item.style.opacity = '0.55';
  } else {
    item.style.opacity = '1';
  }
}

function clearCheckedItems() {
  document.querySelectorAll('#groceryList input[type="checkbox"]').forEach(cb => {
    if (cb.checked) {
      cb.checked = false;
      cb.closest('.grocery-item').style.opacity = '1';
    }
  });
}

function checkAllItems() {
  document.querySelectorAll('#groceryList input[type="checkbox"]').forEach(cb => {
    cb.checked = true;
    cb.closest('.grocery-item').style.opacity = '0.55';
  });
}

/* ===============================
   KEYBOARD ACCESSIBILITY
   =============================== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
  if (document.getElementById('recipeModal').classList.contains('open')) {
    if (currentModalTab === 'cook') {
      if (e.key === 'ArrowRight') nextStep();
      if (e.key === 'ArrowLeft') prevStep();
    }
  }
});
