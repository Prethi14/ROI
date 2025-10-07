// src/components/ScenarioManagementCard.jsx
import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';

const ScenarioManagementCard = ({ scenarios, loadScenario, deleteScenario }) => {
  const handleLoadScenario = (scenario) => {
    console.log('Attempting to load scenario:', scenario);
    try {
      loadScenario(scenario);
      // Switch to calculator tab after loading
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('switchToCalculator'));
      }, 100);
    } catch (error) {
      console.error('Error loading scenario:', error);
      alert('Failed to load scenario. Please try again.');
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold mb-4" style={{ color: '#2a716c' }}>
        Saved Scenarios
      </h2>
      
      {scenarios.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No scenarios saved yet. Save your first scenario from the calculator tab!
        </div>
      ) : (
        <div className="space-y-4">
          {scenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {scenario.name || 'Unnamed Scenario'}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Created: {new Date(scenario.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleLoadScenario(scenario)}
                    variant="primary"
                    size="sm"
                  >
                    Load
                  </Button>
                  <Button
                    onClick={() => deleteScenario(scenario.id)}
                    variant="danger"
                    size="sm"
                  >
                    Delete
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                <div>
                  <span className="text-gray-600">Invoices:</span>{' '}
                  {(scenario.monthlyInvoices || 0).toLocaleString()}
                </div>
                <div>
                  <span className="text-gray-600">Savings:</span>{' '}
                  ${(scenario.monthlySavings || 0).toLocaleString()}/mo
                </div>
                <div>
                  <span className="text-gray-600">ROI:</span>{' '}
                  {(scenario.roi || 0).toFixed(0)}%
                </div>
                <div>
                  <span className="text-gray-600">Payback:</span>{' '}
                  {(scenario.paybackPeriod || 0).toFixed(1)}mo
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default ScenarioManagementCard;