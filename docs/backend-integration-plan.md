# Backend Integration Plan

## Current State (localStorage)
Your app currently stores all data in browser localStorage:
- `recipes` - Recipe collection
- `meals` - Weekly meal plans  
- `pantryItems` - Pantry inventory

## Future State (Backend API)

### Data Flow Changes

**Current:**
```
Browser ←→ localStorage (device-only, no sync)
```

**Future:**
```
Browser ←→ API Server ←→ Database
     ↑              ↓
  Cache        Other devices/users
```

---

## Required Backend Endpoints

### Authentication
- `POST /api/auth/register` - Create user account
- `POST /api/auth/login` - Login, get JWT token
- `GET /api/auth/me` - Get current user info

### Recipes
- `GET /api/recipes` - List all recipes (with filters)
- `POST /api/recipes` - Add new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe

### Meal Plans
- `GET /api/meals` - Get meal plans for date range
- `POST /api/meals` - Assign recipe to day/time
- `PUT /api/meals/:id` - Update meal assignment
- `DELETE /api/meals/:id` - Remove meal

### Shopping List
- `GET /api/shopping-list` - Generate from current week's meals
- `POST /api/shopping-list/items` - Add manual item
- `PUT /api/shopping-list/items/:id` - Mark as purchased

### Pantry
- `GET /api/pantry` - List pantry items
- `POST /api/pantry` - Add item
- `DELETE /api/pantry/:id` - Remove item

---

## Frontend Changes Needed

### 1. Create API Service Layer (`api.js`)
```javascript
// New file: api.js
class ApiService {
    constructor() {
        this.baseUrl = '/api'; // or 'http://localhost:3000/api'
        this.token = localStorage.getItem('authToken');
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...(this.token && { 'Authorization': `Bearer ${this.token}` })
        };

        const response = await fetch(url, { ...options, headers });
        
        if (response.status === 401) {
            localStorage.removeItem('authToken');
            window.location.href = '/login.html';
            throw new Error('Unauthorized');
        }

        return response.json();
    }

    // Recipes
    async getRecipes() { return this.request('/recipes'); }
    async createRecipe(recipe) { return this.request('/recipes', { method: 'POST', body: JSON.stringify(recipe) }); }
    
    // Meals
    async getMeals(weekStart, weekEnd) { 
        return this.request(`/meals?start=${weekStart}&end=${weekEnd}`); 
    }
    
    // Add more methods...
}

const api = new ApiService();
```

### 2. Update Data Loading in `app.js`
Replace:
```javascript
let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
```

With:
```javascript
let recipes = [];
let meals = [];
let pantryItems = [];

async function loadData() {
    try {
        const [recipesRes, mealsRes, pantryRes] = await Promise.all([
            api.getRecipes(),
            api.getMeals(getWeekDates()),
            api.getPantry()
        ]);
        recipes = recipesRes;
        meals = mealsRes;
        pantryItems = pantryRes;
    } catch (error) {
        console.error('Failed to load data:', error);
        // Fallback to localStorage for offline mode
        recipes = JSON.parse(localStorage.getItem('recipes')) || [];
    }
}

loadData();
```

### 3. Update Save Operations
Replace:
```javascript
localStorage.setItem('recipes', JSON.stringify(recipes));
```

With:
```javascript
async function saveRecipe(recipe) {
    try {
        const saved = await api.createRecipe(recipe);
        recipes.push(saved);
        // Optional: cache to localStorage for offline
        localStorage.setItem('recipes', JSON.stringify(recipes));
    } catch (error) {
        alert('Failed to save recipe. Check connection.');
    }
}
```

---

## Database Schema Design

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Recipes Table
```sql
CREATE TABLE recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    name TEXT NOT NULL,
    cuisine TEXT,
    prep_time INTEGER,
    kid_friendly BOOLEAN DEFAULT FALSE,
    quick_meal BOOLEAN DEFAULT FALSE,
    ingredients TEXT,  -- JSON array as text
    instructions TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Meals Table
```sql
CREATE TABLE meals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    recipe_id INTEGER REFERENCES recipes(id),
    meal_date DATE NOT NULL,
    meal_type TEXT CHECK(meal_type IN ('breakfast', 'lunch', 'dinner')),
    notes TEXT
);
```

### Pantry Items Table
```sql
CREATE TABLE pantry_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    name TEXT NOT NULL,
    category TEXT,
    quantity REAL DEFAULT 1,
    unit TEXT,
    expires_at DATE
);
```

---

## Migration Strategy

### Phase 1: Temporary Hosting (Now)
- Deploy to Netlify/GitHub Pages as-is
- Test and gather feedback
- No code changes needed

### Phase 2: Home Server Setup (When ready)
- Install Linux + Nginx on old desktop
- Deploy static files only
- Still localStorage-based, but accessible from home network

### Phase 3: Backend Development (Future)
1. Set up Node.js/Express or Python/FastAPI server
2. Create database schema and tables
3. Build API endpoints
4. Update frontend to use API calls
5. Add user authentication
6. Implement real-time sync (optional WebSockets)

### Phase 4: Advanced Features (Optional)
- Family sharing (multiple users)
- Recipe recommendations based on pantry
- Meal planning suggestions
- Nutrition tracking
- Mobile app wrapper (PWA or React Native)

---

## Technology Recommendations

### For Backend (Choose One):

**Option A: Node.js + Express + SQLite**
```bash
npm init -y
npm install express sqlite3 cors bcrypt jsonwebtoken
```
- Pros: JavaScript everywhere, easy deployment, lightweight
- Cons: Single-threaded (not an issue for this app)

**Option B: Python + FastAPI + PostgreSQL**
```bash
pip install fastapi uvicorn sqlalchemy psycopg2-binary python-jose passlib
```
- Pros: Async support, great docs, type hints, ML-ready
- Cons: Two languages to maintain

### For Database:
- **SQLite**: Simple, file-based, perfect for single-user/small family
- **PostgreSQL**: More robust, better for multi-user, scales well

---

## Estimated Timeline

| Phase | Time Required | Skills Needed |
|-------|---------------|---------------|
| Temporary hosting | 5 minutes | None |
| Home server setup | 2-4 hours | Basic Linux |
| Backend API (basic) | 8-16 hours | Node.js/Python, SQL |
| Frontend integration | 4-8 hours | JavaScript async |
| Authentication | 4-6 hours | Security basics |
| Testing & polish | 4-8 hours | QA mindset |

**Total for full backend**: ~20-40 hours of development

---

## Want to Start Now?

I can help you with any of these steps:
1. **Deploy to Netlify right now** (5 minutes)
2. **Create a basic backend prototype** when your server is ready
3. **Refactor the frontend** to be API-ready while keeping localStorage fallback
4. **Design the database schema** in more detail

For complete backend documentation, see [`backend/API-README.md`](backend/API-README.md).

Just let me know what you'd like to tackle first!
