
import React, { useState } from 'react';
import { ScenarioConfig, NetworkType, AttackVector, DefenseMechanism } from '../types';

interface ScenarioBuilderProps {
  onStartSimulation: (config: ScenarioConfig) => void;
  isSimulating: boolean;
}

const ScenarioBuilder: React.FC<ScenarioBuilderProps> = ({ onStartSimulation, isSimulating }) => {
  const [networkType, setNetworkType] = useState<NetworkType>(NetworkType.ENTERPRISE);
  const [attackVectors, setAttackVectors] = useState<Set<AttackVector>>(new Set([AttackVector.POLYMORPHIC_MALWARE]));
  const [defenseMechanisms, setDefenseMechanisms] = useState<Set<DefenseMechanism>>(new Set([DefenseMechanism.AI_ANOMALY_DETECTION]));

  const toggleSelection = <T,>(set: Set<T>, item: T, setter: React.Dispatch<React.SetStateAction<Set<T>>>) => {
    const newSet = new Set(set);
    if (newSet.has(item)) {
      newSet.delete(item);
    } else {
      newSet.add(item);
    }
    setter(newSet);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartSimulation({
      networkType,
      attackVectors: Array.from(attackVectors),
      defenseMechanisms: Array.from(defenseMechanisms),
    });
  };

  const OptionCard = <T extends string,>({ item, selected, onSelect }: { item: T; selected: boolean; onSelect: () => void; }) => (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full p-3 text-left rounded-md border text-sm transition-all duration-200 ${
        selected
          ? 'bg-highlight/20 border-highlight text-light'
          : 'bg-secondary border-accent hover:border-highlight/50 text-highlight'
      }`}
    >
      <div className="flex items-center space-x-3">
        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selected ? 'border-highlight bg-highlight' : 'border-accent'}`}>
          {selected && <svg xmlns="http://www.w3.org/2000/svg" className="h-2.5 w-2.5 text-secondary" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
        </div>
        <span>{item}</span>
      </div>
    </button>
  );

  return (
    <div className="bg-secondary rounded-lg border border-accent p-6 animate-fadeIn">
      <h2 className="text-xl font-bold mb-1 text-light">Scenario Configuration</h2>
      <p className="text-xs text-highlight mb-6 border-b border-accent pb-4 font-mono">
        Setup the parameters for the simulation.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2 text-highlight">1. Select Digital Infrastructure</label>
          <select
            value={networkType}
            onChange={(e) => setNetworkType(e.target.value as NetworkType)}
            disabled={isSimulating}
            className="w-full bg-primary border border-accent rounded-md p-2 focus:ring-2 focus:ring-highlight focus:outline-none transition"
          >
            {Object.values(NetworkType).map(nt => <option key={nt} value={nt}>{nt}</option>)}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-semibold mb-2 text-highlight">2. Choose Attack Vectors</label>
          <div className="space-y-2">
            {Object.values(AttackVector).map(av => (
              <OptionCard key={av} item={av} selected={attackVectors.has(av)} onSelect={() => toggleSelection(attackVectors, av, setAttackVectors)} />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-highlight">3. Deploy Defense Mechanisms</label>
          <div className="space-y-2">
            {Object.values(DefenseMechanism).map(dm => (
              <OptionCard key={dm} item={dm} selected={defenseMechanisms.has(dm)} onSelect={() => toggleSelection(defenseMechanisms, dm, setDefenseMechanisms)} />
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-accent">
          <button
            type="submit"
            disabled={isSimulating || attackVectors.size === 0 || defenseMechanisms.size === 0}
            className="w-full bg-highlight text-primary font-bold py-3 px-4 rounded-md hover:bg-light transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSimulating && <svg className="animate-spin h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
            <span>{isSimulating ? 'Simulation in Progress...' : 'Start Simulation'}</span>
          </button>
        </div>
      </form>
       <div className="mt-6 p-3 bg-yellow-900/50 border border-yellow-600 rounded-lg text-center">
            <p className="text-sm font-bold text-yellow-300">Ethical Use Mandate</p>
            <p className="text-xs text-yellow-400 mt-1">This tool is for defensive research only. All data is synthetic. Unauthorized or malicious use is strictly prohibited.</p>
        </div>
    </div>
  );
};

export default ScenarioBuilder;
