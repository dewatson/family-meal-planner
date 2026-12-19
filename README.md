# 🍽️ Family Meal Planner

[![GitHub](https://img.shields.io/badge/github-dewatson%2Fmeal--planner-181717?style=for-the-badge&logo=github)](https://github.com/dewatson/meal-planner)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> A simple, offline-capable meal planning and grocery shopping tool designed for families. Plan your week's meals, auto-generate organized shopping lists, and build a recipe collection—all in one place.

![Demo](https://via.placeholder.com/800x450/4a90d9/ffffff?text=Family+Meal+Planner+Dashboard)

>*Plan meals for the week with visual repetition warnings*

---

## ✨ Features

### 📅 Weekly Calendar View
- **Drag-and-drop meal planning** - Assign recipes to any day and meal time
- **Smart navigation** - Jump between weeks with arrow buttons
- **Repetition warnings** - Visual alerts when you're eating the same dish too often
- **One-click removal** - Click any meal to quickly remove it

### 📖 Recipe Database
- **Manual recipe entry** - Add recipes with ingredients, instructions, and metadata
- **Smart tagging** - Mark recipes as "Kid-Friendly" 👨‍👩‍👧‍👦 or "Quick Meal" ⚡
- **Cuisine filtering** - Organize by Italian 🍝, Mexican 🌮, Asian 🥢, American 🇺🇸, and more
- **Search functionality** - Find recipes instantly by name

### 🛒 Smart Shopping List Generator
- **Auto-generation** - Create shopping lists from your weekly meal plan with one click
- **Store-section organization** - Ingredients automatically grouped:
  - 🥬 Produce (vegetables, fruits, herbs)
  - 🥩 Meat & Seafood
  - 🥛 Dairy & Eggs
  - 🍞 Bakery
  - 🥫 Pantry (Grains, Canned goods, Spices & Condiments)
  - ❄️ Frozen items
- **Interactive checklist** - Check off items as you shop
- **Quick cleanup** - Clear all checked items when done

---

## 🚀 Quick Start

### Option 1: Live Demo (GitHub Pages)
Visit the live app: **[dewatson.github.io/meal-planner](https://dewatson.github.io/meal-planner)**

### Option 2: Local Setup
```bash
# Clone the repository
git clone https://github.com/dewatson/meal-planner.git

# Open in your browser
cd meal-planner
open index.html  # macOS
start index.html  # Windows
xdg-open index.html  # Linux
```

### Option 3: Self-Hosted (Home Server)
See the [Deployment Guide](deployment-guide.md) for setting up on your own server with Nginx.

---

## 📖 How to Use

### Adding Your First Recipe
1. Click the **"Recipes"** tab
2. Click **"+ Add Recipe"** button
3. Fill in the form:
   - **Name**: What you call this dish (e.g., "Mac and Cheese")
   - **Cuisine Type**: Helps with organization and filtering
   - **Prep Time**: In minutes (auto-marks as "Quick Meal" if < 30 min)
   - **Kid-Friendly**: ✅ Check if your kids will eat it!
   - **Ingredients**: Add each ingredient on a separate line:
     ```
     1 lb elbow macaroni
     4 cups milk
     3 tbsp butter
     1/2 cup flour
     3 cups shredded cheddar cheese
     1 tsp salt
     ```
   - **Instructions**: Optional step-by-step cooking directions

### Planning Your Week
1. Click the **"Calendar"** tab
2. Navigate to your desired week using ← and → buttons
3. Click **"+ Add Meal"** on any day
4. Select:
   - **Date** (defaults to today)
   - **Recipe** from your collection
   - **Serving size** (default is 4 servings for a family of 4)

### Generating Your Shopping List
1. Plan all meals for the week first
2. Go to the **"Shopping List"** tab
3. Click **"Generate from Meals"**
4. Your list appears, organized by grocery store sections!
5. Check off items as you shop at the store
6. Use **"Clear Checked"** when done

---

## 💾 Data Storage & Privacy

### Local-First Design
All your data is stored **locally in your browser's localStorage**:
- ✅ **No account required** - Everything stays on your device
- ✅ **Works offline** - Once loaded, no internet needed
- ✅ **Private by default** - Your recipes and plans never leave your browser
- ✅ **Persistent storage** - Data survives browser restarts

### Storage Details
| Data Type | Location | Persistence |
|-----------|----------|-------------|
| Recipes | `localStorage` | Permanent (until cleared) |
| Meal Plans | `localStorage` | Permanent, organized by date |
| Shopping Lists | In-memory | Session-only (regenerate as needed) |

### Browser Compatibility
- ✅ Chrome/Edge (Chromium-based)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (responsive design)

> **Note**: Data is stored per-browser and per-device. Switching browsers or devices requires re-entry unless you use the future backend sync feature.

---

## 👨‍👩‍👧‍👦 Tips for Families with Young Kids

### Recipe Tagging Strategy
- Mark all **"Kid-Friendly"** recipes - these become your go-to meals for busy nights
- Use **repetition warnings** to ensure nutritional variety
- Keep a mix of **quick meals (<30 min)** for hectic days

### Weekly Planning Workflow
1. **Sunday evening**: Plan next week's meals (5 minutes)
2. **Before shopping trip**: Generate your shopping list
3. **At the store**: Check off items as you go through each section
4. **During the week**: Adjust meals if needed by removing and re-adding

### Recipe Ideas for Young Kids (Ages 3-6)
- 🧀 Pasta dishes with mild sauces
- 🍗 Chicken nuggets or tenders (homemade is healthier!)
- 🌮 Quesadillas with cheese and familiar veggies
- 🧀 Mac and cheese variations
- 🍕 Pizza night (homemade or store-bought base)
- 🥢 Stir-fry with familiar vegetables hidden in sauce

---

## 🔧 Technical Details

### Architecture
```
┌─────────────────────────────────────┐
│         Frontend Only              │
│  ┌──────────┬──────────┬─────────┐ │
│  │ HTML/CSS │ JavaScript│ Local   │ │
│  │ (UI)     │ (Logic)  │ Storage │ │
│  └──────────┴──────────┴─────────┘ │
└─────────────────────────────────────┘
```

### File Structure
```
meal-planner/
├── index.html              # Main application interface & styles
├── app.js                  # All application logic (1000+ lines)
├── README.md               # This file
├── deployment-guide.md     # Hosting instructions
└── backend-integration-plan.md  # Future sync roadmap
```

### Tech Stack
- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: CSS3 with CSS Variables for theming
- **Storage**: Web Storage API (localStorage)
- **No dependencies** - Pure browser technologies

---

## 🚧 Roadmap & Future Enhancements

### Phase 1: Backend Sync (In Progress)
- [ ] Node.js/Express or Python/FastAPI backend
- [ ] SQLite or PostgreSQL database
- [ ] User authentication (JWT-based)
- [ ] REST API for recipes, meals, shopping lists
- [ ] Cross-device synchronization

### Phase 2: Advanced Features
- [ ] Import recipes from websites or PDF files
- [ ] Export shopping list as PDF or text file
- [ ] Pantry inventory tracking (avoid buying duplicates)
- [ ] Nutrition information per meal
- [ ] Meal cost estimation and budgeting
- [ ] Share meals/shopping lists with family members

### Phase 3: AI & Smart Features
- [ ] Recipe recommendations based on pantry contents
- [ ] Auto-generate weekly plans from preferences
- [ ] Nutrition balancing suggestions
- [ ] Seasonal ingredient optimization

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **"No data showing up after refresh"** | Check if localStorage is enabled in browser settings. Try clearing the page and re-entering a recipe. |
| **"Shopping list not generating"** | Ensure you have at least one meal planned for the current week and that recipes have ingredients listed. |
| **"Can't find my data after switching browsers"** | Data is stored per-browser. Switch back to the original browser or wait for backend sync feature. |
| **"App looks broken on mobile"** | Clear browser cache (Ctrl+Shift+R) - responsive design should work on all screen sizes. |

---

## 🤝 Contributing

This project welcomes contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/AmazingFeature`
3. **Commit your changes**: `git commit -m 'Add some AmazingFeature'`
4. **Push to the branch**: `git push origin feature/AmazingFeature`
5. **Open a Pull Request**

### Development Guidelines
- Keep code well-commented (especially in `app.js`)
- Follow existing naming conventions
- Test on multiple browsers before submitting
- Update documentation if adding new features

---

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 dewatson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🤖 AI-Assisted Development

This project was developed with assistance from **Qwen3.5** running locally via LM Studio Bionic. The backend prototype, documentation improvements, and deployment guides were created through collaborative AI-assisted development.

## 🙏 Acknowledgments

- Built with ❤️ for families who want to eat better together
- Inspired by the daily challenge of "What's for dinner?"
- Special thanks to all beta testers and early users

---

**Questions or feedback?** Feel free to open an issue on GitHub or check the code comments in `app.js` - it's well-documented for easy customization!
