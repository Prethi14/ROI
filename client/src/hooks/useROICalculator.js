// src/hooks/useROICalculator.js
import { useState, useEffect } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const useROICalculator = () => {
  const [inputs, setInputs] = useState({
    scenarioName: 'Q4 Pilot',
    monthlyInvoices: 2000,
    apStaff: 3,
    hoursPerInvoice: 0.17,
    hourlyWage: 30,
    errorRate: 0.5,
    errorCost: 100,
    timeHorizon: 36,
    implementationCost: 50000
  });

  const [results, setResults] = useState(null);
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);

  // Check backend connection on startup
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch(`${API_BASE}/health`);
        if (response.ok) {
          setBackendConnected(true);
          console.log('✅ Backend connected successfully');
        }
      } catch (error) {
        console.log('❌ Backend not connected, using frontend calculations');
        setBackendConnected(false);
      }
    };
    
    checkBackend();
  }, []);

  // Calculate ROI via backend or fallback
  const calculateROI = async () => {
    setLoading(true);
    try {
      if (backendConnected) {
        const response = await fetch(`${API_BASE}/simulate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(inputs)
        });
        
        if (response.ok) {
          const data = await response.json();
          setResults(data);
          return;
        }
      }
      
      // Fallback to frontend calculation
      calculateROIFallback();
      
    } catch (error) {
      console.error('API Error, using fallback:', error);
      calculateROIFallback();
    } finally {
      setLoading(false);
    }
  };

  // Fallback calculation
  const calculateROIFallback = () => {
    const { 
      monthlyInvoices, 
      hoursPerInvoice, 
      hourlyWage, 
      errorRate, 
      errorCost, 
      timeHorizon, 
      implementationCost 
    } = inputs;
    
    // Manual costs
    const manualLaborCost = monthlyInvoices * hoursPerInvoice * hourlyWage;
    const manualErrorCost = monthlyInvoices * (errorRate / 100) * errorCost;
    const totalManualCost = manualLaborCost + manualErrorCost;

    // Automated costs (using backend constants)
    const automatedLaborCost = monthlyInvoices * 0.20;
    const automatedErrorCost = monthlyInvoices * (0.1 / 100) * errorCost;
    const totalAutomatedCost = automatedLaborCost + automatedErrorCost;

    // Savings with boost factor
    const monthlySavings = (totalManualCost - totalAutomatedCost) * 1.1;
    const cumulativeSavings = monthlySavings * timeHorizon - implementationCost;
    const paybackPeriod = implementationCost / monthlySavings;
    const roi = ((cumulativeSavings - implementationCost) / implementationCost) * 100;

    setResults({
      manual: { 
        labor: Math.round(manualLaborCost), 
        errors: Math.round(manualErrorCost), 
        total: Math.round(totalManualCost) 
      },
      automated: { 
        labor: Math.round(automatedLaborCost), 
        errors: Math.round(automatedErrorCost), 
        total: Math.round(totalAutomatedCost) 
      },
      savings: { 
        monthly: Math.round(monthlySavings), 
        cumulative: Math.round(cumulativeSavings), 
        paybackPeriod: Math.round(paybackPeriod * 10) / 10, 
        roi: Math.round(roi * 10) / 10 
      }
    });
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateROI();
  }, [inputs, backendConnected]);

  const updateInput = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const saveScenario = async () => {
    if (!results) {
      alert('Please run a calculation first before saving.');
      return;
    }

    if (!backendConnected) {
      alert('Backend not connected. Scenario cannot be saved.');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/scenarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputs, results })
      });
      
      if (response.ok) {
        const savedScenario = await response.json();
        setScenarios(prev => [savedScenario, ...prev]);
        alert('Scenario saved successfully!');
      } else {
        throw new Error('Failed to save scenario');
      }
    } catch (error) {
      console.error('Failed to save scenario:', error);
      alert('Failed to save scenario. Please check backend connection.');
    }
  };

  const loadScenario = (scenario) => {
    console.log('Loading scenario:', scenario);
    
    try {
      // Handle both backend and frontend scenario formats
      const scenarioData = scenario.inputs || scenario;
      
      const updatedInputs = {
        scenarioName: scenarioData.name || scenarioData.scenarioName || 'Unnamed Scenario',
        monthlyInvoices: scenarioData.monthlyInvoices || 2000,
        apStaff: scenarioData.apStaff || 3,
        hoursPerInvoice: scenarioData.hoursPerInvoice || 0.17,
        hourlyWage: scenarioData.hourlyWage || 30,
        errorRate: scenarioData.errorRate || 0.5,
        errorCost: scenarioData.errorCost || 100,
        timeHorizon: scenarioData.timeHorizon || 36,
        implementationCost: scenarioData.implementationCost || 50000
      };

      setInputs(updatedInputs);

      // If the scenario has pre-calculated results, use them temporarily
      if (scenario.results) {
        setResults(scenario.results);
      } else if (scenario.monthlySavings) {
        // Create results from saved scenario data
        setResults({
          manual: { 
            labor: 0, 
            errors: 0, 
            total: 0 
          },
          automated: { 
            labor: 0, 
            errors: 0, 
            total: 0 
          },
          savings: { 
            monthly: scenario.monthlySavings || 0, 
            cumulative: scenario.cumulativeSavings || 0, 
            paybackPeriod: scenario.paybackPeriod || 0, 
            roi: scenario.roi || 0 
          }
        });
      }
      
      console.log('Scenario loaded successfully');
      
    } catch (error) {
      console.error('Error loading scenario:', error);
      alert('Error loading scenario. Please try again.');
    }
  };

  const deleteScenario = async (scenarioId) => {
    if (!window.confirm('Are you sure you want to delete this scenario?')) return;
    
    if (!backendConnected) {
      alert('Backend not connected. Scenario cannot be deleted.');
      return;
    }
    
    try {
      const response = await fetch(`${API_BASE}/scenarios/${scenarioId}`, { 
        method: 'DELETE' 
      });
      
      if (response.ok) {
        setScenarios(prev => prev.filter(s => s.id !== scenarioId));
        console.log('Scenario deleted successfully');
      } else {
        throw new Error('Failed to delete scenario');
      }
    } catch (error) {
      console.error('Failed to delete scenario:', error);
      alert('Failed to delete scenario. Please check backend connection.');
    }
  };

  // Load scenarios on mount and when backend connection changes
  useEffect(() => {
    const fetchScenarios = async () => {
      if (!backendConnected) {
        console.log('Backend not connected, skipping scenario fetch');
        return;
      }
      
      try {
        console.log('Fetching scenarios from backend...');
        const response = await fetch(`${API_BASE}/scenarios`);
        
        if (response.ok) {
          const data = await response.json();
          console.log('Scenarios fetched:', data.length);
          setScenarios(data);
        } else {
          throw new Error('Failed to fetch scenarios');
        }
      } catch (error) {
        console.error('Failed to load scenarios:', error);
        // Don't show alert here as it's an automatic background operation
      }
    };
    
    fetchScenarios();
  }, [backendConnected]);

  // Recalculate when inputs change (with debounce)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (inputs.monthlyInvoices > 0 && inputs.hourlyWage > 0) {
        calculateROI();
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [inputs]);

  return {
    inputs,
    results,
    scenarios,
    loading,
    backendConnected,
    updateInput,
    calculateROI,
    saveScenario,
    loadScenario,
    deleteScenario
  };
};