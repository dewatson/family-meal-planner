/**
 * Recipe Import Utilities
 * Supports multiple input formats: Manual, HTML/Webpage, Photo (OCR)
 */

// Standardized Recipe Schema
const RECIPE_SCHEMA = {
    required: ['name', 'ingredients', 'instructions'],
    properties: {
        name: { type: 'string', minLength: 1 },
        cuisine: { type: 'string' },
        prepTime: { type: 'number', minimum: 0 }, // minutes
        cookTime: { type: 'number', minimum: 0 }, // minutes  
        totalTime: { type: 'number', minimum: 0 }, // minutes
        servings: { type: 'number', minimum: 1 },
        kidFriendly: { type: 'boolean' },
        quickMeal: { type: 'boolean' },
        ingredients: { 
            type: 'array',
            items: { type: 'string', minLength: 1 },
            minLength: 1
        },
        instructions: { 
            oneOf: [
                { type: 'string', minLength: 1 }, // paragraph format
                { 
                    type: 'array',
                    items: { type: 'string', minLength: 1 },
                    minLength: 1 
                } // step-by-step format
            ]
        },
        notes: { type: 'string' },
        difficulty: { enum: ['Easy', 'Medium', 'Hard'] },
        tags: { type: 'array', items: { type: 'string' } }
    }
};

/**
 * Recipe Importer - Handles multiple input sources
 */
class RecipeImporter {
    
    /**
     * Parse recipe from HTML webpage content
     * @param {string} html - Raw HTML string or URL
     * @returns {Object} Parsed recipe object
     */
    static async fromHTML(htmlContent) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlContent, 'text/html');
        
        // Try to find JSON-LD structured data first (most reliable)
        const jsonLdData = this.extractJSONLD(doc);
        if (jsonLdData && jsonLdData.recipe) {
            return this.normalizeFromJSONLD(jsonLdData.recipe);
        }
        
        // Fallback: Try to parse from common recipe page patterns
        return this.parseRecipePage(doc);
    }
    
    /**
     * Extract JSON-LD structured data from HTML
     */
    static extractJSONLD(doc) {
        const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
        
        for (const script of scripts) {
            try {
                const data = JSON.parse(script.textContent);
                
                // Check if it's a recipe or contains recipes
                if (data['@type'] === 'Recipe') {
                    return { recipe: data };
                }
                
                // Check @graph array
                if (data['@graph']) {
                    const recipe = data['@graph'].find(item => 
                        item['@type'] === 'Recipe' || 
                        Array.isArray(item['@type']) && item['@type'].includes('Recipe')
                    );
                    if (recipe) {
                        return { recipe: recipe };
                    }
                }
            } catch (e) {
                console.warn('Failed to parse JSON-LD:', e);
            }
        }
        
        return null;
    }
    
    /**
     * Normalize JSON-LD recipe format to our schema
     */
    static normalizeFromJSONLD(recipeData) {
        // Extract and clean ingredients
        const ingredients = Array.isArray(recipeData.recipeIngredient) 
            ? recipeData.recipeIngredient.map(ing => {
                if (typeof ing === 'string') return ing;
                if (ing['@type'] === 'QuantitativeValue') {
                    return `${ing.value} ${ing.unitText || ''}`.trim();
                }
                return ing.name || String(ing);
            })
            : [];
        
        // Extract and format instructions as steps
        let instructions = recipeData.recipeInstructions || [];
        
        if (typeof instructions === 'string') {
            // Split paragraph into steps
            instructions = this.splitInstructionsIntoSteps(instructions);
        } else if (Array.isArray(instructions)) {
            // Convert HowToStep objects to strings
            instructions = instructions.map(inst => {
                if (typeof inst === 'string') return inst;
                if (inst['@type'] === 'HowToStep') {
                    let text = inst.text || '';
                    // Remove HTML tags
                    text = this.stripHTML(text);
                    return text.trim();
                }
                return String(inst);
            }).filter(step => step.length > 0);
        }
        
        // Parse time durations (ISO 8601 format like "PT10M", "PTH4M30S")
        const prepTime = this.parseDuration(recipeData.prepTime);
        const cookTime = this.parseDuration(recipeData.cookTime);
        const totalTime = this.parseDuration(recipeData.totalTime) || (prepTime + cookTime);
        
        return {
            name: recipeData.name || 'Untitled Recipe',
            cuisine: Array.isArray(recipeData.recipeCuisine) 
                ? recipeData.recipeCuisine[0]?.name || recipeData.recipeCuisine[0] 
                : recipeData.recipeCuisine || 'Unknown',
            prepTime: prepTime,
            cookTime: cookTime,
            totalTime: totalTime,
            servings: this.parseServings(recipeData.recipeYield),
            kidFriendly: false, // Will be set by user
            quickMeal: totalTime <= 30,
            ingredients: ingredients,
            instructions: instructions,
            notes: recipeData.description || '',
            difficulty: this.estimateDifficulty(totalTime, ingredients.length),
            tags: []
        };
    }
    
    /**
     * Parse ISO 8601 duration to minutes
     */
    static parseDuration(durationStr) {
        if (!durationStr) return null;
        
        const match = String(durationStr).match(/PT(?:(\d+)H)?(?:\.?(\d+)M)?(?:\.?(\d+)S)?/);
        if (match) {
            const hours = parseFloat(match[1]) || 0;
            const minutes = parseFloat(match[2]) || 0;
            const seconds = parseFloat(match[3]) || 0;
            return Math.round(hours * 60 + minutes + seconds / 60);
        }
        return null;
    }
    
    /**
     * Parse servings from recipeYield
     */
    static parseServings(yieldStr) {
        if (!yieldStr) return 4; // default
        
        const match = String(yieldStr).match(/(\d+(?:\.\d+)?)\s*(?:servings?|people|portions)/i);
        if (match) {
            return parseInt(match[1]);
        }
        
        // Try to extract just a number
        const numMatch = String(yieldStr).match(/(\d+(?:\.\d+)?)/);
        if (numMatch) {
            return parseInt(numMatch[1]);
        }
        
        return 4;
    }
    
    /**
     * Split instruction text into logical steps
     */
    static splitInstructionsIntoSteps(text) {
        // Remove HTML tags first
        text = this.stripHTML(text);
        
        // Common step-starting verbs and phrases
        const stepPatterns = [
            /\b(add|combine|mix|stir|cook|bake|fry|saute|sauté|boil|simmer|heat|melt|whisk|fold|knead|chop|dice|mince|slice|cut|prepare|preheat|set aside|remove|transfer|pour|spread|fill|top|garnish|serve)\b/i,
            /\b(once|while|after|before|meanwhile|next|then|finally|last)\b/i,
            /^\d+[\.\)]/ // Numbered steps like "1." or "2)"
        ];
        
        const sentences = text.split(/(?<=[.!?])\s+/);
        const steps = [];
        let currentStep = '';
        
        for (const sentence of sentences) {
            const trimmed = sentence.trim();
            if (!trimmed) continue;
            
            // Check if this starts a new step
            const isNewStep = stepPatterns.some(pattern => pattern.test(trimmed));
            
            if (isNewStep && currentStep) {
                steps.push(currentStep);
                currentStep = trimmed;
            } else {
                currentStep += (currentStep ? ' ' : '') + trimmed;
            }
        }
        
        if (currentStep) {
            steps.push(currentStep);
        }
        
        // If we only got one big block, try splitting by action verbs
        if (steps.length === 1 && steps[0].length > 200) {
            const actionSplit = steps[0].split(/(?=\s+(?:add|stir|cook|mix|combine|heat|melt|whisk|pour))\b/i);
            return actionSplit.filter(s => s.trim().length > 10).map(s => s.trim());
        }
        
        return steps;
    }
    
    /**
     * Strip HTML tags from text
     */
    static stripHTML(html) {
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    }
    
    /**
     * Estimate difficulty based on time and ingredient count
     */
    static estimateDifficulty(totalTime, ingredientCount) {
        if (totalTime < 30 && ingredientCount < 8) return 'Easy';
        if (totalTime < 60 && ingredientCount < 12) return 'Medium';
        return 'Hard';
    }
    
    /**
     * Parse recipe from webpage using heuristics (fallback method)
     */
    static parseRecipePage(doc) {
        // Try common selectors for recipe content
        const selectors = {
            title: ['h1', '.recipe-title', '.entry-title', '[class*="title"]'],
            ingredients: ['.ingredients', '[class*="ingredient"]', '#ingredients', 'ul[class*="ingredient"]'],
            instructions: ['.instructions', '[class*="instruction"]', '#instructions', 'ol[class*="step"]']
        };
        
        const title = this.findFirstText(doc, selectors.title);
        const ingredientsElement = this.findElementBySelectors(doc, selectors.ingredients);
        const instructionsElement = this.findElementBySelectors(doc, selectors.instructions);
        
        if (!title) {
            throw new Error('Could not find recipe title');
        }
        
        // Extract ingredients list
        let ingredients = [];
        if (ingredientsElement) {
            const liElements = ingredientsElement.querySelectorAll('li');
            if (liElements.length > 0) {
                ingredients = Array.from(liElements).map(li => this.stripHTML(li.textContent)).filter(t => t.trim().length > 0);
            } else {
                // Try to split by line breaks or bullets
                const text = this.stripHTML(ingredientsElement.innerHTML);
                ingredients = text.split(/\n|-•/).map(s => s.trim()).filter(s => s.length > 2);
            }
        }
        
        // Extract instructions as steps
        let instructions = [];
        if (instructionsElement) {
            const stepElements = instructionsElement.querySelectorAll('li, p');
            if (stepElements.length > 0) {
                instructions = Array.from(stepElements).map(step => this.stripHTML(step.textContent)).filter(t => t.trim().length > 0);
            } else {
                const text = this.stripHTML(instructionsElement.innerHTML);
                instructions = this.splitInstructionsIntoSteps(text);
            }
        }
        
        return {
            name: title,
            cuisine: 'Unknown',
            prepTime: null,
            kidFriendly: false,
            quickMeal: false,
            ingredients: ingredients,
            instructions: instructions,
            notes: ''
        };
    }
    
    /**
     * Find first element matching any of the selectors
     */
    static findElementBySelectors(doc, selectors) {
        for (const selector of selectors) {
            const el = doc.querySelector(selector);
            if (el && this.stripHTML(el.textContent).length > 10) {
                return el;
            }
        }
        return null;
    }
    
    /**
     * Find text from first matching element
     */
    static findFirstText(doc, selectors) {
        for (const selector of selectors) {
            const el = doc.querySelector(selector);
            if (el) {
                const text = this.stripHTML(el.textContent).trim();
                if (text.length > 0 && text.length < 200) { // Likely a title
                    return text;
                }
            }
        }
        return null;
    }
    
    /**
     * Import recipe from image using OCR
     * Requires Tesseract.js to be loaded
     */
    static async fromImage(imageFileOrUrl) {
        if (typeof Tesseract === 'undefined') {
            throw new Error('Tesseract.js not loaded. Include <script src="https://cdn.jsdelivr.net/npm/tesseract.js@4/dist/tesseract.min.js">");');
        }
        
        const worker = await Tesseract.createWorker('eng');
        
        let imageData;
        if (typeof imageFileOrUrl === 'string') {
            // It's a URL or base64
            imageData = imageFileOrUrl;
        } else if (imageFileOrUrl instanceof File || imageFileOrUrl instanceof Blob) {
            // Convert file to data URL
            const reader = new FileReader();
            imageData = await new Promise((resolve, reject) => {
                reader.onload = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(imageFileOrUrl);
            });
        } else {
            throw new Error('Invalid image input');
        }
        
        const { data: { text } } = await worker.recognize(imageData);
        await worker.terminate();
        
        // Parse the OCR text into a recipe structure
        return this.parseFromPlainText(text);
    }
    
    /**
     * Parse recipe from plain text (OCR output or copy-paste)
     */
    static parseFromPlainText(text) {
        const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        
        // Find title (usually first non-empty line, short)
        const titleLine = lines.find(line => line.length < 100 && !line.match(/^[\d•\-*]/));
        const titleIndex = lines.indexOf(titleLine);
        
        // Find ingredients section
        const ingredientHeaders = ['ingredients', 'what you need', 'items', 'supplies'];
        const ingredientStart = lines.findIndex((line, idx) => 
            idx > titleIndex && 
            ingredientHeaders.some(h => line.toLowerCase().includes(h))
        );
        
        // Find instructions section  
        const instructionHeaders = ['instructions', 'directions', 'method', 'steps', 'how to', 'procedure'];
        const instructionStart = lines.findIndex((line, idx) => 
            idx > (ingredientStart || titleIndex) &&
            instructionHeaders.some(h => line.toLowerCase().includes(h))
        );
        
        // Extract ingredients
        let ingredients = [];
        if (ingredientStart >= 0) {
            const ingredientEnd = instructionStart >= 0 ? instructionStart : lines.length;
            for (let i = ingredientStart + 1; i < ingredientEnd; i++) {
                const line = lines[i];
                // Stop at empty line or next section
                if (!line || line.length > 200) break;
                // Ingredient lines often start with numbers, bullets, or measurements
                if (line.match(/^[\d•\-*]\s/)|| line.match(/^\d+\/\d+/) || line.match(/^\d+\s*(?:cups?|tbsp?tsp?|lb|oz|g|kg|ml|l)/i)) {
                    ingredients.push(line.replace(/^[\d•\-*]\s*/, ''));
                }
            }
        }
        
        // Extract instructions as steps
        let instructions = [];
        if (instructionStart >= 0) {
            for (let i = instructionStart + 1; i < lines.length; i++) {
                const line = lines[i];
                if (!line) continue;
                
                // Numbered steps or action-starting sentences
                if (line.match(/^\d+[\.\)]\s/) || 
                    line.match(/\b(add|mix|stir|cook|combine|heat)\b/i)) {
                    instructions.push(line.replace(/^[\d\.]\s*/, ''));
                } else if (line.length < 150) {
                    // Short lines are likely steps
                    instructions.push(line);
                }
            }
        }
        
        return {
            name: titleLine || 'Untitled Recipe',
            cuisine: 'Unknown',
            prepTime: null,
            kidFriendly: false,
            quickMeal: false,
            ingredients: ingredients.length > 0 ? ingredients : ['(Ingredients not detected - please add manually)'],
            instructions: instructions.length > 0 ? instructions : ['(Instructions not detected - please add manually)'],
            notes: 'Imported from text/OCR'
        };
    }
    
    /**
     * Import recipe from PDF file using pdf.js
     * @param {File} pdfFile - PDF file object from file input
     * @returns {Object} Parsed recipe object
     */
    static async fromPDF(pdfFile) {
        if (typeof pdfjsLib === 'undefined') {
            throw new Error('pdf.js library not loaded');
        }
        
        // Read the PDF file as an ArrayBuffer
        const arrayBuffer = await pdfFile.arrayBuffer();
        
        // Load the PDF document
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        let fullText = [];
        
        // Extract text from each page
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText.push(pageText);
        }
        
        // Combine all pages and parse as plain text
        const combinedText = fullText.join('\n\n');
        return this.parsePlainRecipeText(combinedText);
    }
    
    /**
     * Validate recipe against schema
     */
    static validate(recipe) {
        const errors = [];
        
        for (const field of RECIPE_SCHEMA.required) {
            if (!recipe[field]) {
                errors.push(`Missing required field: ${field}`);
            }
        }
        
        if (recipe.ingredients && !Array.isArray(recipe.ingredients)) {
            errors.push('Ingredients must be an array');
        } else if (recipe.ingredients && recipe.ingredients.length === 0) {
            errors.push('At least one ingredient is required');
        }
        
        if (recipe.instructions) {
            if (typeof recipe.instructions === 'string' && !recipe.instructions.trim()) {
                errors.push('Instructions cannot be empty');
            } else if (Array.isArray(recipe.instructions) && recipe.instructions.length === 0) {
                errors.push('At least one instruction step is required');
            }
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RecipeImporter, RECIPE_SCHEMA };
}
