
import React, { useState, useCallback, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { ScenarioConfig, SimulationState, SimulationResult, SimulationEvent } from './types';
import Header from './components/Header';
import ScenarioBuilder from './components/ScenarioBuilder';
import SimulationView from './components/SimulationView';
import ResultsDashboard from './components/ResultsDashboard';
import { runSimulation } from './services/simulationService';
import { generateInsights } from './services/geminiService';

const App: React.FC = () => {
  const [simulationState, setSimulationState] = useState<SimulationState>('IDLE');
  const [scenarioConfig, setScenarioConfig] = useState<ScenarioConfig | null>(null);
  const [simulationEvents, setSimulationEvents] = useState<SimulationEvent[]>([]);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [actionableInsights, setActionableInsights] = useState<string>('');
  const [isGeneratingInsights, setIsGeneratingInsights] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSimulationUpdate = useCallback((event: SimulationEvent) => {
    setSimulationEvents(prevEvents => [...prevEvents, event]);
  }, []);

  const handleSimulationComplete = useCallback(async (result: SimulationResult, config: ScenarioConfig) => {
    setSimulationResult(result);
    setSimulationState('FINISHED');
    setIsGeneratingInsights(true);
    setError(null);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const insights = await generateInsights(ai, result, config);
        setActionableInsights(insights);
    } catch (e) {
        console.error("Error generating insights:", e);
        setError("Failed to generate AI-powered insights. Please check your API key and network connection.");
        setActionableInsights("Could not generate insights due to an error.");
    } finally {
        setIsGeneratingInsights(false);
    }
  }, []);

  const handleStartSimulation = useCallback((config: ScenarioConfig) => {
    setScenarioConfig(config);
    setSimulationEvents([]);
    setSimulationResult(null);
    setActionableInsights('');
    setError(null);
    setSimulationState('RUNNING');
    runSimulation(config, handleSimulationUpdate, (result) => handleSimulationComplete(result, config));
  }, [handleSimulationUpdate, handleSimulationComplete]);
  
  const handleReset = () => {
    setSimulationState('IDLE');
    setScenarioConfig(null);
    setSimulationEvents([]);
    setSimulationResult(null);
    setActionableInsights('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ScenarioBuilder 
              onStartSimulation={handleStartSimulation} 
              isSimulating={simulationState === 'RUNNING'}
            />
          </div>
          <div className="lg:col-span-2">
            {simulationState === 'IDLE' && (
              <div className="h-full bg-secondary rounded-lg border border-accent flex flex-col items-center justify-center p-8 text-center animate-fadeIn">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-highlight mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V4m0 16v-2M8 8l1.414-1.414M14.586 14.586L16 16m-1.414-8.014L16 8m-8.014 6.586L8 16" /></svg>
                <h2 className="text-2xl font-bold text-light">Simulation Environment</h2>
                <p className="text-highlight mt-2">Configure your scenario on the left and click "Start Simulation" to begin.</p>
              </div>
            )}
            {simulationState === 'RUNNING' && scenarioConfig && (
              <SimulationView 
                events={simulationEvents} 
                config={scenarioConfig}
              />
            )}
            {simulationState === 'FINISHED' && simulationResult && (
              <ResultsDashboard 
                result={simulationResult} 
                insights={actionableInsights} 
                isGeneratingInsights={isGeneratingInsights}
                error={error}
                onReset={handleReset}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
