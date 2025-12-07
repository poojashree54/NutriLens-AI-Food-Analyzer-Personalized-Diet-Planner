import React, { useState } from 'react';
import { AppView, UserProfile, AnalysisResult } from './types';
import Navigation from './components/Navigation';
import ScanView from './components/ScanView';
import DashboardView from './components/DashboardView';
import MealPlannerView from './components/MealPlannerView';
import ChatView from './components/ChatView';
import ProfileView from './components/ProfileView';

const DEFAULT_PROFILE: UserProfile = {
  name: "Alex",
  age: 30,
  gender: "Male",
  weight: 75,
  height: 175,
  goals: "weight_loss",
  conditions: "None",
  dietaryRestrictions: "None"
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.SCAN);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [lastAnalysis, setLastAnalysis] = useState<AnalysisResult | null>(null);

  const handleAnalysisComplete = (data: AnalysisResult) => {
    setLastAnalysis(data);
    setCurrentView(AppView.DASHBOARD);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.SCAN:
        return <ScanView userProfile={userProfile} onAnalysisComplete={handleAnalysisComplete} />;
      case AppView.DASHBOARD:
        return <DashboardView data={lastAnalysis} />;
      case AppView.PLANNER:
        return <MealPlannerView userProfile={userProfile} />;
      case AppView.CHAT:
        return <ChatView userProfile={userProfile} />;
      case AppView.PROFILE:
        return <ProfileView profile={userProfile} setProfile={setUserProfile} />;
      default:
        return <ScanView userProfile={userProfile} onAnalysisComplete={handleAnalysisComplete} />;
    }
  };

  return (
    <div className="h-screen w-full bg-gray-50 flex flex-col overflow-hidden relative">
      <main className="flex-1 overflow-hidden relative">
        {renderView()}
      </main>
      <Navigation currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;