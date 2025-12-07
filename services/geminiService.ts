import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, UserProfile, MealPlan } from "../types";

// Using Gemini 3 Pro Preview as requested for complex reasoning
const MODEL_NAME_ANALYSIS = "gemini-3-pro-preview";
// Using Flash for faster chat interactions
const MODEL_NAME_CHAT = "gemini-2.5-flash";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    foodItems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          portion: { type: Type.STRING },
          calories: { type: Type.NUMBER },
          macros: {
            type: Type.OBJECT,
            properties: {
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fats: { type: Type.NUMBER },
              calories: { type: Type.NUMBER },
            },
            required: ["protein", "carbs", "fats", "calories"]
          },
          confidence: { type: Type.NUMBER },
        },
        required: ["name", "portion", "calories", "macros", "confidence"]
      },
    },
    totalMacros: {
      type: Type.OBJECT,
      properties: {
        protein: { type: Type.NUMBER },
        carbs: { type: Type.NUMBER },
        fats: { type: Type.NUMBER },
        calories: { type: Type.NUMBER },
      },
      required: ["protein", "carbs", "fats", "calories"]
    },
    healthScore: { type: Type.NUMBER, description: "A score from 0 to 100 indicating healthiness based on user goals" },
    summary: { type: Type.STRING },
    dietaryWarnings: { type: Type.ARRAY, items: { type: Type.STRING } },
    recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["foodItems", "totalMacros", "healthScore", "summary", "dietaryWarnings", "recommendations"],
};

const mealPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    overview: { type: Type.STRING },
    days: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING },
          breakfast: { type: Type.STRING },
          lunch: { type: Type.STRING },
          dinner: { type: Type.STRING },
          snack: { type: Type.STRING },
          totalCalories: { type: Type.NUMBER },
        },
        required: ["day", "breakfast", "lunch", "dinner", "snack", "totalCalories"]
      }
    }
  },
  required: ["overview", "days"]
};

export const analyzeFoodImage = async (base64Image: string, mimeType: string, userProfile: UserProfile): Promise<AnalysisResult> => {
  try {
    const prompt = `
      Analyze the food in this image.
      User Profile:
      - Goal: ${userProfile.goals}
      - Conditions: ${userProfile.conditions}
      - Restrictions: ${userProfile.dietaryRestrictions}
      
      Identify all food items, estimate portion sizes, and calculate accurate nutritional values.
      Provide a health score (0-100) specifically calibrated to the user's goals and conditions.
      If the user has medical conditions (e.g. Diabetes), highlight specific risks or benefits in the 'recommendations' or 'dietaryWarnings'.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME_ANALYSIS,
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: mimeType } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        thinkingConfig: { thinkingBudget: 1024 } // Enable some thinking for better accuracy
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Analysis failed", error);
    throw error;
  }
};

export const generateMealPlan = async (userProfile: UserProfile): Promise<MealPlan> => {
  try {
    const prompt = `
      Create a personalized 7-day meal plan for this user.
      User Profile:
      - Age: ${userProfile.age}, Gender: ${userProfile.gender}
      - Weight: ${userProfile.weight}kg, Height: ${userProfile.height}cm
      - Goal: ${userProfile.goals}
      - Conditions: ${userProfile.conditions}
      - Dietary Restrictions: ${userProfile.dietaryRestrictions}

      The plan should be practical, varied, and strictly adhere to their restrictions.
      Include rough calorie counts for each day.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME_ANALYSIS, // Using 3 Pro for better planning logic
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: mealPlanSchema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as MealPlan;

  } catch (error) {
    console.error("Meal plan generation failed", error);
    throw error;
  }
};

export const createChatSession = (userProfile: UserProfile) => {
  const systemInstruction = `
    You are NutriLens, an expert AI nutritionist and dietician.
    You are helpful, empathetic, and knowledgeable about food, biology, and medical nutrition therapy.
    
    Current User Context:
    - Name: ${userProfile.name}
    - Goals: ${userProfile.goals}
    - Conditions: ${userProfile.conditions}
    
    Always provide advice tailored to their specific health conditions. 
    Keep answers concise but informative. If you don't know something medical with certainty, advise them to see a doctor.
  `;

  return ai.chats.create({
    model: MODEL_NAME_CHAT,
    config: {
      systemInstruction,
    }
  });
};
