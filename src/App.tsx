import React, { useState } from 'react';
import Header from './components/Header';
import AIDetector from './components/AIDetector';
import LearnSection from './components/LearnSection';
import CasesSection from './components/CasesSection';
import Dashboard from './components/Dashboard';
import AdvancedAnalytics from './components/AdvancedAnalytics';
import AIModelTraining from './components/AIModelTraining';
import ResearchHub from './components/ResearchHub';
import TeleMedicine from './components/TeleMedicine';
import ClinicalTrials from './components/ClinicalTrials';

function App() {
  const [activeSection, setActiveSection] = useState('detector');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'detector':
        return <AIDetector />;
      case 'learn':
        return <LearnSection />;
      case 'cases':
        return <CasesSection />;
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <AdvancedAnalytics />;
      case 'training':
        return <AIModelTraining />;
      case 'research':
        return <ResearchHub />;
      case 'telemedicine':
        return <TeleMedicine />;
      case 'trials':
        return <ClinicalTrials />;
      default:
        return <AIDetector />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveSection()}
      </main>
    </div>
  );
}

export default App;