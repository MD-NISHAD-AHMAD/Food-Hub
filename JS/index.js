const API = 'https://www.themealdb.com/api/json/v1/1';
const container = document.getElementById('mealContainer');

// -------------------------
// SEARCH MEALS + VEG/NON-VEG FILTER
// -------------------------
function searchMeals() {
  const query = document.getElementById('searchInput').value.toLowerCase();

  if (!query) return;

  fetch(`${API}/search.php?s=${query}`)
    .then(res => res.json())
    .then(data => {
      container.innerHTML = '';

      if (!data.meals) {
        container.innerHTML = "<p>No recipes found</p>";
        return;
      }

      let meals = data.meals;

      // -------------------------
      // FILTER LOGIC
      // -------------------------
      if (query.includes("veg") && !query.includes("non")) {
        meals = meals.filter(meal =>
          meal.strCategory.toLowerCase().includes("vegetarian")
        );
      }

      if (query.includes("non veg") || query.includes("nonveg")) {
        meals = meals.filter(meal =>
          !meal.strCategory.toLowerCase().includes("vegetarian")
        );
      }

      renderMeals(meals);
    })
    .catch(err => console.log(err));
}

// -------------------------
// RENDER MEALS (PRICE + VEG/NON-VEG)
// -------------------------
function renderMeals(meals) {
  meals.forEach((meal) => {

    // Base price
    let price;

    const category = meal.strCategory.toLowerCase();
    const isVeg = category.includes("vegetarian");

    // Price logic
    if (isVeg) {
      price = Math.floor(Math.random() * 250) + 100; // veg cheaper
    } else {
      price = Math.floor(Math.random() * 300) + 250; // non-veg expensive
    }

    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />

      <div class="card-content">
        <h3>${meal.strMeal}</h3>
        <p>${meal.strCategory} • ${meal.strArea}</p>

        <div class="meta">
          <span class="price">₹${price}</span>
          <span class="tag ${isVeg ? 'veg' : 'nonveg'}">
            ${isVeg ? 'VEG' : 'NON-VEG'}
          </span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => getMealDetails(meal.idMeal));

    container.appendChild(card);
  });
}

// -------------------------
// GET MEAL DETAILS
// -------------------------
function getMealDetails(id) {
  fetch(`${API}/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => showMealDetails(data.meals[0]));
}

// -------------------------
// SHOW MODAL
// -------------------------
function showMealDetails(meal) {
  const details = document.getElementById('mealDetails');

  details.innerHTML = `
    <div class="details">
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div class="details-info">
        <h2>${meal.strMeal}</h2>
        <p><strong>Category:</strong> ${meal.strCategory}</p>
        <p><strong>Area:</strong> ${meal.strArea}</p>
        <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
        <a class="video-link" href="${meal.strYoutube}" target="_blank">
          ▶ Watch on YouTube
        </a>
      </div>
    </div>
  `;

  document.getElementById('mealModal').style.display = 'block';
}

// -------------------------
// CLOSE MODAL
// -------------------------
function closeModal() {
  document.getElementById('mealModal').style.display = 'none';
}

// -------------------------
// OUTSIDE CLICK CLOSE
// -------------------------
window.onclick = function (event) {
  const modal = document.getElementById('mealModal');
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};

// -------------------------
// ENTER KEY SUPPORT
// -------------------------
function handleEnter(event) {
  if (event.key === 'Enter') {
    searchMeals();
  }
}

// -------------------------
// DEFAULT LOAD
// -------------------------
window.onload = () => {
  fetch(`${API}/search.php?s=chicken`)
    .then(res => res.json())
    .then(data => {
      container.innerHTML = '';
      renderMeals(data.meals);
    })
    .catch(err => console.log(err));
};