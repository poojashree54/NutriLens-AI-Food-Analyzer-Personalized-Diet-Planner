import React from 'react';
import { AnalysisResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { AlertTriangle, ThumbsUp, Activity, CheckCircle2 } from 'lucide-react';

interface DashboardViewProps {
  data: AnalysisResult | null;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b']; // Protein (Green), Carbs (Blue), Fats (Orange)

const DashboardView: React.FC<DashboardViewProps> = ({ data }) => {
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center text-gray-500">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Activity size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700">No Food Analyzed Yet</h3>
        <p className="max-w-xs mt-2">Go to the Scan tab to take a picture of your meal and see the magic happen.</p>
      </div>
    );
  }

  const chartData = [
    { name: 'Protein', value: data.totalMacros.protein },
    { name: 'Carbs', value: data.totalMacros.carbs },
    { name: 'Fats', value: data.totalMacros.fats },
  ];

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-100';
    if (score >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-6 bg-gray-50">
      <div className="max-w-md mx-auto space-y-6">
        
        {/* Header Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Meal Analysis</h2>
              <p className="text-gray-500 text-sm mt-1">{data.summary}</p>
            </div>
            <div className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg ${getHealthScoreColor(data.healthScore)}`}>
              {data.healthScore}
            </div>
          </div>
          
          <div className="flex justify-between items-center py-4 border-t border-gray-100">
            <div className="text-center">
              <span className="block text-2xl font-bold text-gray-900">{data.totalMacros.calories}</span>
              <span className="text-xs text-gray-500 uppercase tracking-wide">Calories</span>
            </div>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="text-center">
              <span className="block text-xl font-semibold text-emerald-600">{data.totalMacros.protein}g</span>
              <span className="text-xs text-gray-500">Protein</span>
            </div>
            <div className="text-center">
              <span className="block text-xl font-semibold text-blue-600">{data.totalMacros.carbs}g</span>
              <span className="text-xs text-gray-500">Carbs</span>
            </div>
            <div className="text-center">
              <span className="block text-xl font-semibold text-amber-500">{data.totalMacros.fats}g</span>
              <span className="text-xs text-gray-500">Fats</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Macro Distribution</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
        </div>

        {/* Warnings & Recommendations */}
        {(data.dietaryWarnings.length > 0 || data.recommendations.length > 0) && (
          <div className="space-y-4">
             {data.dietaryWarnings.length > 0 && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-red-700 font-semibold mb-2">
                    <AlertTriangle size={18} />
                    <h3>Warnings</h3>
                  </div>
                  <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
                    {data.dietaryWarnings.map((w, i) => <li key={i}>{w}</li>)}
                  </ul>
                </div>
             )}
             
             {data.recommendations.length > 0 && (
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                   <div className="flex items-center gap-2 text-emerald-700 font-semibold mb-2">
                    <ThumbsUp size={18} />
                    <h3>Recommendations</h3>
                  </div>
                  <ul className="list-disc list-inside text-sm text-emerald-600 space-y-1">
                    {data.recommendations.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
             )}
          </div>
        )}

        {/* Item List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
           <div className="p-4 bg-gray-50 border-b border-gray-100">
             <h3 className="font-semibold text-gray-900">Identified Items</h3>
           </div>
           <div className="divide-y divide-gray-100">
             {data.foodItems.map((item, idx) => (
               <div key={idx} className="p-4 flex justify-between items-center">
                 <div>
                   <p className="font-medium text-gray-900">{item.name}</p>
                   <p className="text-sm text-gray-500">{item.portion} • {item.calories} kcal</p>
                 </div>
                 <div className="flex items-center gap-1">
                   {item.confidence > 0.8 && <CheckCircle2 size={16} className="text-emerald-500" />}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;