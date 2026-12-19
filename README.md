# Backend API - Family Meal Planner

This is the backend server that provides cross-device synchronization, user authentication, and persistent data storage for the Family Meal Planner app.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed ([Download](https://nodejs.org/))
- npm (comes with Node.js)

### Installation

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env and set your JWT_SECRET (important for production!)

# Start the server
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

The server will start on **http://localhost:3000**

---

## 📡 API Endpoints

All endpoints require authentication except `/api/health`. Include your JWT token in the Authorization header:

```
Authorization: Bearer YOUR_TOKEN_HERE
```

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new user account |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/me` | Get current user info |

**Register Example:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"secure123"}'
```

**Login Example:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"secure123"}'
```

### Recipes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/recipes` | Get all recipes for current user |
| POST | `/api/recipes` | Create new recipe |
| PUT | `/api/recipes/:id` | Update existing recipe |
| DELETE | `/api/recipes/:id` | Delete recipe |

**Create Recipe Example:**
```bash
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Mac and Cheese",
    "cuisine": "American",
    "prepTime": 25,
    "kidFriendly": true,
    "quickMeal": true,
    "ingredients": ["1 lb elbow macaroni", "4 cups milk", "3 cups cheddar"],
    "instructions": "Cook pasta, make cheese sauce, combine."
  }'
```

### Meals (Weekly Planning)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/meals` | Get meals (optionally filtered by date range) |
| POST | `/api/meals` | Assign recipe to a day/time |
| DELETE | `/api/meals/:id` | Remove meal assignment |

**Query Parameters for GET:**
- `start` - Start date (YYYY-MM-DD)
- `end` - End date (YYYY-MM-DD)

**Create Meal Example:**
```bash
curl -X POST http://localhost:3000/api/meals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "recipeId": 1,
    "date": "2024-12-19",
    "type": "dinner",
    "servings": 4,
    "notes": "Add extra cheese"
  }'
```

### Pantry Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/pantry` | List all pantry items |
| POST | `/api/pantry` | Add new item |
| DELETE | `/api/pantry/:id` | Remove item |

---

## 🗄️ Database Schema

The backend uses SQLite with the following tables:

### Users
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Recipes
```sql
CREATE TABLE recipes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id),
  name TEXT NOT NULL,
  cuisine TEXT,
  prep_time INTEGER,
  kid_friendly BOOLEAN DEFAULT 0,
  quick_meal BOOLEAN DEFAULT 0,
  ingredients TEXT,  -- JSON array stored as text
  instructions TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Meals
```sql
CREATE TABLE meals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id),
  recipe_id INTEGER REFERENCES recipes(id),
  meal_date DATE NOT NULL,
  meal_type TEXT CHECK(meal_type IN ('breakfast', 'lunch', 'dinner')),
  servings INTEGER DEFAULT 4,
  notes TEXT
);
```

### Pantry Items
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

## 🔐 Security Notes

### For Development (Local Testing)
- The default JWT secret in `.env.example` is fine for local testing
- CORS allows all origins by default

### For Production (Home Server or Cloud)
1. **Change the JWT_SECRET** to a long, random string:
   ```bash
   openssl rand -base64 32
   ```
2. **Set CORS_ORIGINS** to only allow your actual domain(s)
3. **Use HTTPS** - Never run in production with HTTP
4. **Add rate limiting** if exposing to public internet
5. **Backup the database file** (`meal-planner.db`) regularly

---

## 🌐 Deployment Options

### Option 1: Home Server (Nginx + Node.js)

See [`../deployment-guide.md`](../deployment-guide.md) for full setup instructions.

Briefly:
```bash
# Install PM2 for process management
npm install -g pm2

# Start with PM2
pm2 start server.js --name meal-planner-api
pm2 startup
pm2 save

# Configure Nginx as reverse proxy (port 80 → 3000)
```

### Option 2: Cloud Hosting

This backend can be deployed to:
- **Heroku** (free tier available)
- **Railway** (generous free tier)
- **Render** (free tier for web services)
- **DigitalOcean App Platform** ($5/month)

Simply connect your GitHub repo and they'll auto-deploy!

---

## 🧪 Testing the API

### Using cURL (Command Line)
```bash
# Register a test user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"test123"}'

# Save the token from response, then login
TOKEN="YOUR_TOKEN_FROM_ABOVE"

# Get recipes
curl http://localhost:3000/api/recipes \
  -H "Authorization: Bearer $TOKEN"
```

### Using Postman / Insomnia
1. Import the endpoints above
2. Set Authorization header to `Bearer {your_token}`
3. Test each endpoint interactively

---

## 📝 Frontend Integration

To connect your existing frontend (`index.html`, `app.js`) to this backend:

1. **Create an API service** (see [`../backend-integration-plan.md`](../backend-integration-plan.md))
2. **Add login/register pages** for authentication
3. **Replace localStorage calls** with API calls
4. **Store JWT token** in localStorage after login
5. **Include token** in all authenticated requests

Example integration snippet:
```javascript
// In your frontend app.js
const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('authToken');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };

    const response = await fetch(`/api${endpoint}`, { ...options, headers });
    
    if (response.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login.html';
      throw new Error('Unauthorized');
    }

    return response.json();
  },

  async login(username, password) {
    const data = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    const result = await data.json();
    localStorage.setItem('authToken', result.token);
    return result;
  }
};

// Usage:
const recipes = await api.request('/recipes');
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` to install dependencies |
| "Port already in use" | Change PORT in `.env` or kill process on port 3000 |
| "JWT verification failed" | Ensure JWT_SECRET matches between server and client |
| CORS errors in browser | Add your frontend origin to CORS_ORIGINS in `.env` |
| Database locked error | Close any other programs using `meal-planner.db` |

---

## 📚 Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: SQLite (via better-sqlite3)
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **CORS**: cors middleware
- **Environment**: dotenv

---

## 🤝 Contributing

See the main [README.md](../README.md) for contribution guidelines.

---

## 🤖 AI-Assisted Development

This backend prototype was developed with assistance from **Qwen3.5** running locally via LM Studio Bionic.

---

## 📄 License

MIT License - see [LICENSE](../README.md) for details.
