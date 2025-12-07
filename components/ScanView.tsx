import React, { useRef, useState } from 'react';
import { Camera, Upload, Loader2, ArrowRight } from 'lucide-react';
import { UserProfile } from '../types';
import { analyzeFoodImage } from '../services/geminiService';

interface ScanViewProps {
  userProfile: UserProfile;
  onAnalysisComplete: (data: any) => void;
}

const ScanView: React.FC<ScanViewProps> = ({ userProfile, onAnalysisComplete }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        try {
          const result = await analyzeFoodImage(base64String, file.type, userProfile);
          onAnalysisComplete(result);
        } catch (err) {
          setError("Failed to analyze image. Please try again.");
          setIsAnalyzing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError("Error reading file.");
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 space-y-8 bg-gradient-to-b from-emerald-50 to-white">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-emerald-900 tracking-tight">NutriLens</h1>
        <p className="text-gray-600">Snap a photo of your meal to get instant nutrition insights tailored to you.</p>
      </div>

      <div className="w-full max-w-xs relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
        <div className="relative bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center space-y-6">
          
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-2">
             {isAnalyzing ? <Loader2 className="animate-spin" size={40}/> : <Camera size={40} />}
          </div>

          <div className="space-y-3 w-full">
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isAnalyzing}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              {isAnalyzing ? 'Analyzing with Gemini...' : (
                <>
                  <Camera size={20} />
                  <span>Take Photo</span>
                </>
              )}
            </button>
            
            <p className="text-center text-xs text-gray-400 uppercase tracking-widest font-semibold">or</p>

             <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isAnalyzing}
              className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
            >
               <Upload size={20} />
               <span>Upload Image</span>
            </button>
          </div>
        </div>
      </div>
      
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileSelect} 
        accept="image/*" 
        className="hidden"
        capture="environment" // Hints mobile to use camera
      />

      {error && (
        <div className="p-4 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {error}
        </div>
      )}

      {isAnalyzing && (
        <div className="text-center space-y-2 animate-pulse">
          <p className="text-emerald-800 font-medium">Identifying ingredients...</p>
          <p className="text-emerald-600 text-sm">Calculating macros & checking for allergens</p>
        </div>
      )}
    </div>
  );
};

export default ScanView;