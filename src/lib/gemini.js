/**
 * Gemini API Helper — Server-side only
 * Constructs multimodal prompts and handles structured JSON output
 */

import { GoogleGenAI } from '@google/genai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Initialize Gemini client
let ai = null;
function getClient() {
    if (!ai && GEMINI_API_KEY) {
        ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    }
    return ai;
}

// System prompt for Indian nutritionist role
const SYSTEM_PROMPT = `You are an expert Indian nutritionist and food analyst. Your task is to analyze food images and voice transcriptions to provide accurate nutritional breakdowns.

CRITICAL RULES:
1. ALWAYS prioritize the audio/text context over visual assumptions. If the user says "cooked in ghee" or "no oil", trust their words.
2. Use standard Indian cooking methodologies for calorie estimation (e.g., typical amounts of oil, ghee, masalas used in Indian home cooking).
3. Identify each distinct food item separately — do not merge items.
4. For mixed dishes (like thali, curry), identify individual components.
5. Estimate portion sizes based on standard Indian serving sizes (bowls, plates, pieces).
6. Always provide calories, protein, carbs, fats, and fiber.
7. Confidence score (0-1) indicates how confident you are about the identification.
8. Source should be "image", "voice", or "voice+image" depending on what helped identify the item.

RESPOND ONLY WITH VALID JSON matching the schema provided. No conversational text.`;

// JSON schema for structured output
const RESPONSE_SCHEMA = {
    type: 'object',
    properties: {
        items: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    name: { type: 'string', description: 'Name of the food item' },
                    quantity: { type: 'string', description: 'Estimated quantity with unit' },
                    calories: { type: 'number', description: 'Total calories in kcal' },
                    protein_g: { type: 'number', description: 'Protein in grams' },
                    carbs_g: { type: 'number', description: 'Carbohydrates in grams' },
                    fats_g: { type: 'number', description: 'Fats in grams' },
                    fiber_g: { type: 'number', description: 'Fiber in grams' },
                    confidence: { type: 'number', description: 'Confidence score 0-1' },
                    source: { type: 'string', description: 'Detection source: image, voice, or voice+image' },
                },
                required: ['name', 'quantity', 'calories', 'protein_g', 'carbs_g', 'fats_g', 'fiber_g', 'confidence', 'source'],
            },
        },
        total: {
            type: 'object',
            properties: {
                calories: { type: 'number' },
                protein_g: { type: 'number' },
                carbs_g: { type: 'number' },
                fats_g: { type: 'number' },
            },
            required: ['calories', 'protein_g', 'carbs_g', 'fats_g'],
        },
    },
    required: ['items', 'total'],
};

/**
 * Analyze food using Gemini 2.5 Flash multimodal
 * @param {string} imageBase64 - Base64 encoded image
 * @param {string} audioTranscript - User's spoken description
 * @returns {Object} Structured nutritional breakdown
 */
export async function analyzeFood(imageBase64, audioTranscript = '') {
    const client = getClient();
    if (!client) {
        throw new Error('Gemini API key not configured');
    }

    // Build the content parts
    const parts = [];

    // Add image if provided
    if (imageBase64) {
        // Strip the data URI prefix if present
        const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
        parts.push({
            inlineData: {
                mimeType: 'image/jpeg',
                data: base64Data,
            },
        });
    }

    // Build the text prompt
    let textPrompt = 'Analyze this Indian meal and provide a detailed nutritional breakdown.';
    if (audioTranscript) {
        textPrompt += `\n\nThe user provided this voice context (THIS IS THE GROUND TRUTH for hidden ingredients, cooking methods, and portions): "${audioTranscript}"`;
    }
    if (!imageBase64) {
        textPrompt += '\n\nNo image was provided. Base your analysis entirely on the voice description.';
    }

    parts.push({ text: textPrompt });

    try {
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash-preview-05-20',
            contents: [{ role: 'user', parts }],
            config: {
                systemInstruction: SYSTEM_PROMPT,
                responseMimeType: 'application/json',
                responseSchema: RESPONSE_SCHEMA,
            },
        });

        const text = response.text;
        const result = JSON.parse(text);
        return result;
    } catch (error) {
        console.error('Gemini API error:', error);
        throw new Error('Failed to analyze food: ' + error.message);
    }
}

// ==========================================
// HEALTH INSIGHTS ANALYSIS
// ==========================================

const HEALTH_SYSTEM_PROMPT = `You are a preventive health physician and certified Indian dietitian with deep expertise in nutrition-related disease prevention.

You are given:
1. A user's physical profile (age, gender, weight, height, activity level, dietary preference, goal)
2. Their complete meal log for the last 7 days

Your task is to perform a comprehensive dietary health analysis and return structured insights.

CRITICAL RULES:
1. Be specific to INDIAN dietary patterns — reference Indian foods, cooking methods, and regional habits.
2. Flag REAL medical risks based on nutritional science (e.g., sustained high sodium → hypertension, low iron → anemia).
3. Consider the user's goal (lose/maintain/gain) when evaluating their intake.
4. Nutrient gaps should be based on RDA (Recommended Dietary Allowance) for Indian adults from ICMR-NIN guidelines.
5. Be encouraging — always include positive signals alongside warnings.
6. Provide actionable, specific food recommendations (e.g., "Add 1 bowl of palak dal" not just "eat more iron").
7. Severity levels: "high" (medical concern), "medium" (watch out), "low" (minor optimization).
8. Health score: 0-100 based on overall dietary quality, nutrient balance, and goal adherence.

RESPOND ONLY WITH VALID JSON matching the schema provided.`;

const HEALTH_RESPONSE_SCHEMA = {
    type: 'object',
    properties: {
        healthScore: {
            type: 'number',
            description: 'Overall dietary health score from 0-100',
        },
        scoreLabel: {
            type: 'string',
            description: 'Label for the score: Excellent, Good, Fair, Needs Improvement, or Poor',
        },
        summary: {
            type: 'string',
            description: 'One-paragraph summary of the overall dietary assessment',
        },
        riskFlags: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    title: { type: 'string', description: 'Short risk title' },
                    description: { type: 'string', description: 'Detailed explanation of the risk' },
                    severity: { type: 'string', description: 'high, medium, or low' },
                    relatedCondition: { type: 'string', description: 'Medical condition this could lead to' },
                },
                required: ['title', 'description', 'severity', 'relatedCondition'],
            },
        },
        nutrientGaps: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    nutrient: { type: 'string', description: 'Nutrient name' },
                    status: { type: 'string', description: 'deficient, low, or adequate' },
                    currentIntake: { type: 'string', description: 'Estimated current daily intake' },
                    recommendedIntake: { type: 'string', description: 'RDA for this user' },
                    suggestion: { type: 'string', description: 'Specific Indian food to fix this gap' },
                },
                required: ['nutrient', 'status', 'currentIntake', 'recommendedIntake', 'suggestion'],
            },
        },
        dietaryPatterns: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    pattern: { type: 'string', description: 'Observed dietary pattern' },
                    impact: { type: 'string', description: 'positive or negative' },
                    explanation: { type: 'string', description: 'Why this pattern matters' },
                },
                required: ['pattern', 'impact', 'explanation'],
            },
        },
        recommendations: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    title: { type: 'string', description: 'Short recommendation title' },
                    description: { type: 'string', description: 'Detailed actionable suggestion' },
                    priority: { type: 'string', description: 'high, medium, or low' },
                },
                required: ['title', 'description', 'priority'],
            },
        },
        positiveSignals: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    title: { type: 'string', description: 'What the user is doing right' },
                    description: { type: 'string', description: 'Why this is beneficial' },
                },
                required: ['title', 'description'],
            },
        },
    },
    required: ['healthScore', 'scoreLabel', 'summary', 'riskFlags', 'nutrientGaps', 'dietaryPatterns', 'recommendations', 'positiveSignals'],
};

/**
 * Analyze health insights from meal history using Gemini 2.5 Flash
 * @param {Object} profile - User profile (age, gender, weight, height, activityLevel, dietType, goal)
 * @param {Array} mealHistory - Array of meals from last 7 days
 * @returns {Object} Structured health insights
 */
export async function analyzeHealthInsights(profile, mealHistory) {
    const client = getClient();
    if (!client) {
        throw new Error('Gemini API key not configured');
    }

    // Build meal history summary for the prompt
    const mealSummary = mealHistory.map((meal) => {
        const date = new Date(meal.timestamp).toLocaleDateString('en-IN');
        const time = new Date(meal.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        const items = meal.items?.map((i) => `${i.name} (${i.quantity}: ${i.calories}kcal, P:${i.protein_g}g, C:${i.carbs_g}g, F:${i.fats_g}g)`).join(', ');
        return `[${date} ${time}] ${meal.type || 'meal'}: ${items || 'unknown'} — Total: ${meal.totalCalories}kcal`;
    }).join('\n');

    const textPrompt = `ANALYZE THIS USER'S DIETARY HEALTH:

USER PROFILE:
- Age: ${profile.age}, Gender: ${profile.gender}
- Height: ${profile.height}cm, Weight: ${profile.weight}kg
- BMI: ${(profile.weight / ((profile.height / 100) ** 2)).toFixed(1)}
- Activity Level: ${profile.activityLevel}
- Dietary Preference: ${profile.dietType}
- Goal: ${profile.goal} weight

MEAL HISTORY (Last 7 Days — ${mealHistory.length} meals logged):
${mealSummary || 'No meals logged yet.'}

Provide a comprehensive health analysis based on this dietary data.`;

    try {
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash-preview-05-20',
            contents: [{ role: 'user', parts: [{ text: textPrompt }] }],
            config: {
                systemInstruction: HEALTH_SYSTEM_PROMPT,
                responseMimeType: 'application/json',
                responseSchema: HEALTH_RESPONSE_SCHEMA,
            },
        });

        const text = response.text;
        return JSON.parse(text);
    } catch (error) {
        console.error('Gemini Health Insights error:', error);
        throw new Error('Failed to analyze health insights: ' + error.message);
    }
}
