
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SimulationResult } from '../types';

interface ResultsDashboardProps {
  result: SimulationResult;
  insights: string;
  isGeneratingInsights: boolean;
  error: string | null;
  onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, insights, isGeneratingInsights, error, onReset }) => {
  
  const impactData = [
    { name: 'Impact', ...result.impact }
  ];

  const formattedInsights = insights.split('\n').map((line, index) => {
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-lg font-bold text-light mt-4 mb-2">{line.replace('### ', '')}</h3>;
    }
    if (line.startsWith('**')) {
        return <p key={index} className="font-semibold text-highlight mt-2">{line.replace(/\*\*/g, '')}</p>
    }
    if (line.startsWith('* ')) {
      return <li key={index} className="ml-5 list-disc">{line.replace('* ', '')}</li>;
    }
    return <p key={index}>{line}</p>;
  });

  return (
    <div className="bg-secondary rounded-lg border border-accent p-6 animate-fadeIn space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-light">Simulation Analysis Report</h2>
          <p className="text-sm text-highlight font-mono">Simulation Completed</p>
        </div>
        <button 
          onClick={onReset}
          className="bg-accent hover:bg-highlight/80 text-light font-bold py-2 px-4 rounded transition-colors"
        >
          New Simulation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-primary p-4 rounded-lg">
          <p className="text-sm text-highlight">Total Events</p>
          <p className="text-2xl font-bold text-light">{result.totalEvents}</p>
        </div>
        <div className="bg-primary p-4 rounded-lg">
          <p className="text-sm text-highlight">Detected Attacks</p>
          <p className="text-2xl font-bold text-success">{result.detectedAttacks}</p>
        </div>
        <div className="bg-primary p-4 rounded-lg">
          <p className="text-sm text-highlight">Missed Attacks</p>
          <p className="text-2xl font-bold text-danger">{result.missedAttacks}</p>
        </div>
      </div>

      <div>
        <h3 className="text-md font-semibold text-highlight mb-3">System Impact Analysis</h3>
        <div className="h-64 w-full bg-primary p-4 rounded-lg">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={impactData} layout="vertical" margin={{ top: 5, right: 20, left: 50, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#415A77" />
              <XAxis type="number" domain={[0, 100]} stroke="#E0E1DD" />
              <YAxis type="category" dataKey="name" stroke="#E0E1DD" tick={false} />
              <Tooltip
                cursor={{ fill: 'rgba(119, 141, 169, 0.2)' }}
                contentStyle={{ backgroundColor: '#1B263B', border: '1px solid #415A77' }}
              />
              <Legend />
              <Bar dataKey="confidentiality" stackId="a" fill="#38a169" name="Confidentiality (%)" />
              <Bar dataKey="integrity" stackId="a" fill="#dd6b20" name="Integrity (%)" />
              <Bar dataKey="availability" stackId="a" fill="#e53e3e" name="Availability (%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
         <p className="text-xs text-center text-highlight mt-2">Scores represent remaining system health (100% = No Impact).</p>
      </div>
      
      <div>
        <h3 className="text-md font-semibold text-highlight mb-3">AI-Powered Actionable Insights</h3>
        <div className="bg-primary p-6 rounded-lg min-h-[200px] text-sm text-light/90 prose prose-invert">
          {isGeneratingInsights ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <svg className="animate-spin h-8 w-8 text-highlight mx-auto mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <p className="font-semibold">Generating recommendations with Gemini...</p>
              </div>
            </div>
          ) : error ? (
              <div className="text-danger bg-danger/10 p-4 rounded-md">
                  <p className="font-bold">Error</p>
                  <p>{error}</p>
              </div>
          ) : (
            <div>{formattedInsights}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
