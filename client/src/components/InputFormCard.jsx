// src/components/InputFormCard.jsx
import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';

const InputFormCard = ({ inputs, updateInput, calculateROI, saveScenario }) => {
  const handleInputChange = (field, value) => {
    updateInput(field, value);
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold mb-4" style={{ color: '#2a716c' }}>
        Simulation Inputs
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Scenario Name */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Scenario Name
          </label>
          <Input
            type="text"
            value={inputs.scenarioName}
            onChange={(e) => handleInputChange('scenarioName', e.target.value)}
            placeholder="Q4 Pilot"
          />
        </div>

        {/* Monthly Invoices */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Monthly Invoice Volume
          </label>
          <Input
            type="number"
            value={inputs.monthlyInvoices}
            onChange={(e) => handleInputChange('monthlyInvoices', parseInt(e.target.value))}
            min="1"
          />
        </div>

        {/* AP Staff */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Number of AP Staff
          </label>
          <Input
            type="number"
            value={inputs.apStaff}
            onChange={(e) => handleInputChange('apStaff', parseInt(e.target.value))}
            min="1"
          />
        </div>

        {/* Hours per Invoice */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Average Hours per Invoice
          </label>
          <Input
            type="number"
            step="0.01"
            value={inputs.hoursPerInvoice}
            onChange={(e) => handleInputChange('hoursPerInvoice', parseFloat(e.target.value))}
            min="0.01"
          />
        </div>

        {/* Hourly Wage */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Hourly Wage ($)
          </label>
          <Input
            type="number"
            value={inputs.hourlyWage}
            onChange={(e) => handleInputChange('hourlyWage', parseInt(e.target.value))}
            min="1"
          />
        </div>

        {/* Error Rate */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Manual Error Rate (%)
          </label>
          <Input
            type="number"
            step="0.1"
            value={inputs.errorRate}
            onChange={(e) => handleInputChange('errorRate', parseFloat(e.target.value))}
            min="0"
            max="100"
          />
        </div>

        {/* Error Cost */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Error Cost ($)
          </label>
          <Input
            type="number"
            value={inputs.errorCost}
            onChange={(e) => handleInputChange('errorCost', parseInt(e.target.value))}
            min="1"
          />
        </div>

        {/* Time Horizon */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            Time Horizon (Months)
          </label>
          <Input
            type="number"
            value={inputs.timeHorizon}
            onChange={(e) => handleInputChange('timeHorizon', parseInt(e.target.value))}
            min="1"
          />
        </div>

        {/* Implementation Cost */}
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: '#666' }}>
            One-Time Implementation Cost ($)
          </label>
          <Input
            type="number"
            value={inputs.implementationCost}
            onChange={(e) => handleInputChange('implementationCost', parseInt(e.target.value))}
            min="0"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <Button onClick={calculateROI} variant="primary">
          Calculate ROI
        </Button>
        <Button onClick={saveScenario} variant="secondary">
          Save Scenario
        </Button>
      </div>
    </Card>
  );
};

export default InputFormCard;