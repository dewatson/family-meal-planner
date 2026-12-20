# Delete & Reset Features Guide

## 🗑️ Delete Individual Recipes

Each recipe card now has a **Delete** button in the top-right corner.

### How to Delete a Recipe:

1. Go to the **"Recipes"** tab
2. Find the recipe you want to delete
3. Click the **🗑️ Delete** button on the recipe card
4. Confirm by clicking **"OK"** in the popup
5. Recipe is removed immediately

### Safety Features:
- ✅ Confirmation dialog prevents accidental deletion
- ✅ Shows the recipe name before deleting
- ✅ Clear warning that it "cannot be undone"
- ✅ Console logging for debugging

---

## ⚠️ Reset All Data

The **"Reset All Data"** button clears everything and starts fresh.

### What Gets Deleted:
- 📖 **All recipes** (custom + imported)
- 📅 **All meal plans** 
- 🏠 **Custom pantry items** (keeps defaults: Salt, Pepper, Olive Oil)

### How to Reset:

1. Go to the **"Recipes"** tab
2. Click the **⚠️ Reset All Data** button (red, on the right side)
3. A dialog shows what will be deleted
4. **Type "RESET"** exactly (case-sensitive) to confirm
5. Click OK or press Enter

### Safety Features:
- ✅ Shows exact count of items that will be deleted
- ✅ Requires typing "RESET" to prevent accidents
- ✅ Case-sensitive (must be uppercase)
- ✅ Cancel option available at any point
- ✅ Keeps default pantry staples

---

## 🔄 Quick Reset via Console

For power users, you can also reset via browser console:

1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Type: `localStorage.clear()`
4. Press Enter
5. Refresh the page (F5)

---

## 💡 Tips

### Before Deleting:
- **Export important recipes** if you might need them later
- **Take a screenshot** of meal plans before resetting
- **Load sample recipes** after reset to get started quickly

### After Resetting:
1. Click **"Load Sample Recipes"** to restore the default 7 recipes
2. Start importing your own recipes again
3. Rebuild your pantry staples as needed

---

## 🎨 Visual Changes

### Recipe Cards Now Show:
```
┌─────────────────────────────────────┐
│ Spaghetti Bolognese      [🗑️ Delete]│  ← New delete button
│ ⏱️ 40 min    🥄 9 ingredients       │
│ Instructions preview...             │
│ 👶 Kid-Friendly ⚡ Quick Italian     │
└─────────────────────────────────────┘
```

### Recipe Section Buttons:
```
[📦 Load Sample] [📥 Import] [+ Add] | [⚠️ Reset All Data]
                                         ↑ New reset button (red)
```

---

## 🔧 Technical Details

### Files Modified:
- `app.js` - Added `deleteRecipe()` and `resetAllData()` functions (+106 lines)
- `index.html` - Added delete buttons to recipe cards + Reset All Data button (+3 lines)

### Functions Added:
```javascript
// Delete a single recipe by ID
function deleteRecipe(recipeId) { ... }

// Reset all data with confirmation
function resetAllData() { ... }
```

---

## ❓ FAQ

**Q: Can I undo a deletion?**  
A: No, deletions are permanent. That's why there's a confirmation dialog!

**Q: Does reset delete sample recipes?**  
A: Yes, it clears everything. Just click "Load Sample Recipes" to restore them.

**Q: What pantry items stay after reset?**  
A: The 3 defaults: Salt, Black Pepper, and Olive Oil

**Q: Can I export recipes before deleting?**  
A: Not yet - that's a planned feature for future versions!

---

## 🚀 Future Improvements

Planned features to make data management easier:
- [ ] Export recipes to JSON file
- [ ] Import recipes from backup JSON
- [ ] Undo/Redo functionality
- [ ] Archive recipes instead of deleting
- [ ] Bulk delete multiple recipes at once

---

**Enjoy your new data control features!** 🎉
