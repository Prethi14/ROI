import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';

const ReportGenerationCard = ({ inputs, results }) => {
  const [email, setEmail] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState('');

  const handleGenerateReport = async () => {
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email address');
      return;
    }

    setIsGenerating(true);
    setMessage('');

    // Simulate API call
    setTimeout(() => {
      setIsGenerating(false);
      setMessage('Report generated successfully! Download link sent to your email.');
      setEmail('');
    }, 2000);
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Generate ROI Report
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@company.com"
          />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-800 mb-2">Report Includes:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Detailed ROI analysis and breakdown</li>
            <li>• Manual vs Automated cost comparison charts</li>
            <li>• Payback period calculation</li>
            <li>• Implementation roadmap</li>
            <li>• Executive summary for stakeholders</li>
          </ul>
        </div>

        <Button
          onClick={handleGenerateReport}
          disabled={isGenerating}
          variant="success"
          className="w-full"
        >
          {isGenerating ? 'Generating Report...' : 'Generate & Email Report'}
        </Button>

        {message && (
          <div
            className={`p-3 rounded-lg text-sm ${
              message.includes('successfully')
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </Card>
  );
};

export default ReportGenerationCard;