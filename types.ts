export interface MacroNutrients {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
}

export interface FoodItem {
  name: string;
  portion: string;
  calories: number;
  macros: MacroNutrients;
  confidence: number;
}

export interface AnalysisResult {
  foodItems: FoodItem[];
  totalMacros: MacroNutrients;
  healthScore: number;
  summary: string;
  dietaryWarnings: string[];
  recommendations: string[];
}

export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  weight: number;
  height: number;
  goals: string; // e.g., 'weight_loss', 'muscle_gain'
  conditions: string; // e.g., 'diabetes', 'none'
  dietaryRestrictions: string; // e.g., 'vegan', 'gluten_free'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface MealDay {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  snack: string;
  totalCalories: number;
}

export interface MealPlan {
  days: MealDay[];
  overview: string;
}

export enum AppView {
  SCAN = 'SCAN',
  DASHBOARD = 'DASHBOARD',
  PLANNER = 'PLANNER',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE'
}