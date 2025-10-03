
import React, { useState, useEffect, useRef } from 'react';
import { SimulationEvent, ScenarioConfig } from '../types';
import { NETWORK_NODES } from '../constants';

interface SimulationViewProps {
  events: SimulationEvent[];
  config: ScenarioConfig;
}

const Node: React.FC<{ name: string, status: 'secure' | 'compromised' | 'targeted' }> = ({ name, status }) => {
  const getStatusClasses = () => {
    switch(status) {
      case 'compromised': return 'bg-danger/20 border-danger text-danger animate-pulse';
      case 'targeted': return 'bg-warning/20 border-warning text-warning';
      default: return 'bg-success/10 border-success/50 text-success';
    }
  };
  return (
    <div className={`p-3 rounded-lg border text-center transition-all duration-500 ${getStatusClasses()}`}>
      <div className="font-mono text-sm">{name}</div>
    </div>
  );
};

const EventLog: React.FC<{ events: SimulationEvent[] }> = ({ events }) => {
  const endOfLogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfLogRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [events]);

  const getEventStyle = (type: SimulationEvent['type']) => {
    switch (type) {
      case 'ATTACK': return 'text-warning';
      case 'DETECTION': return 'text-cyan-400';
      case 'COMPROMISE': return 'text-danger';
      case 'DATA_EXFIL': return 'text-red-400 font-bold';
      case 'SUCCESS': return 'text-success';
      case 'FAILURE': return 'text-gray-400';
      default: return 'text-highlight';
    }
  };
  
  return (
    <div className="h-64 bg-primary/50 rounded-lg p-4 overflow-y-auto font-mono text-xs">
      {events.map((event, index) => (
        <div key={index} className="flex items-start mb-2 animate-fadeIn">
          <span className="text-highlight/50 mr-2">{new Date(event.timestamp).toLocaleTimeString()}</span>
          <span className={`flex-shrink-0 mr-2 ${getEventStyle(event.type)}`}>[{event.type}]</span>
          <span className="flex-grow">{event.description}</span>
        </div>
      ))}
      <div ref={endOfLogRef} />
    </div>
  );
};


const SimulationView: React.FC<SimulationViewProps> = ({ events, config }) => {
  const [nodeStatus, setNodeStatus] = useState<Record<string, 'secure' | 'compromised' | 'targeted'>>({});
  const nodes = NETWORK_NODES[config.networkType];

  useEffect(() => {
    const initialStatus = nodes.reduce((acc, node) => ({...acc, [node]: 'secure'}), {});
    setNodeStatus(initialStatus);
  }, [config.networkType, nodes]);

  useEffect(() => {
    const latestEvent = events[events.length - 1];
    if (latestEvent && latestEvent.target) {
      setNodeStatus(prev => {
        const newStatus = {...prev};
        if (latestEvent.type === 'COMPROMISE' || latestEvent.type === 'DATA_EXFIL') {
          newStatus[latestEvent.target!] = 'compromised';
        } else if (latestEvent.type === 'ATTACK') {
           newStatus[latestEvent.target!] = 'targeted';
        }
        return newStatus;
      });
    }
  }, [events]);
  
  return (
    <div className="bg-secondary rounded-lg border border-accent p-6 space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-xl font-bold text-light">Live Simulation Feed</h2>
        <p className="text-sm text-highlight font-mono">Monitoring: {config.networkType}</p>
      </div>
      
      <div>
        <h3 className="text-md font-semibold text-highlight mb-3">Network State</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {nodes.map(node => (
            <Node key={node} name={node} status={nodeStatus[node] || 'secure'} />
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-md font-semibold text-highlight mb-3">Event Log</h3>
        <EventLog events={events} />
      </div>
    </div>
  );
};

export default SimulationView;
