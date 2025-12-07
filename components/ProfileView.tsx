import React from 'react';
import { UserProfile } from '../types';
import { Save } from 'lucide-react';

interface ProfileViewProps {
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ profile, setProfile }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      [name]: name === 'age' || name === 'weight' || name === 'height' ? Number(value) : value
    });
  };

  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-6 bg-gray-50">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Your Profile</h2>
           <p className="text-sm text-gray-500">Update your details for personalized AI advice.</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input name="name" value={profile.name} onChange={handleChange} className="w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <input type="number" name="age" value={profile.age} onChange={handleChange} className="w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select name="gender" value={profile.gender} onChange={handleChange} className="w-full p-2 border rounded-lg bg-white focus:ring-emerald-500 focus:border-emerald-500">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                <input type="number" name="weight" value={profile.weight} onChange={handleChange} className="w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                <input type="number" name="height" value={profile.height} onChange={handleChange} className="w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Primary Goal</label>
             <select name="goals" value={profile.goals} onChange={handleChange} className="w-full p-2 border rounded-lg bg-white focus:ring-emerald-500 focus:border-emerald-500">
                <option value="weight_loss">Weight Loss</option>
                <option value="muscle_gain">Muscle Gain</option>
                <option value="maintenance">Maintenance</option>
                <option value="diabetes_management">Diabetes Management</option>
                <option value="heart_health">Heart Health (Low Cholesterol)</option>
             </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Medical Conditions</label>
            <input name="conditions" value={profile.conditions} onChange={handleChange} placeholder="e.g. Type 2 Diabetes, PCOS, Hypertension" className="w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
          </div>

           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dietary Restrictions</label>
            <input name="dietaryRestrictions" value={profile.dietaryRestrictions} onChange={handleChange} placeholder="e.g. Vegan, Nut Allergy, Gluten Free" className="w-full p-2 border rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
          </div>
        </div>

        <button className="w-full bg-emerald-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2">
           <Save size={18} />
           <span>Auto-Saved</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileView;