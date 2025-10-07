// src/components/ResultsCard.jsx - Add error handling
import React from 'react';
import Card from './ui/Card';

const ResultsCard = ({ results, inputs }) => {
  // Add safety checks
  if (!results || !inputs) {
    return (
      <Card>
        <div className="text-center py-8 text-gray-500">
          <p>No results to display. Please run a calculation first.</p>
        </div>
      </Card>
    );
  }

  // Safe data access with fallbacks
  const safeResults = {
    manual: results.manual || { labor: 0, errors: 0, total: 0 },
    automated: results.automated || { labor: 0, errors: 0, total: 0 },
    savings: results.savings || { monthly: 0, cumulative: 0, paybackPeriod: 0, roi: 0 }
  };

  const safeInputs = inputs || { timeHorizon: 12 };

  // Rest of the component remains the same...
  const BarGraph = () => {
    const bars = [
      { 
        label: 'Labor Cost', 
        manual: safeResults.manual.labor, 
        automated: safeResults.automated.labor,
        manualLabel: `Manual: $${safeResults.manual.labor.toLocaleString()}`,
        automatedLabel: `Automated: $${safeResults.automated.labor.toLocaleString()}`
      },
      { 
        label: 'Error Cost', 
        manual: safeResults.manual.errors, 
        automated: safeResults.automated.errors,
        manualLabel: `Manual: $${safeResults.manual.errors.toLocaleString()}`,
        automatedLabel: `Automated: $${safeResults.automated.errors.toLocaleString()}`
      },
      { 
        label: 'Total Cost', 
        manual: safeResults.manual.total, 
        automated: safeResults.automated.total,
        manualLabel: `Manual: $${safeResults.manual.total.toLocaleString()}`,
        automatedLabel: `Automated: $${safeResults.automated.total.toLocaleString()}`
      }
    ];

    return (
      <div className="space-y-6">
        {bars.map((bar, index) => (
          <div key={index} className="space-y-3">
            <h4 className="font-semibold text-gray-700">{bar.label}</h4>
            
            {/* Manual Bar */}
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm text-gray-600 font-medium">
                Manual
              </div>
              <div className="flex-1">
                <div 
                  className="h-8 rounded-lg flex items-center justify-end pr-3 text-white text-sm font-medium transition-all duration-500"
                  style={{ 
                    width: `${Math.max((bar.manual / (bar.manual + bar.automated || 1)) * 100, 10)}%`,
                    backgroundColor: '#FFBDBD',
                    minWidth: '60px'
                  }}
                >
                  ${bar.manual.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Automated Bar */}
            <div className="flex items-center gap-4">
              <div className="w-24 text-sm text-gray-600 font-medium">
                Automated
              </div>
              <div className="flex-1">
                <div 
                  className="h-8 rounded-lg flex items-center justify-end pr-3 text-white text-sm font-medium transition-all duration-500"
                  style={{ 
                    width: `${Math.max((bar.automated / (bar.manual + bar.automated || 1)) * 100, 10)}%`,
                    backgroundColor: '#BADFDB',
                    minWidth: '60px'
                  }}
                >
                  ${bar.automated.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Cost Labels */}
            <div className="flex justify-between text-xs text-gray-500 px-2">
              <span>{bar.manualLabel}</span>
              <span>{bar.automatedLabel}</span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const MetricCard = ({ title, value, subtitle }) => (
    <div 
      className="border rounded-lg p-4 text-center"
      style={{ 
        backgroundColor: '#FCF9EA',
        borderColor: '#BADFDB'
      }}
    >
      <div 
        className="text-2xl font-bold mb-1"
        style={{ color: '#2a716c' }}
      >
        {value}
      </div>
      <div className="text-sm font-medium" style={{ color: '#666' }}>
        {title}
      </div>
      {subtitle && (
        <div className="text-xs mt-1" style={{ color: '#888' }}>
          {subtitle}
        </div>
      )}
    </div>
  );

  const savingsPercentage = safeResults.manual.total > 0 
    ? ((1 - safeResults.automated.total / safeResults.manual.total) * 100).toFixed(0)
    : 0;

  return (
    <Card>
      <h2 className="text-xl font-semibold mb-6" style={{ color: '#2a716c' }}>
        ROI Analysis Results
      </h2>
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MetricCard
          title="Monthly Savings"
          value={`$${safeResults.savings.monthly.toLocaleString()}`}
        />
        <MetricCard
          title="Cumulative Savings"
          value={`$${safeResults.savings.cumulative.toLocaleString()}`}
          subtitle={`over ${safeInputs.timeHorizon} months`}
        />
        <MetricCard
          title="Payback Period"
          value={`${safeResults.savings.paybackPeriod.toFixed(1)} months`}
        />
        <MetricCard
          title="ROI"
          value={`${safeResults.savings.roi.toFixed(0)}%`}
        />
      </div>

      {/* Bar Graph */}
      <div className="border-t pt-6" style={{ borderColor: '#BADFDB' }}>
        <h3 className="text-lg font-semibold mb-6 text-center" style={{ color: '#2a716c' }}>
          Cost Comparison: Manual vs Automated
        </h3>
        <BarGraph />
      </div>

      {/* Summary */}
      <div 
        className="mt-8 p-4 rounded-lg"
        style={{ 
          backgroundColor: '#BADFDB',
          color: '#2a716c'
        }}
      >
        <h4 className="font-semibold mb-2 text-center">Summary</h4>
        <p className="text-sm text-center">
          Automation reduces your costs by approximately{' '}
          <strong>{savingsPercentage}%</strong>
          , saving you{' '}
          <strong>${safeResults.savings.monthly.toLocaleString()}</strong> per month.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-3 text-center">
          <div>
            <div className="font-semibold">Manual Total</div>
            <div>${safeResults.manual.total.toLocaleString()}</div>
          </div>
          <div>
            <div className="font-semibold">Automated Total</div>
            <div>${safeResults.automated.total.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ResultsCard;