const container = document.getElementById('recipes-container');
const loading = document.getElementById('loading');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const favToggleBtn = document.getElementById('favToggleBtn');
const surpriseBtn = document.getElementById('surpriseBtn');
const favCountSpan = document.getElementById('favCount');

let recipesData = [];
let favorites = JSON.parse(localStorage.getItem('tb_fav_recipes')) || [];
let showOnlyFavs = false;

// Initialize Counter
updateFavCountUI();

// API Fetch Function
async function fetchRecipes() {
  console.log('%c🚀 API Request Sent...', 'color: #0d6efd; font-weight: bold;');
  try {
    const response = await fetch('https://dummyjson.com/recipes?limit=30');
    const data = await response.json();

    recipesData = data.recipes;
    if (loading) loading.style.display = 'none';

    console.log('%c✅ Data Loaded Successfully!', 'color: #198754; font-weight: bold;');
    console.log('Saved Favorites Array:', favorites);

    populateCategories(recipesData);
    renderRecipes(recipesData);
  } catch (error) {
    if (loading) {
      loading.innerHTML = '<p class="text-danger fw-bold">Data load karne me masla hua!</p>';
    }
    console.error('Error fetching recipes:', error);
  }
}

// Populate Cuisines Dropdown
function populateCategories(recipes) {
  const categories = [...new Set(recipes.map(r => r.cuisine))];
  categories.forEach(cuisine => {
    const option = document.createElement('option');
    option.value = cuisine;
    option.textContent = cuisine;
    categorySelect.appendChild(option);
  });
}

// Render Recipe Cards
function renderRecipes(recipes) {
  container.innerHTML = '';

  if (recipes.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <h4 class="text-muted">No recipes found! 🙁</h4>
      </div>
    `;
    return;
  }

  recipes.forEach(recipe => {
    const isFav = favorites.includes(recipe.id);
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';

    col.innerHTML = `
      <div class="card h-100 border-0 shadow-sm recipe-card position-relative">
        
        <!-- Favorite Button Overlay -->
        <button class="fav-btn position-absolute top-0 end-0 m-2 shadow-sm" 
                onclick="toggleFavorite(event, ${recipe.id})" title="Save to Favorites">
          ${isFav ? '❤️' : '🤍'}
        </button>

        <img src="${recipe.image}" class="card-img-top" alt="${recipe.name}" onclick="showRecipeDetails(${recipe.id})">
        
        <div class="card-body d-flex flex-column justify-content-between" onclick="showRecipeDetails(${recipe.id})">
          <div>
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-danger-subtle text-danger">${recipe.cuisine}</span>
              <span class="badge bg-secondary-subtle text-secondary small">${recipe.difficulty}</span>
            </div>
            <h5 class="card-title fw-bold text-dark">${recipe.name}</h5>
          </div>

          <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top text-muted small">
            <span>⏱️ ${recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins</span>
            <span>🔥 ${recipe.caloriesPerServing} cal</span>
            <span class="fw-bold text-warning">⭐ ${recipe.rating}</span>
          </div>
        </div>
      </div>
    `;

    container.appendChild(col);
  });
}

// Single Filter Recipes Function (Difficulty Removed)
function filterRecipes() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedCategory = categorySelect.value;

  const filtered = recipesData.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === 'All' || recipe.cuisine === selectedCategory;
    const matchesFav = !showOnlyFavs || favorites.includes(recipe.id);

    return matchesSearch && matchesCategory && matchesFav;
  });

  renderRecipes(filtered);
}

// Toggle Favorite Logic
function toggleFavorite(event, id) {
  event.stopPropagation(); // Card click event ko rokne ke liye

  if (favorites.includes(id)) {
    favorites = favorites.filter(favId => favId !== id);
    console.log(`❌ Removed recipe ID ${id} from favorites`);
  } else {
    favorites.push(id);
    console.log(`❤️ Added recipe ID ${id} to favorites`);
  }

  // Save to LocalStorage
  localStorage.setItem('tb_fav_recipes', JSON.stringify(favorites));
  updateFavCountUI();
  filterRecipes(); // Re-render current view
}

function updateFavCountUI() {
  if (favCountSpan) {
    favCountSpan.textContent = favorites.length;
  }
}

// Surprise Me (Random Recipe)
surpriseBtn.addEventListener('click', () => {
  if (recipesData.length === 0) return;
  const randomIndex = Math.floor(Math.random() * recipesData.length);
  const randomRecipe = recipesData[randomIndex];
  
  console.log('🎲 Surprise Recipe Selected:', randomRecipe.name);
  showRecipeDetails(randomRecipe.id);
});

// Toggle Favorite View
favToggleBtn.addEventListener('click', () => {
  showOnlyFavs = !showOnlyFavs;

  if (showOnlyFavs) {
    favToggleBtn.classList.replace('btn-outline-danger', 'btn-danger');
    favToggleBtn.innerHTML = `📋 View All Recipes`;
    console.log('👀 Showing Saved Favorites Only');
  } else {
    favToggleBtn.classList.replace('btn-danger', 'btn-outline-danger');
    favToggleBtn.innerHTML = `❤️ View Saved (<span id="favCount">${favorites.length}</span>)`;
    // Update reference after innerHTML overwrite
    const newFavSpan = document.getElementById('favCount');
    if (newFavSpan) newFavSpan.textContent = favorites.length;
    console.log('👀 Showing All Recipes');
  }

  filterRecipes();
});

// Event Listeners for Filters
searchInput.addEventListener('input', filterRecipes);
categorySelect.addEventListener('change', filterRecipes);

// SweetAlert Modal Display
function showRecipeDetails(id) {
  const recipe = recipesData.find(r => r.id === id);
  if (!recipe) return;

  const ingredientsList = recipe.ingredients.map(i => `<li class="text-start">${i}</li>`).join('');
  const instructionsList = recipe.instructions.map(s => `<li class="text-start mb-1">${s}</li>`).join('');

  Swal.fire({
    title: `<strong class="text-danger">${recipe.name}</strong>`,
    imageUrl: recipe.image,
    imageAlt: recipe.name,
    imageHeight: 220,
    customClass: { image: 'rounded shadow-sm' },
    html: `
      <div class="mt-3 text-start">
        <p class="mb-1"><strong>Difficulty:</strong> <span class="badge bg-secondary">${recipe.difficulty}</span></p>
        <p class="mb-3"><strong>Servings:</strong> ${recipe.servings} persons</p>
        
        <h6 class="fw-bold text-danger border-bottom pb-1">🛒 Ingredients:</h6>
        <ul class="small ps-3 mb-3">${ingredientsList}</ul>

        <h6 class="fw-bold text-danger border-bottom pb-1">📝 Instructions:</h6>
        <ol class="small ps-3 mb-0">${instructionsList}</ol>
      </div>
    `,
    confirmButtonText: 'Close',
    confirmButtonColor: '#dc3545'
  });
}

// Start App
fetchRecipes();

// Initialize tsParticles Background
tsParticles.load("tsparticles", {
  fpsLimit: 60,
  particles: {
    number: {
      value: 40,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: ["#dc3545", "#ffc107", "#6c757d"]
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.3,
      random: true
    },
    size: {
      value: { min: 2, max: 5 }
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: "top",
      random: true,
      straight: false,
      outModes: {
        default: "out"
      }
    }
  },
  interactivity: {
    events: {
      onHover: {
        enable: false
      },
      onClick: {
        enable: true,
        mode: "push"
      }
    },
    modes: {
      push: {
        quantity: 30
      }
    }
  },
  detectRetina: true
});
// Mobile Toggler Manual Fix
document.addEventListener('DOMContentLoaded', () => {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.getElementById('navbarNav');

  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener('click', () => {
      navbarCollapse.classList.toggle('show');
    });

    // Links click karne par mobile menu auto-close ho jaye
    const navLinks = navbarCollapse.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navbarCollapse.classList.remove('show');
      });
    });
  }
});
