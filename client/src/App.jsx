import './App.css'
// src/App.jsx - Add this useEffect for tab switching
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import InputFormCard from './components/InputFormCard';
import ResultsCard from './components/ResultsCard';
import ScenarioManagementCard from './components/ScenarioManagementCard';
import ReportGenerationCard from './components/ReportGenerationCard';
import { useROICalculator } from './hooks/useROICalculator';

function App() {
  const {
    inputs,
    results,
    scenarios,
    updateInput,
    calculateROI,
    saveScenario,
    loadScenario,
    deleteScenario
  } = useROICalculator();

  const [activeTab, setActiveTab] = useState('calculator');

  // Listen for tab switch events from scenario loading
  useEffect(() => {
    const handleSwitchToCalculator = () => {
      setActiveTab('calculator');
    };

    window.addEventListener('switchToCalculator', handleSwitchToCalculator);
    
    return () => {
      window.removeEventListener('switchToCalculator', handleSwitchToCalculator);
    };
  }, []);

  return (
    <div className="min-h-screen py-8" style={{ backgroundColor: '#FCF9EA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        
        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['calculator', 'scenarios', 'reports'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'border-[#BADFDB] text-[#2a716c]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab === 'calculator' && 'ROI Calculator'}
                  {tab === 'scenarios' && 'Saved Scenarios'}
                  {tab === 'reports' && 'Reports'}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Calculator Tab */}
        {activeTab === 'calculator' && (
          <div className="space-y-6">
            <InputFormCard
              inputs={inputs}
              updateInput={updateInput}
              calculateROI={calculateROI}
              saveScenario={saveScenario}
            />
            <ResultsCard results={results} inputs={inputs} />
          </div>
        )}

        {/* Scenarios Tab */}
        {activeTab === 'scenarios' && (
          <ScenarioManagementCard
            scenarios={scenarios}
            loadScenario={loadScenario}
            deleteScenario={deleteScenario}
          />
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <ReportGenerationCard inputs={inputs} results={results} />
        )}
      </div>
    </div>
  );
}

export default App;