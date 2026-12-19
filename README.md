# 🍽️ Family Meal Planner

A simple, offline-capable meal planning and grocery shopping tool designed for families.

## Features

### 📅 Weekly Calendar View
- Plan meals for each day of the week
- Navigate between weeks with arrow buttons
- Visual repetition warnings when you're eating the same thing too often
- Click any meal to remove it

### 📖 Recipe Database
- Add recipes manually with ingredients and instructions
- Tag recipes as "Kid-Friendly" or "Quick Meal"
- Filter by cuisine type (Italian, Mexican, Asian, etc.)
- Search recipes by name
- Recipes are saved locally in your browser

### 🛒 Smart Shopping List
- Auto-generate shopping list from your weekly meal plan
- Ingredients grouped by grocery store sections:
  - Produce
  - Meat & Seafood
  - Dairy & Eggs
  - Bakery
  - Pantry (Grains, Canned goods, Spices)
  - Frozen
  - Other
- Check off items as you shop
- Clear checked items when done

## How to Use

### Getting Started
1. Open `index.html` in your web browser
2. Start by adding recipes to your collection
3. Plan meals for the week on the calendar
4. Generate your shopping list before heading to the store

### Adding Recipes
1. Click the "Recipes" tab
2. Click "+ Add Recipe"
3. Fill in:
   - **Name**: What you call this dish
   - **Cuisine Type**: Helps with organization
   - **Prep Time**: In minutes (for quick meal detection)
   - **Kid-Friendly**: Check if your kids will eat it!
   - **Quick Meal**: Check if it takes less than 30 minutes
   - **Ingredients**: Add each ingredient on a separate line (e.g., "2 cups flour", "1 lb chicken breast")
   - **Instructions**: Optional step-by-step directions

### Planning Meals
1. Click the "Calendar" tab
2. Navigate to your desired week using ← and → buttons
3. Click "+ Add Meal"
4. Select:
   - Date (defaults to today)
   - Recipe from your collection
   - Serving size (default is 4 servings for a family of 4)

### Shopping
1. Plan all your meals for the week first
2. Go to the "Shopping List" tab
3. Click "Generate from Meals"
4. Your list will be organized by store sections
5. Check off items as you shop at the grocery store
6. Use "Clear Checked" to remove purchased items

## Data Storage

All your data is stored locally in your browser's localStorage:
- **Recipes**: Saved permanently until you clear browser data
- **Meals**: Saved permanently, organized by date
- **No account needed**: Everything stays on your device
- **Works offline**: Once loaded, no internet required

## Tips for Your Family (2 Adults + 6yo + 3yo)

### Recipe Tagging Strategy
- Mark all "Kid-Friendly" recipes - these are your go-to meals
- Use the repetition warning to ensure variety
- Keep a mix of quick meals (<30 min) for busy days

### Weekly Planning Workflow
1. **Sunday evening**: Plan next week's meals (5 minutes)
2. **Before shopping**: Generate shopping list
3. **At store**: Check off items as you go
4. **During the week**: Adjust meals if needed by removing and re-adding

### Recipe Ideas for Young Kids
- Pasta dishes with mild sauces
- Chicken nuggets or tenders (homemade)
- Quesadillas with cheese
- Mac and cheese variations
- Pizza night (homemade or store-bought base)
- Stir-fry with familiar vegetables

## Technical Details

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-responsive design for shopping on your phone
- No server required - runs entirely in the browser

### File Structure
```
meal-planner/
├── index.html    # Main application interface
├── app.js        # All application logic
└── README.md     # This file
```

## Future Enhancements (If You Want to Expand)

- Import recipes from websites or Google Drive files
- Export shopping list as PDF or text file
- Track what's in your pantry to avoid buying duplicates
- Nutrition information per meal
- Meal cost estimation
- Share meals/shopping lists with family members

## Troubleshooting

**"No data showing up after refresh"**
- Check if localStorage is enabled in your browser settings
- Try clearing the page and re-entering a recipe

**"Shopping list not generating"**
- Make sure you have at least one meal planned for the current week
- Ensure your recipes have ingredients listed

**"Can't find my data after switching browsers"**
- Data is stored per-browser. Switch back to the original browser or export/import manually

## Support

For issues or questions, check the code comments in `app.js` - it's well-documented for easy customization!
