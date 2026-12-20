# Recipe Import System Documentation

## Overview

The Family Meal Planner now supports three methods for adding recipes:

1. **Manual Entry** - Fill out a form with recipe details
2. **HTML/Webpage Import** - Paste URLs or HTML content, or upload saved HTML/PDF files
3. **Photo OCR (Beta)** - Upload photos of recipe cards or cookbook pages

### ✨ New Features (v2)
- ✅ **PDF Support** - Upload PDF recipe files (processed via OCR)
- ✅ **Edit Before Save** - Review and fix extracted data before saving
- ✅ **Smart Fallbacks** - Uses filename as recipe name if extraction fails

## Key Features

### 🔄 Automatic Instruction Formatting

The system automatically converts paragraph-style instructions into numbered step-by-step format using intelligent text parsing that recognizes:
- Action verbs (add, mix, stir, cook, etc.)
- Transition words (once, while, after, next, then, finally)
- Numbered patterns (1., 2), etc.)

### 📊 Standardized Recipe Schema

All recipes conform to a consistent structure:

```javascript
{
  name: string,           // Required
  cuisine: string,        // Optional
  prepTime: number,       // Minutes
  cookTime: number,       // Minutes  
  totalTime: number,      // Minutes
  servings: number,       // Number of people
  kidFriendly: boolean,   // Family-friendly flag
  quickMeal: boolean,     // Under 30 minutes
  ingredients: string[],  // Required array
  instructions: string[] | string,  // Required (array preferred)
  notes: string,          // Optional tips/notes
  difficulty: 'Easy' | 'Medium' | 'Hard',
  tags: string[]          // For categorization
}
```

## How to Use Each Import Method

### Method 1: From Webpage 🌐

**Best for:** Online recipes from websites with structured data

**Steps:**
1. Navigate to the "Import Recipe" tab
2. In the "From Webpage" card, either:
   - Paste a recipe URL (note: may have CORS limitations)
   - Copy and paste HTML content directly into the textarea
3. Click "Import from Webpage"
4. **Edit Before Save Modal appears** - Review and fix any extracted data:
   - Correct the recipe name if it was wrong
   - Fix ingredients or add missing ones
   - Edit instructions for clarity
   - Adjust prep time, servings, etc.
5. Click "Save Recipe" to finalize

**How it works:**
- First tries to extract JSON-LD structured data (most reliable)
- Falls back to parsing common HTML patterns if no structured data found
- Automatically splits paragraph instructions into logical steps

### Method 2: From File 📁

**Best for:** Saved recipe webpages or JSON recipe files

**Supported formats:**
- `.html` / `.htm` - Recipe webpages saved locally
- `.pdf` - PDF recipe files (processed via OCR)
- `.json` - Recipe files in our standardized format

**Steps:**
1. Navigate to the "Import Recipe" tab  
2. In the "From File" card, click to browse or drag & drop a file
3. The system automatically detects the file type and parses accordingly
4. **Edit Before Save Modal appears** - Review and fix any extracted data
5. Click "Save Recipe" to finalize

**For JSON files:**
- If instructions are in paragraph format, they'll be auto-split into steps
- All fields are validated against the schema before saving

### Method 3: From Photo (OCR) 📸

**Best for:** Physical recipe cards, cookbook pages, handwritten recipes

**Status:** Beta feature - accuracy varies based on image quality

**Steps:**
1. Navigate to the "Import Recipe" tab
2. In the "From Photo" card, click to upload or drag & drop an image
3. Wait for OCR processing (may take 5-15 seconds)
4. Review the extracted recipe - you may need to edit some fields
5. Click "Save to Recipes" or "Cancel"

**Tips for best results:**
- Use clear, well-lit photos
- Ensure text is horizontal and not too small
- Works best with printed text (handwriting recognition is limited)
- Simple layouts work better than complex multi-column pages

## Technical Implementation

### Files Modified/Created

| File | Purpose |
|------|---------|
| `recipe-importer.js` | Core import logic with RecipeImporter class |
| `index.html` | Added Import tab, UI cards, and handler functions |
| `app.js` | Updated recipe rendering to show formatted steps |
| `Recipes/crockpot_potato_soup.json` | Sample with step-by-step instructions |
| `Recipes/Crockpot Potato Soup.htm` | Test HTML file with JSON-LD data |

### Key Functions

#### RecipeImporter Class (`recipe-importer.js`)

```javascript
// Parse HTML webpage
await RecipeImporter.fromHTML(htmlContent)

// Parse image with OCR  
await RecipeImporter.fromImage(fileOrUrl)

// Split paragraph into steps
RecipeImporter.splitInstructionsIntoSteps(text)

// Validate recipe against schema
RecipeImporter.validate(recipe)
```

#### UI Handler Functions (`index.html`)

```javascript
importFromWeb()        // Handle URL/HTML import
handleFileUpload(files) // Process uploaded files
handlePhotoUpload(files) // Trigger OCR processing
showImportPreview(recipe) // Show preview before saving
saveImportedRecipe()   // Add to recipe collection
closeImportPreview()   // Cancel import
```

### Instruction Splitting Algorithm

The `splitInstructionsIntoSteps()` function uses multiple strategies:

1. **Sentence boundary detection** - Splits on `.!?` followed by space
2. **Action verb recognition** - Detects cooking verbs (add, mix, stir, etc.)
3. **Transition word detection** - Finds temporal markers (once, while, after)
4. **Numbered step patterns** - Recognizes "1.", "2)", etc.
5. **Fallback splitting** - If result is still one big block, splits on action verbs

Example transformation:

**Before:**
```
"Add potatoes and broth to slow cooker. Cook for 6 hours. Once cooked, 
mash the potatoes. Add cheese and stir until melted. Serve hot."
```

**After:**
```javascript
[
  "Add potatoes and broth to slow cooker. Cook for 6 hours.",
  "Once cooked, mash the potatoes.",
  "Add cheese and stir until melted.",
  "Serve hot."
]
```

## Known Limitations & Future Improvements

### Current Limitations

1. **CORS Restrictions** - Direct URL fetching only works for same-origin or CORS-enabled sites
   - *Workaround:* Paste HTML content directly instead of URLs
   
2. **OCR Accuracy** - Tesseract.js works well for clear printed text but struggles with:
   - Handwriting
   - Poor lighting or blurry images
   - Complex layouts with multiple columns
   - PDFs with scanned images (works best with text-based PDFs)

3. **Recipe Name Extraction** - Some websites don't have structured data, so name may be wrong
   - *Fixed:* System now uses filename as fallback
   - *Solution:* Edit the name in the "Edit Before Save" modal

### Planned Improvements

- [x] ~~Recipe editing modal to refine imports before saving~~ ✅ **DONE**
- [ ] Backend proxy server for CORS-free URL fetching  
- [x] ~~Support for more file formats (PDF)~~ ✅ **DONE**
- [ ] Duplicate recipe detection and merge options
- [ ] Batch import from multiple files
- [ ] Export recipes to various formats
- [ ] Recipe rating and review system

## Testing the System

### Test Files Included

1. **HTML Import Test:** `Recipes/Crockpot Potato Soup.htm`
   - Contains JSON-LD structured data
   - Also has fallback HTML structure
   
2. **JSON Import Test:** `Recipes/crockpot_potato_soup.json`
   - Properly formatted with step-by-step instructions
   - All schema fields populated

### Manual Testing Steps

1. Open `index.html` in a browser
2. Go to "Import Recipe" tab
3. Test each method:
   - **Webpage:** Paste HTML from the test file into textarea, click import
   - **File:** Upload either test file using drag-drop or browse
   - **Photo:** Take a photo of any printed recipe (or use a screenshot)
4. Verify preview shows correct ingredients and numbered steps
5. Save and check it appears in Recipes tab with formatted instructions

## Example Usage Scenarios

### Scenario 1: Importing from AllRecipes.com

1. Visit the recipe on AllRecipes.com
2. Right-click → "View Page Source"
3. Copy all the HTML (`Ctrl+A`, `Ctrl+C`)
4. In Meal Planner, go to Import tab
5. Paste into "From Webpage" textarea
6. Click import and review preview

### Scenario 2: Saving Recipes for Offline Use

1. Find a recipe online you want to save
2. Save the webpage (`Ctrl+S`)
3. Later, upload the saved HTML file via "From File"
4. Recipe is now in your collection with full formatting

### Scenario 3: Digitizing Grandma's Recipe Card

1. Take a clear photo of the recipe card
2. Upload via "From Photo" 
3. Review OCR results (may need to re-import if unclear)
4. Save to preserve the family recipe digitally!

## Troubleshooting

**Problem:** "Could not find recipe title"
- **Solution:** The HTML may not have structured data. Try pasting plain text in the modal instead.

**Problem:** Instructions still show as one paragraph
- **Solution:** The splitting algorithm may not have recognized step boundaries. Edit the recipe manually after saving.

**Problem:** OCR returns garbled text
- **Solution:** Try a clearer photo with better lighting and contrast. Ensure text is horizontal.

**Problem:** URL import doesn't work
- **Solution:** CORS restriction. Copy the page source and paste HTML directly instead.

---

For questions or issues, check the console for error messages and verify that Tesseract.js loaded successfully (required for OCR).
