# 📄 PDF Import Feature Guide

## Overview
Your Family Meal Planner now supports importing recipes from PDF files! This uses Mozilla's **pdf.js** library to extract text from PDFs and then parses it using the same intelligent recipe detection that works with HTML and OCR.

## How It Works

### Technical Implementation
1. **pdf.js Library** - Loads from CDN to parse PDF files in the browser
2. **Text Extraction** - Extracts all text content from every page of the PDF
3. **Recipe Parsing** - Uses `RecipeImporter.parsePlainRecipeText()` to find:
   - Recipe name (first line or title)
   - Ingredients (lines with measurements, bullets, or numbers)
   - Instructions (numbered steps or action verbs like "mix", "cook", etc.)

### Supported PDF Types
✅ **Works Best With:**
- Text-based PDFs (digital recipes from websites)
- Scanned documents with clear text
- Multi-page recipe books
- Cookbooks with standard formatting

⚠️ **May Have Issues With:**
- Image-only PDFs (scans that aren't OCR'd) - use the Photo Import feature instead
- Handwritten recipes
- Highly stylized or complex layouts
- Password-protected PDFs

## How to Use

### Step 1: Prepare Your PDF
Make sure your recipe is in a PDF file. You can:
- Save web pages as PDF (Print → Save as PDF)
- Export from e-book readers
- Scan physical recipes (use OCR software first for best results)

### Step 2: Import the Recipe
1. Click **"Recipes"** tab
2. Click **"+ Add Recipe"** button
3. Select **"From File"** method
4. Click to upload or drag-and-drop your PDF file
5. Wait for text extraction (may take a few seconds for multi-page PDFs)

### Step 3: Review & Edit
The app will show you a preview of what it extracted:
- ✅ Recipe name
- ✅ Ingredients list
- ✅ Instructions/steps
- ⚠️ May need manual editing if formatting was complex

Click **"Save Recipe"** to add it to your collection!

## Example PDFs That Work Well

### 1. Web-Saved Recipes
Most recipe websites can be saved as PDF:
```
Example: AllRecipes, Food Network, BBC Good Food
→ Right-click page → Print → Save as PDF
→ Import into Meal Planner
```

### 2. Digital Cookbooks
Many cookbooks are available as PDFs:
- Public domain cookbooks (Internet Archive)
- Free recipe ebooks
- Family recipe collections

### 3. Email/Document Recipes
Forwarded recipes or saved documents can be converted to PDF and imported.

## Troubleshooting

### "No ingredients detected"
**Solution:** The PDF may have unusual formatting. Try:
1. Opening the PDF in a browser (Chrome)
2. Copy-pasting the text directly into the "From Webpage" import box
3. Or use the Photo Import feature for scanned images

### Recipe name is wrong
**Solution:** The app uses the first line as the name by default. You can:
1. Edit it in the preview screen before saving
2. Rename it after importing from the recipe card

### Text looks garbled or missing
**Possible causes:**
- PDF contains images instead of text → Use Photo Import (OCR) feature
- PDF is password protected → Remove password first
- Very old PDF format → Try converting to a newer version

## Performance Notes

- **Single-page PDFs**: ~1-2 seconds processing time
- **Multi-page PDFs** (5+ pages): ~5-10 seconds
- **Large cookbooks** (50+ pages): May take 30+ seconds, but will extract all recipes!

## Future Enhancements

Potential improvements for later versions:
- [ ] Batch import multiple recipes from one PDF
- [ ] Better handling of column layouts
- [ ] Support for password-protected PDFs
- [ ] AI-powered recipe detection (when backend is added)
- [ ] Preserve images from PDF recipes

## Technical Details (For Developers)

### Libraries Used
```javascript
// pdf.js - Mozilla's PDF rendering library
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script>pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';</script>
```

### Code Location
- **PDF parsing**: `RecipeImporter.fromPDF()` in `recipe-importer.js` (lines 450-480)
- **File handling**: `handleFileUpload()` in `index.html` (inline script section)
- **Text extraction**: Uses pdf.js `getTextContent()` API

### File Flow
```
User uploads PDF file
    ↓
PDF loaded as ArrayBuffer
    ↓
pdf.js extracts text from each page
    ↓
Combined text passed to parsePlainRecipeText()
    ↓
Recipe object created with name, ingredients, instructions
    ↓
Preview shown for user review
    ↓
Saved to localStorage (or backend when added)
```

## Credits
- **PDF Parsing**: Mozilla pdf.js library (MIT License)
- **Built with**: Qwen3.5 local AI model assistance

---

**Questions or issues?** Check the main README.md or visit the GitHub repository!
