// server.js (CORS fix)
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

// CORS configuration
app.use(cors({
  origin: [
    'http://localhost:5173', // Vite default
    'http://localhost:3000', // Create React App
    'http://127.0.0.1:5173' // Alternative localhost
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Internal constants
const CONSTANTS = {
  AUTOMATED_COST_PER_INVOICE: 0.20,
  ERROR_RATE_AUTO: 0.1,
  ROI_BOOST_FACTOR: 1.1
};

// Calculate ROI
function calculateROI(inputs) {
  const {
    monthlyInvoices,
    apStaff,
    hoursPerInvoice,
    hourlyWage,
    errorRate,
    errorCost,
    timeHorizon,
    implementationCost = 0
  } = inputs;

  // Manual costs
  const manualLaborCost = monthlyInvoices * hoursPerInvoice * hourlyWage;
  const manualErrorCost = monthlyInvoices * (errorRate / 100) * errorCost;
  const totalManualCost = manualLaborCost + manualErrorCost;

  // Automated costs
  const automatedLaborCost = monthlyInvoices * CONSTANTS.AUTOMATED_COST_PER_INVOICE;
  const automatedErrorCost = monthlyInvoices * (CONSTANTS.ERROR_RATE_AUTO / 100) * errorCost;
  const totalAutomatedCost = automatedLaborCost + automatedErrorCost;

  // Savings
  const monthlySavings = (totalManualCost - totalAutomatedCost) * CONSTANTS.ROI_BOOST_FACTOR;
  const cumulativeSavings = monthlySavings * timeHorizon - implementationCost;
  const paybackPeriod = implementationCost / monthlySavings;
  const roi = ((cumulativeSavings - implementationCost) / implementationCost) * 100;

  return {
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
  };
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Backend is running with CORS enabled'
  });
});

// Calculate ROI
app.post('/api/simulate', async (req, res) => {
  try {
    console.log('Simulation request received:', req.body);
    
    const inputs = req.body;
    
    // Basic validation
    if (!inputs.monthlyInvoices || !inputs.hourlyWage) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const results = calculateROI(inputs);
    console.log('Calculation results:', results);
    
    res.json(results);
    
  } catch (error) {
    console.error('Simulation error:', error);
    res.status(500).json({ error: 'Calculation failed' });
  }
});

// Save scenario
app.post('/api/scenarios', async (req, res) => {
  try {
    const { inputs, results } = req.body;
    console.log('Saving scenario:', inputs.scenarioName);
    
    const scenario = await prisma.scenario.create({
      data: {
        name: inputs.scenarioName || 'Unnamed Scenario',
        monthlyInvoices: inputs.monthlyInvoices,
        apStaff: inputs.apStaff,
        hoursPerInvoice: inputs.hoursPerInvoice,
        hourlyWage: inputs.hourlyWage,
        errorRate: inputs.errorRate,
        errorCost: inputs.errorCost,
        timeHorizon: inputs.timeHorizon,
        implementationCost: inputs.implementationCost || 0,
        monthlySavings: results.savings.monthly,
        cumulativeSavings: results.savings.cumulative,
        paybackPeriod: results.savings.paybackPeriod,
        roi: results.savings.roi
      }
    });

    console.log('Scenario saved:', scenario.id);
    res.json(scenario);
    
  } catch (error) {
    console.error('Save scenario error:', error);
    res.status(500).json({ error: 'Failed to save scenario' });
  }
});

// Get all scenarios
app.get('/api/scenarios', async (req, res) => {
  try {
    const scenarios = await prisma.scenario.findMany({
      orderBy: { createdAt: 'desc' }
    });
    console.log('Fetched scenarios:', scenarios.length);
    res.json(scenarios);
  } catch (error) {
    console.error('Get scenarios error:', error);
    res.status(500).json({ error: 'Failed to fetch scenarios' });
  }
});

// Delete scenario
app.delete('/api/scenarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Deleting scenario:', id);
    
    await prisma.scenario.delete({
      where: { id }
    });

    res.json({ message: 'Scenario deleted' });
    
  } catch (error) {
    console.error('Delete scenario error:', error);
    res.status(500).json({ error: 'Failed to delete scenario' });
  }
});

// Generate report
app.post('/api/report', async (req, res) => {
  try {
    const { email, inputs, results } = req.body;
    console.log('Report request for:', email);
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid email required' });
    }

    // Simple email simulation
    console.log(`Report would be sent to: ${email}`);
    console.log('Scenario:', inputs.scenarioName);
    console.log('Monthly savings:', results.savings.monthly);
    
    res.json({ 
      message: 'Report generated successfully',
      downloadUrl: `/reports/${Date.now()}.pdf`,
      emailSent: true
    });
    
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ROI Calculator API running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔗 CORS enabled for frontend connections`);
});