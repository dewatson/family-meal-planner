// Data Storage
let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
let meals = JSON.parse(localStorage.getItem('meals')) || [];
let pantryItems = JSON.parse(localStorage.getItem('pantryItems')) || [
    { id: '1', name: 'Salt', category: 'Spices' },
    { id: '2', name: 'Black Pepper', category: 'Spices' },
    { id: '3', name: 'Olive Oil', category: 'Oils' }
];
let currentWeekOffset = 0; // 0 = current week, -1 = last week, etc.

// Shopping list categories (organized by typical grocery store layout)
const SHOPPING_CATEGORIES = {
    'Produce': ['vegetables', 'fruits', 'herbs', 'salad'],
    'Meat & Seafood': ['chicken', 'beef', 'pork', 'fish', 'shrimp', 'meat'],
    'Dairy & Eggs': ['milk', 'cheese', 'eggs', 'butter', 'yogurt', 'cream'],
    'Bakery': ['bread', 'rolls', 'baguette', 'tortillas'],
    'Pantry - Grains': ['rice', 'pasta', 'quinoa', 'oats', 'couscous'],
    'Pantry - Canned': ['tomatoes', 'beans', 'soup', 'broth', 'sauce'],
    'Pantry - Spices & Condiments': ['salt', 'pepper', 'oil', 'vinegar', 'soy sauce', 'spice', 'seasoning'],
    'Frozen': ['frozen vegetables', 'ice cream', 'frozen fruit']
};

// Sample recipes for testing
const SAMPLE_RECIPES = [
    {
        "name": "Mac and Cheese",
        "cuisine": "American",
        "prepTime": 25,
        "kidFriendly": true,
        "quickMeal": true,
        "ingredients": [
            "1 lb elbow macaroni",
            "4 cups milk",
            "3 tbsp butter",
            "1/2 cup flour",
            "3 cups shredded cheddar cheese",
            "1 tsp salt",
            "1/2 tsp pepper"
        ],
        "instructions": "Cook pasta according to package. Make cheese sauce with milk, butter, flour, and cheese. Combine and serve."
    },
    {
        "name": "Spaghetti Bolognese",
        "cuisine": "Italian",
        "prepTime": 40,
        "kidFriendly": true,
        "quickMeal": false,
        "ingredients": [
            "1 lb spaghetti",
            "1 lb ground beef",
            "1 can (28 oz) crushed tomatoes",
            "1 onion diced",
            "3 cloves garlic minced",
            "2 tbsp olive oil",
            "1 tsp salt",
            "1/2 tsp pepper",
            "1/4 cup fresh parsley"
        ],
        "instructions": "Brown beef with onions and garlic. Add tomatoes and simmer 20 minutes. Serve over cooked spaghetti."
    },
    {
        "name": "Chicken Quesadillas",
        "cuisine": "Mexican",
        "prepTime": 20,
        "kidFriendly": true,
        "quickMeal": true,
        "ingredients": [
            "8 flour tortillas",
            "2 cups shredded chicken breast",
            "2 cups shredded Mexican cheese blend",
            "1/2 cup diced bell peppers",
            "1/4 cup diced onion",
            "1 tsp cumin",
            "Sour cream for serving",
            "Salsa for serving"
        ],
        "instructions": "Layer chicken, cheese, and veggies on tortillas. Fold and cook in skillet until crispy. Serve with sour cream and salsa."
    },
    {
        "name": "Beef Tacos",
        "cuisine": "Mexican",
        "prepTime": 20,
        "kidFriendly": true,
        "quickMeal": true,
        "ingredients": [
            "1 lb ground beef",
            "8 taco shells",
            "1 cup shredded cheddar cheese",
            "1/2 cup diced tomatoes",
            "1/4 cup diced onion",
            "1 packet taco seasoning",
            "Sour cream for serving",
            "Lettuce chopped"
        ],
        "instructions": "Brown beef and add taco seasoning with water. Serve in shells with cheese, tomatoes, lettuce, and sour cream."
    },
    {
        "name": "Chicken Stir Fry",
        "cuisine": "Asian",
        "prepTime": 25,
        "kidFriendly": true,
        "quickMeal": true,
        "ingredients": [
            "1.5 lbs chicken breast sliced",
            "3 cups mixed vegetables (broccoli, carrots, snap peas)",
            "1/4 cup soy sauce",
            "2 tbsp olive oil",
            "3 cloves garlic minced",
            "1 tbsp fresh ginger grated",
            "1 tsp sesame oil",
            "Cooked rice for serving"
        ],
        "instructions": "Stir fry chicken in hot oil until cooked. Add vegetables and sauce. Cook 5-7 minutes. Serve over rice."
    },
    {
        "name": "Grilled Cheese Sandwiches",
        "cuisine": "American",
        "prepTime": 10,
        "kidFriendly": true,
        "quickMeal": true,
        "ingredients": [
            "8 slices bread",
            "4 slices cheddar cheese",
            "2 tbsp butter"
        ],
        "instructions": "Butter one side of each bread slice. Place cheese between unbuttered sides. Grill in skillet until golden brown on both sides."
    },
    {
        "name": "Crockpot Potato Soup",
        "cuisine": "American",
        "prepTime": 280,
        "kidFriendly": true,
        "quickMeal": false,
        "ingredients": [
            "2 pounds Yukon gold potatoes (peeled and diced)",
            "1 medium yellow onion (diced)",
            "6 garlic cloves (minced)",
            "10 slices cooked bacon (diced)",
            "1 tablespoon dried parsley",
            "3 cups chicken broth",
            "½ teaspoon salt (or to taste)",
            "¾ teaspoon black pepper (or to taste)",
            "4 tablespoons unsalted butter",
            "1/3 cup all-purpose flour",
            "12 ounces evaporated milk (or half & half, or heavy cream)",
            "2 cups shredded sharp cheddar cheese",
            "1/2 cup sour cream",
            "chives (extra shredded cheddar cheese and bacon)"
        ],
        "instructions": "Add diced potatoes, diced onion, minced garlic, bacon, parsley and chicken broth to the slow cooker. Season with salt and pepper. Stir and cook for 6-8 hours on Low, or for 3-4 hours on High, until the potatoes are fork tender. Once the soup is cooked, add butter to a medium saucepan over medium heat and melt. Whisk in the flour until completely combined. Slowly and gradually whisk the evaporated milk into the flour mixture. Cook over low heat, stirring occasionally, until mixture thickens and begins to simmer. Immediately add the milk-flour mixture to the potato mixture in the slow cooker and stir to combine. Using a potato masher, mash about 3/4 of the potatoes, leaving some unmashed for texture. Add the shredded cheddar cheese and sour cream to the slow cooker. Stir well to combine. Taste for seasoning, and add more salt and pepper to taste. Cover the slow cooker with the lid and continue cooking the soup on Low for 30 minutes, or on high for 15 minutes. Serve warm, garnished with optional chives, bacon, cheese and/or sour cream."
    }
];

function loadSampleRecipes() {
    if (recipes.length > 0) {
        if (!confirm('This will replace your current recipes with sample recipes. Continue?')) {
            return;
        }
    }
    
    // Add unique IDs to sample recipes
    const now = Date.now();
    recipes = SAMPLE_RECIPES.map((recipe, index) => ({
        ...recipe,
        id: (now + index).toString()
    }));
    
    saveData();
    renderRecipes();
    updateStats();
    alert('Loaded 7 sample recipes! Now try planning meals and generating a shopping list.');
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    renderCalendar();
    renderRecipes();
    renderPantry();
    updateStats();
});

// Tab Navigation
function initTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });
}

// Calendar Functions
function getWeekDates(offset = 0) {
    const today = new Date();
    // Get the day of week (0 = Sunday, 1 = Monday, etc.)
    let currentDay = today.getDay();
    
    // Calculate days since last Sunday to find start of current week
    const daysSinceSunday = currentDay;
    
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - daysSinceSunday + (offset * 7));
    
    const dates = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);
        dates.push(date);
    }
    return dates;
}

function renderCalendar() {
    const weekDates = getWeekDates(currentWeekOffset);
    const calendarGrid = document.getElementById('calendarGrid');
    const weekDisplay = document.getElementById('currentWeekDisplay');
    
    // Format week display
    const firstDate = weekDates[0];
    const lastDate = weekDates[6];
    const options = { month: 'short', day: 'numeric' };
    weekDisplay.textContent = `${firstDate.toLocaleDateString('en-US', options)} - ${lastDate.toLocaleDateString('en-US', options)}`;
    
    calendarGrid.innerHTML = '';
    
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    weekDates.forEach((date, index) => {
        const dateStr = toLocalDateString(date);
        const dayMeals = meals.filter(m => m.date === dateStr);
        
        const cell = document.createElement('div');
        cell.className = 'day-cell' + (isToday(date) ? ' today' : '');
        
        let html = `
            <div class="day-header">
                <div>${daysOfWeek[index]}</div>
                <div class="day-number">${date.getDate()}</div>
            </div>
        `;
        
        dayMeals.forEach(meal => {
            const recipe = recipes.find(r => r.id === meal.recipeId);
            if (recipe) {
                html += `<div class="meal-slot" onclick="editMeal('${meal.id}')">${recipe.name}</div>`;
            }
        });
        
        cell.innerHTML = html;
        calendarGrid.appendChild(cell);
    });
    
    checkRepetition();
}

function changeWeek(direction) {
    currentWeekOffset += direction;
    renderCalendar();
}

function isToday(date) {
    const today = new Date();
    return date.toDateString() === today.toDateString();
}

// Meal Functions
function showAddMealModal() {
    // Set default date to today
    document.getElementById('mealDateInput').valueAsDate = new Date();
    
    // Populate recipe dropdown
    const select = document.getElementById('recipeSelect');
    select.innerHTML = '<option value="">Select a recipe...</option>';
    recipes.forEach(recipe => {
        const option = document.createElement('option');
        option.value = recipe.id;
        option.textContent = `${recipe.name} ${recipe.kidFriendly ? '👶' : ''}`;
        select.appendChild(option);
    });
    
    document.getElementById('addMealModal').classList.add('active');
}

function saveMeal(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const meal = {
        id: Date.now().toString(),
        date: formData.get('date'),
        recipeId: formData.get('recipeId'),
        servings: parseInt(formData.get('servings')) || 4
    };
    
    meals.push(meal);
    saveData();
    
    closeModal('addMealModal');
    renderCalendar();
    updateStats();
}

function editMeal(mealId) {
    const meal = meals.find(m => m.id === mealId);
    if (!meal) return;
    
    // For now, just remove the meal (could expand to full editing later)
    if (confirm('Remove this meal?')) {
        meals = meals.filter(m => m.id !== mealId);
        saveData();
        renderCalendar();
        updateStats();
    }
}

function checkRepetition() {
    const weekDates = getWeekDates(currentWeekOffset);
    const dateRange = weekDates.map(d => toLocalDateString(d));
    const weekMeals = meals.filter(m => dateRange.includes(m.date));
    
    // Count recipe occurrences
    const recipeCounts = {};
    weekMeals.forEach(meal => {
        recipeCounts[meal.recipeId] = (recipeCounts[meal.recipeId] || 0) + 1;
    });
    
    // Find repetitions
    const repeatedRecipes = Object.entries(recipeCounts)
        .filter(([_, count]) => count >= 2)
        .map(([id, count]) => {
            const recipe = recipes.find(r => r.id === id);
            return recipe ? `${recipe.name} (${count}x)` : null;
        })
        .filter(Boolean);
    
    const warningEl = document.getElementById('repetitionWarning');
    if (repeatedRecipes.length > 0) {
        warningEl.textContent = `⚠️ You're repeating meals this week: ${repeatedRecipes.join(', ')}. Consider adding variety!`;
        warningEl.style.display = 'block';
    } else {
        warningEl.style.display = 'none';
    }
}

// Recipe Functions
function showAddRecipeModal() {
    document.getElementById('addRecipeModal').querySelector('form').reset();
    document.getElementById('ingredientsList').innerHTML = '';
    addIngredientRow(); // Add one empty row to start
    document.getElementById('addRecipeModal').classList.add('active');
}

function addIngredientRow(ingredient = '') {
    const container = document.getElementById('ingredientsList');
    const div = document.createElement('div');
    div.className = 'ingredient-row';
    div.innerHTML = `
        <input type="text" name="ingredient[]" placeholder="e.g., 2 cups flour" value="${ingredient}" required>
        <button type="button" class="btn btn-danger" onclick="this.parentElement.remove()">×</button>
    `;
    container.appendChild(div);
}

function saveRecipe(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const ingredients = Array.from(document.querySelectorAll('[name="ingredient[]"]'))
        .map(input => input.value.trim())
        .filter(val => val !== '');
    
    if (ingredients.length === 0) {
        alert('Please add at least one ingredient');
        return;
    }
    
    const recipe = {
        id: Date.now().toString(),
        name: formData.get('name'),
        cuisine: formData.get('cuisine') || '',
        prepTime: parseInt(formData.get('prepTime')) || 0,
        kidFriendly: formData.get('kidFriendly') === true,
        quickMeal: formData.get('quickMeal') === true,
        ingredients: ingredients,
        instructions: formData.get('instructions') || ''
    };
    
    recipes.push(recipe);
    saveData();
    
    closeModal('addRecipeModal');
    renderRecipes();
    updateStats();
}

function renderRecipes() {
    const grid = document.getElementById('recipeGrid');
    grid.innerHTML = '';
    
    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        
        let tagsHtml = '';
        if (recipe.kidFriendly) tagsHtml += '<span class="tag kid-friendly">👶 Kid-Friendly</span>';
        if (recipe.quickMeal || (recipe.prepTime && recipe.prepTime < 30)) {
            tagsHtml += '<span class="tag quick">⚡ Quick</span>';
        }
        if (recipe.cuisine) tagsHtml += `<span class="tag">${recipe.cuisine}</span>`;
        
        // Format instructions - convert paragraph to steps if needed
        const formattedInstructions = formatInstructionsForDisplay(recipe.instructions);
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                <h3 style="margin: 0;">${escapeHtml(recipe.name)}</h3>
                <button onclick="deleteRecipe('${recipe.id}')" title="Delete recipe" 
                        style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.85rem;">🗑️ Delete</button>
            </div>
            <div class="recipe-meta">
                ${recipe.prepTime ? `<span>⏱️ ${recipe.prepTime} min</span>` : ''}
                <span>🥄 ${recipe.ingredients.length} ingredients</span>
            </div>
            <div style="font-size: 0.85rem; color: #666; margin-bottom: 10px; max-height: 80px; overflow: hidden; text-overflow: ellipsis;">
                ${formattedInstructions}
            </div>
            <div class="recipe-tags">${tagsHtml}</div>
        `;
        
        grid.appendChild(card);
    });
}

/**
 * Format instructions for display - converts paragraph format to numbered steps
 */
function formatInstructionsForDisplay(instructions) {
    if (!instructions) return 'No instructions provided';
    
    // If already an array, render as numbered steps
    if (Array.isArray(instructions)) {
        return instructions.map((step, i) => 
            `<div style="margin-bottom: 4px;"><strong>Step ${i + 1}:</strong> ${escapeHtml(step)}</div>`
        ).join('');
    }
    
    // If it's a string, try to split into steps
    if (typeof instructions === 'string') {
        // Check if RecipeImporter is available for smart splitting
        if (typeof RecipeImporter !== 'undefined') {
            const steps = RecipeImporter.splitInstructionsIntoSteps(instructions);
            return steps.map((step, i) => 
                `<div style="margin-bottom: 4px;"><strong>Step ${i + 1}:</strong> ${escapeHtml(step)}</div>`
            ).join('');
        }
        // Fallback: just escape and display
        return escapeHtml(instructions);
    }
    
    return escapeHtml(String(instructions));
}

function filterRecipes() {
    const searchTerm = document.getElementById('recipeSearch').value.toLowerCase();
    const cards = document.querySelectorAll('.recipe-card');
    
    cards.forEach((card, index) => {
        const recipe = recipes[index];
        if (recipe && recipe.name.toLowerCase().includes(searchTerm)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// Shopping List Functions
function generateShoppingList() {
    // Get all ingredients from planned meals this week
    const weekDates = getWeekDates(currentWeekOffset);
    const dateRange = weekDates.map(d => toLocalDateString(d));
    const weekMeals = meals.filter(m => dateRange.includes(m.date));
    
    if (weekMeals.length === 0) {
        alert('No meals planned for this week!');
        return;
    }
    
    // Aggregate ingredients with quantities - parse and combine smartly
    const ingredientMap = new Map();
    const excludedItems = []; // Track pantry items that were skipped
    
    weekMeals.forEach(meal => {
        const recipe = recipes.find(r => r.id === meal.recipeId);
        if (recipe) {
            recipe.ingredients.forEach(ingredient => {
                // Skip pantry items
                if (isPantryItem(ingredient)) {
                    if (!excludedItems.includes(ingredient)) {
                        excludedItems.push(ingredient);
                    }
                    return; // Skip this ingredient
                }
                
                // Parse the ingredient into quantity, unit, and item
                const parsed = parseIngredient(ingredient);
                
                // Create a key that combines item name + unit for matching
                const key = `${parsed.item.toLowerCase()}-${parsed.unit || 'none'}`;
                
                if (ingredientMap.has(key)) {
                    const existing = ingredientMap.get(key);
                    existing.totalQuantity += parsed.quantity;
                    existing.occurrences++;
                    // Store the recipe name for reference
                    if (!existing.recipes.includes(recipe.name)) {
                        existing.recipes.push(recipe.name);
                    }
                } else {
                    ingredientMap.set(key, {
                        item: parsed.item,
                        unit: parsed.unit || '',
                        totalQuantity: parsed.quantity,
                        originalText: ingredient,
                        occurrences: 1,
                        recipes: [recipe.name],
                        category: findCategory(parsed.item.toLowerCase())
                    });
                }
            });
        }
    });
    
    // Group by category
    const grouped = {};
    ingredientMap.forEach((item, key) => {
        if (!grouped[item.category]) {
            grouped[item.category] = [];
        }
        
        // Format the display text with combined quantity
        let displayText = '';
        if (item.totalQuantity > 0 && !isNaN(item.totalQuantity)) {
            displayText += `${formatNumber(item.totalQuantity)} ${item.unit || ''} `;
        }
        displayText += item.item;
        
        grouped[item.category].push({
            text: displayText,
            checked: false
        });
    });
    
    // Render shopping list
    renderShoppingList(grouped, excludedItems);
}

// Parse ingredient string into quantity, unit, and item name
function parseIngredient(ingredient) {
    // Clean up the input
    const clean = ingredient.trim();
    
    // Try to match: quantity + unit + item (most common format)
    // Handles: "2 cups milk", "1/2 tsp salt", "3 lbs chicken breast"
    const fullMatch = clean.match(/^([\d.\/]+)\s+(cups?|tablespoons?|tbsp|teaspoons?|tsp|oz|ounces?|lb|lbs?|pounds?|g|grams?|kg|kilograms?|ml|milliliters?|l|liters?|can|cans?|box|boxes?|package|packages?|head|heads?|bunch|bunches?|clove|cloves?|slice?s?|piece|pieces?)\s+(.+)$/i);
    
    if (fullMatch) {
        const quantity = parseQuantity(fullMatch[1]);
        return {
            quantity: quantity,
            unit: fullMatch[2].toLowerCase(),
            item: fullMatch[3]
        };
    }
    
    // Try to match: just quantity + item (no specific unit)
    // Handles: "2 eggs", "3 potatoes", "1 onion"
    const qtyOnlyMatch = clean.match(/^([\d.\/]+)\s+(.+)$/);
    if (qtyOnlyMatch) {
        return {
            quantity: parseQuantity(qtyOnlyMatch[1]),
            unit: '',
            item: qtyOnlyMatch[2]
        };
    }
    
    // No quantity found - treat as "to taste" or unspecified
    // Handles: "salt to taste", "olive oil", "fresh herbs"
    return {
        quantity: 0,
        unit: '',
        item: clean
    };
}

// Parse quantity string (handles fractions like 1/2, 3/4)
function parseQuantity(qtyStr) {
    // Handle fractions
    if (qtyStr.includes('/')) {
        const parts = qtyStr.split('/');
        return parseFloat(parts[0]) / parseFloat(parts[1]);
    }
    return parseFloat(qtyStr);
}

// Format number nicely (fractions for <1, decimals for >=1)
function formatNumber(num) {
    if (num === Math.floor(num)) {
        return num.toString(); // Whole number
    }
    
    // Round to 2 decimal places for comparison
    const rounded = Math.round(num * 100) / 100;
    
    // Fractions for values less than 1
    if (rounded < 1) {
        if (rounded === 0.25) return '1/4';
        if (rounded === 0.33 || rounded === 0.34) return '1/3';
        if (rounded === 0.5) return '1/2';
        if (rounded === 0.67 || rounded === 0.66) return '2/3';
        if (rounded === 0.75) return '3/4';
    }
    
    // Decimals for values >= 1
    return Number.isInteger(rounded * 10) ? rounded.toFixed(1) : rounded.toString();
}



function findCategory(ingredientText) {
    for (const [category, keywords] of Object.entries(SHOPPING_CATEGORIES)) {
        if (keywords.some(keyword => ingredientText.includes(keyword))) {
            return category;
        }
    }
    return 'Other';
}

function renderShoppingList(groupedIngredients, excludedItems = []) {
    const container = document.getElementById('shoppingListContainer');
    
    let html = '';
    
    // Show excluded pantry items
    if (excludedItems.length > 0) {
        html += `
            <div style="background: #d5f5e3; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <p style="font-weight: 600; color: #27ae60;">✓ Already in your pantry (${excludedItems.length} items):</p>
                <p style="color: #1e8449; font-size: 0.9rem;">${excludedItems.join(', ')}</p>
            </div>
        `;
    }
    
    for (const [category, items] of Object.entries(groupedIngredients)) {
        html += `<div class="section-header">${category}</div>`;
        
        items.forEach((item, index) => {
            const uniqueId = `${category}-${index}`;
            html += `
                <div class="shopping-item" id="${uniqueId}">
                    <input type="checkbox" onchange="toggleItem(this)">
                    <span>${escapeHtml(item.text)}</span>
                </div>
            `;
        });
    }
    
    container.innerHTML = html || '<p style="color: #666; text-align: center; padding: 40px;">No ingredients found. Make sure you have recipes with ingredients!</p>';
}

function toggleItem(checkbox) {
    const itemRow = checkbox.parentElement;
    if (checkbox.checked) {
        itemRow.classList.add('checked');
    } else {
        itemRow.classList.remove('checked');
    }
}

function clearCheckedItems() {
    document.querySelectorAll('.shopping-item.checked').forEach(item => {
        item.remove();
    });
}

// Stats Functions
function updateStats() {
    document.getElementById('mealCount').textContent = meals.length;
    document.getElementById('recipeCount').textContent = recipes.length;
    
    // Count unique meals this week
    const weekDates = getWeekDates(currentWeekOffset);
    const dateRange = weekDates.map(d => toLocalDateString(d));
    const weekMeals = meals.filter(m => dateRange.includes(m.date));
    const uniqueRecipeIds = new Set(weekMeals.map(m => m.recipeId));
    
    document.getElementById('uniqueMeals').textContent = uniqueRecipeIds.size;
}

// Utility Functions
function saveData() {
    localStorage.setItem('recipes', JSON.stringify(recipes));
    localStorage.setItem('meals', JSON.stringify(meals));
    localStorage.setItem('pantryItems', JSON.stringify(pantryItems));
}

// Get local date string in YYYY-MM-DD format (avoids timezone issues)
function toLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Close modals when clicking outside
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
});

// ============================================
// PANTRY MANAGEMENT FUNCTIONS
// ============================================

function renderPantry() {
    const grid = document.getElementById('pantryGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    // Group by category
    const grouped = {};
    pantryItems.forEach(item => {
        if (!grouped[item.category]) {
            grouped[item.category] = [];
        }
        grouped[item.category].push(item);
    });
    
    for (const [category, items] of Object.entries(grouped)) {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        
        let itemsHtml = items.map(item => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 5px 0;">
                <span>${escapeHtml(item.name)}</span>
                <button onclick="removePantryItem('${item.id}')" style="background: none; border: none; color: var(--danger); cursor: pointer;">&times;</button>
            </div>
        `).join('');
        
        card.innerHTML = `
            <h3>${category}</h3>
            <div>${itemsHtml}</div>
        `;
        
        grid.appendChild(card);
    }
}

function showAddPantryItemModal() {
    document.getElementById('addPantryItemModal').querySelector('form').reset();
    document.getElementById('addPantryItemModal').classList.add('active');
}

function savePantryItem(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const item = {
        id: Date.now().toString(),
        name: formData.get('name'),
        category: formData.get('category')
    };
    
    pantryItems.push(item);
    localStorage.setItem('pantryItems', JSON.stringify(pantryItems));
    
    closeModal('addPantryItemModal');
    renderPantry();
}

function removePantryItem(id) {
    if (confirm('Remove this item from your pantry?')) {
        pantryItems = pantryItems.filter(item => item.id !== id);
        localStorage.setItem('pantryItems', JSON.stringify(pantryItems));
        renderPantry();
    }
}

// ============================================
// RECIPE IMPORT FUNCTIONS (Text Parsing)
// ============================================

function showImportRecipeModal() {
    document.getElementById('recipeTextInput').value = '';
    switchImportTab('text');
    document.getElementById('importRecipeModal').classList.add('active');
}

function switchImportTab(tab) {
    document.getElementById('importTextContent').style.display = tab === 'text' ? 'block' : 'none';
    document.getElementById('importImageContent').style.display = tab === 'image' ? 'block' : 'none';
    
    document.getElementById('importTextTab').className = tab === 'text' ? 'btn btn-primary active-tab' : 'btn btn-secondary';
    document.getElementById('importImageTab').className = tab === 'image' ? 'btn btn-primary active-tab' : 'btn btn-secondary';
}

function parseAndImportRecipe() {
    const text = document.getElementById('recipeTextInput').value.trim();
    if (!text) {
        alert('Please paste some recipe text first!');
        return;
    }
    
    // Parse the text to extract name and ingredients
    const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    // First non-empty line is likely the recipe name
    let name = lines[0];
    let ingredientLines = [];
    
    // Find ingredients (lines that start with -, *, •, or contain numbers)
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].toLowerCase();
        // Check if it looks like an ingredient
        if (line.startsWith('-') || line.startsWith('*') || line.startsWith('•') || 
            /^[\d\/]/.test(line) || 
            /cups?|tbsp|tsp|oz|lb|g|ml|can|head|bunch/i.test(line)) {
            // Clean up the line
            let ingredient = lines[i].replace(/^[\-•*]\s*/, '');
            ingredientLines.push(ingredient);
        } else if (line.includes('instructions') || line.includes('directions') || line.includes('method')) {
            break; // Stop at instructions section
        }
    }
    
    if (ingredientLines.length === 0) {
        alert('Could not extract ingredients. Please make sure your recipe text includes a list of ingredients.');
        return;
    }
    
    // Show preview before saving
    const confirmSave = confirm(`Found recipe: "${name}"\n\nIngredients detected (${ingredientLines.length}):\n${ingredientLines.slice(0, 5).join('\n')}\n${ingredientLines.length > 5 ? '...' : ''}\n\nSave this recipe?`);
    
    if (confirmSave) {
        const recipe = {
            id: Date.now().toString(),
            name: name,
            cuisine: '',
            prepTime: 0,
            kidFriendly: false,
            quickMeal: false,
            ingredients: ingredientLines,
            instructions: 'Imported from text'
        };
        
        recipes.push(recipe);
        saveData();
        renderRecipes();
        updateStats();
        closeModal('importRecipeModal');
        alert(`Recipe "${name}" saved successfully!`);
    }
}

// ============================================
// RECIPE IMPORT FUNCTIONS (OCR)
// ============================================

async function processRecipeImage(input) {
    const file = input.files[0];
    if (!file) return;
    
    const resultDiv = document.getElementById('ocrResult');
    resultDiv.innerHTML = '<p>🔄 Processing image...</p>';
    
    try {
        // Use Tesseract.js for OCR
        if (typeof Tesseract === 'undefined') {
            // Load Tesseract dynamically
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@4/dist/tesseract.min.js';
            document.head.appendChild(script);
            
            await new Promise(resolve => {
                script.onload = resolve;
            });
        }
        
        const { data: { text } } = await Tesseract.recognize(
            file,
            'eng',
            { logger: m => console.log('OCR progress:', m) }
        );
        
        resultDiv.innerHTML = `
            <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; margin-bottom: 10px;">
                <p><strong>Extracted text:</strong></p>
                <textarea id="ocrTextResult" rows="6" style="width: 100%;">${text}</textarea>
            </div>
            <button class="btn btn-primary" onclick="saveOcrRecipe()">Save Recipe</button>
        `;
    } catch (error) {
        resultDiv.innerHTML = `<p style="color: var(--danger);">Error processing image: ${error.message}</p>`;
    }
}

function saveOcrRecipe() {
    const text = document.getElementById('ocrTextResult').value;
    if (!text.trim()) {
        alert('No text extracted from image.');
        return;
    }
    
    // Store in textarea and switch to text tab for processing
    document.getElementById('recipeTextInput').value = text;
    switchImportTab('text');
    parseAndImportRecipe();
}

// ============================================
// FILTER FUNCTIONS
// ============================================

function filterRecipes() {
    const searchTerm = document.getElementById('recipeSearch').value.toLowerCase();
    const cuisineFilter = document.getElementById('recipeFilterCuisine').value;
    const kidFriendlyOnly = document.getElementById('filterKidFriendly').checked;
    const quickMealOnly = document.getElementById('filterQuickMeal').checked;
    
    const cards = document.querySelectorAll('.recipe-card');
    
    recipes.forEach((recipe, index) => {
        const card = cards[index];
        if (!card) return;
        
        let matches = true;
        
        // Search filter
        if (searchTerm && !recipe.name.toLowerCase().includes(searchTerm)) {
            matches = false;
        }
        
        // Cuisine filter
        if (cuisineFilter && recipe.cuisine !== cuisineFilter) {
            matches = false;
        }
        
        // Kid-friendly filter
        if (kidFriendlyOnly && !recipe.kidFriendly) {
            matches = false;
        }
        
        // Quick meal filter
        if (quickMealOnly && (!recipe.quickMeal || (recipe.prepTime && recipe.prepTime >= 30))) {
            matches = false;
        }
        
        card.style.display = matches ? '' : 'none';
    });
}

function clearFilters() {
    document.getElementById('recipeSearch').value = '';
    document.getElementById('recipeFilterCuisine').value = '';
    document.getElementById('filterKidFriendly').checked = false;
    document.getElementById('filterQuickMeal').checked = false;
    filterRecipes();
}

// ============================================
// SHOPPING LIST EXPORT FUNCTIONS
// ============================================

function copyShoppingList() {
    const items = document.querySelectorAll('.shopping-item span');
    if (items.length === 0) {
        alert('No shopping list to copy! Generate one first.');
        return;
    }
    
    let text = '🛒 SHOPPING LIST\n';
    text += '='.repeat(50) + '\n\n';
    
    const sections = document.querySelectorAll('.section-header');
    let currentSection = '';
    
    items.forEach(item => {
        // Check if there's a section header before this item
        const prevElement = item.parentElement.previousElementSibling;
        if (prevElement && prevElement.classList.contains('section-header')) {
            currentSection = prevElement.textContent;
        }
        
        if (!item.parentElement.classList.contains('checked')) {
            if (currentSection) {
                text += `\n[${currentSection}]\n`;
                currentSection = '';
            }
            text += `☐ ${item.textContent}\n`;
        }
    });
    
    // Copy to clipboard
    navigator.clipboard.writeText(text).then(() => {
        alert('✓ Shopping list copied to clipboard! You can now paste it into a note, email, or messaging app.');
    }).catch(err => {
        alert('Error copying: ' + err);
    });
}

// ============================================
// PANTRY-AWARE SHOPPING LIST GENERATION
// ============================================

function isPantryItem(ingredientText) {
    const lower = ingredientText.toLowerCase();
    return pantryItems.some(item => 
        lower.includes(item.name.toLowerCase()) || 
        item.name.toLowerCase().includes(lower.split(' ')[0]) // Check first word
    );
}

// ============================================
// DELETE RECIPE FUNCTION
// ============================================

function deleteRecipe(recipeId) {
    if (!recipeId) {
        console.error('No recipe ID provided');
        return;
    }
    
    // Find the recipe to confirm deletion
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) {
        console.error('Recipe not found:', recipeId);
        alert('Recipe not found.');
        return;
    }
    
    // Confirm deletion with user
    const confirmed = confirm(`Delete "${escapeHtml(recipe.name)}"?\n\nThis cannot be undone.`);
    if (!confirmed) {
        return; // User cancelled
    }
    
    // Remove the recipe from the array
    const initialLength = recipes.length;
    recipes = recipes.filter(r => r.id !== recipeId);
    
    // Check if recipe was actually removed
    if (recipes.length === initialLength) {
        console.error('Failed to delete recipe');
        alert('Failed to delete recipe.');
        return;
    }
    
    console.log(`Deleted recipe: ${recipe.name}`);
    
    // Save to localStorage
    localStorage.setItem('recipes', JSON.stringify(recipes));
    
    // Refresh the recipe grid
    renderRecipes();
    updateStats();
    
    // Show success message (optional - using console instead of alert for better UX)
    console.log(`✓ Recipe "${recipe.name}" deleted successfully`);
}

// ============================================
// RESET ALL DATA FUNCTION
// ============================================

function resetAllData() {
    // Show detailed confirmation
    const recipeCount = recipes.length;
    const mealCount = meals.length;
    const pantryCount = pantryItems.length;
    
    const message = `⚠️ RESET ALL DATA?\n\n` +
        `This will delete:\n` +
        `• ${recipeCount} recipe(s)\n` +
        `• ${mealCount} meal plan(s)\n` +
        `• ${pantryCount - 3} custom pantry item(s)\n\n` +
        `This CANNOT be undone!\n\n` +
        `Type "RESET" to confirm, or cancel to abort.`;
    
    const user_input = prompt(message);
    
    // Verify user typed exactly "RESET"
    if (user_input === 'RESET') {
        try {
            // Clear all localStorage
            localStorage.clear();
            
            // Reset arrays to defaults
            recipes = [];
            meals = [];
            pantryItems = [
                { id: '1', name: 'Salt', category: 'Spices' },
                { id: '2', name: 'Black Pepper', category: 'Spices' },
                { id: '3', name: 'Olive Oil', category: 'Oils' }
            ];
            
            // Re-save default pantry items
            localStorage.setItem('pantryItems', JSON.stringify(pantryItems));
            
            console.log('✓ All data has been reset');
            
            // Refresh all displays
            renderRecipes();
            updateStats();
            
            // Show success message
            alert('✓ All data has been reset!\n\nYou can now load sample recipes or start fresh.');
            
        } catch (err) {
            console.error('Error resetting data:', err);
            alert('Error resetting data: ' + err.message);
        }
    } else if (user_input !== null) {
        // User typed something other than "RESET"
        alert('You must type exactly "RESET" to confirm.');
    }
    // If user clicked cancel (null), do nothing
}
