import React, { useState } from 'react';
import { UserProfile, MealPlan } from '../types';
import { generateMealPlan } from '../services/geminiService';
import { Calendar, RefreshCw, ChevronRight, ChefHat } from 'lucide-react';

interface MealPlannerViewProps {
  userProfile: UserProfile;
}

const MealPlannerView: React.FC<MealPlannerViewProps> = ({ userProfile }) => {
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const plan = await generateMealPlan(userProfile);
      setMealPlan(plan);
    } catch (err) {
      setError("Could not generate meal plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        <p className="text-emerald-800 font-medium">Designing your perfect week...</p>
        <p className="text-gray-500 text-sm">Considering your {userProfile.goals.replace('_', ' ')} goal and {userProfile.dietaryRestrictions || 'preferences'}.</p>
      </div>
    );
  }

  if (!mealPlan) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-sm w-full space-y-6">
          <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <Calendar size={32} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Weekly Meal Planner</h2>
            <p className="text-gray-500 mt-2">Generate a 7-day plan tailored to your body type, goals, and restrictions using Gemini 3 Pro.</p>
          </div>
          
          <div className="text-left bg-gray-50 p-4 rounded-lg text-sm space-y-2">
            <p><span className="font-semibold">Goal:</span> {userProfile.goals.replace('_', ' ')}</p>
            <p><span className="font-semibold">Conditions:</span> {userProfile.conditions}</p>
          </div>

          <button
            onClick={handleGenerate}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <ChefHat size={20} />
            <span>Generate Plan</span>
          </button>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-6 bg-gray-50">
      <div className="max-w-md mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Your Meal Plan</h2>
          <button onClick={handleGenerate} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full" title="Regenerate">
            <RefreshCw size={20} />
          </button>
        </div>

        <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-lg">
          <h3 className="font-semibold text-emerald-100 uppercase tracking-wider text-xs mb-2">Weekly Overview</h3>
          <p className="text-lg leading-relaxed">{mealPlan.overview}</p>
        </div>

        <div className="space-y-4">
          {mealPlan.days.map((day, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                <h3 className="font-bold text-gray-900 text-lg">{day.day}</h3>
                <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-md">{day.totalCalories} kcal</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-20 text-xs font-semibold text-gray-400 uppercase pt-1">Breakfast</div>
                  <div className="flex-1 text-sm text-gray-800">{day.breakfast}</div>
                </div>
                <div className="flex gap-3">
                  <div className="w-20 text-xs font-semibold text-gray-400 uppercase pt-1">Lunch</div>
                  <div className="flex-1 text-sm text-gray-800">{day.lunch}</div>
                </div>
                <div className="flex gap-3">
                  <div className="w-20 text-xs font-semibold text-gray-400 uppercase pt-1">Dinner</div>
                  <div className="flex-1 text-sm text-gray-800">{day.dinner}</div>
                </div>
                <div className="flex gap-3">
                  <div className="w-20 text-xs font-semibold text-gray-400 uppercase pt-1">Snack</div>
                  <div className="flex-1 text-sm text-gray-800">{day.snack}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MealPlannerView;