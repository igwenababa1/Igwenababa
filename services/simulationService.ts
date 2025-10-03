
import { ScenarioConfig, SimulationEvent, SimulationResult, ImpactScores } from '../types';
import { NETWORK_NODES } from '../constants';

const BASE_TICK_INTERVAL = 300;
const SIMULATION_DURATION = 15000; // 15 seconds

export const runSimulation = (
  config: ScenarioConfig,
  onUpdate: (event: SimulationEvent) => void,
  onComplete: (result: SimulationResult) => void
) => {
  const startTime = Date.now();
  const events: SimulationEvent[] = [];
  let detectedAttacks = 0;
  let missedAttacks = 0;
  
  const impact: ImpactScores = {
      integrity: 100,
      confidentiality: 100,
      availability: 100,
  };

  const nodes = NETWORK_NODES[config.networkType];
  const compromisedNodes = new Set<string>();

  const logEvent = (event: Omit<SimulationEvent, 'timestamp'>) => {
    const fullEvent = { ...event, timestamp: Date.now() };
    events.push(fullEvent);
    onUpdate(fullEvent);
  };

  logEvent({ type: 'INFO', description: `Simulation started for ${config.networkType}.` });
  logEvent({ type: 'INFO', description: `Threat profile: ${config.attackVectors.join(', ')}.` });
  logEvent({ type: 'INFO', description: `Defenses deployed: ${config.defenseMechanisms.join(', ')}.` });

  const intervalId = setInterval(() => {
    if (Date.now() - startTime > SIMULATION_DURATION) {
      clearInterval(intervalId);
      
      logEvent({ type: 'INFO', description: 'Simulation finished.' });
      if (missedAttacks === 0 && detectedAttacks > 0) {
        logEvent({ type: 'SUCCESS', description: 'All threats successfully neutralized or detected.' });
      } else if (missedAttacks > 0) {
        logEvent({ type: 'FAILURE', description: 'System compromised. Some threats went undetected.' });
      } else {
        logEvent({ type: 'INFO', description: 'No significant threats materialized during the simulation window.' });
      }

      const result: SimulationResult = {
        impact,
        totalEvents: events.length,
        detectedAttacks,
        missedAttacks,
        finalLog: events,
      };
      onComplete(result);
      return;
    }

    const shouldAttack = Math.random() < 0.4; // 40% chance of attack each tick
    if (shouldAttack) {
        const attackVector = config.attackVectors[Math.floor(Math.random() * config.attackVectors.length)];
        const targetNode = nodes[Math.floor(Math.random() * nodes.length)];

        logEvent({ type: 'ATTACK', description: `${attackVector} initiated against ${targetNode}.`, target: targetNode });
        
        // Simple effectiveness calculation
        const defenseStrength = config.defenseMechanisms.length * 0.25;
        const attackStrength = config.attackVectors.length * 0.2;
        const detectionChance = Math.min(0.2 + defenseStrength - attackStrength, 0.9);

        if (Math.random() < detectionChance) {
            const defense = config.defenseMechanisms[Math.floor(Math.random() * config.defenseMechanisms.length)];
            logEvent({ type: 'DETECTION', description: `Attack on ${targetNode} detected by ${defense}.`, target: targetNode, outcome: 'DETECTED' });
            detectedAttacks++;
            impact.integrity -= Math.floor(Math.random() * 2);

        } else {
            logEvent({ type: 'COMPROMISE', description: `${targetNode} has been compromised.`, target: targetNode, outcome: 'SUCCESS' });
            missedAttacks++;
            compromisedNodes.add(targetNode);
            
            impact.integrity -= Math.floor(Math.random() * 5 + 2);
            impact.availability -= Math.floor(Math.random() * 8);

            if (Math.random() < 0.5) { // 50% chance of data exfil on compromise
                logEvent({ type: 'DATA_EXFIL', description: `Data exfiltration detected from ${targetNode}.`, target: targetNode, outcome: 'SUCCESS' });
                impact.confidentiality -= Math.floor(Math.random() * 10 + 5);
            }
        }
        
        impact.integrity = Math.max(0, impact.integrity);
        impact.confidentiality = Math.max(0, impact.confidentiality);
        impact.availability = Math.max(0, impact.availability);
    }

  }, BASE_TICK_INTERVAL);
};
