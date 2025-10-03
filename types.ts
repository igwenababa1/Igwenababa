
export enum NetworkType {
  ENTERPRISE = 'Enterprise Network',
  IOT = 'IoT Ecosystem',
  CLOUD = 'Cloud Environment',
}

export enum AttackVector {
  ZERO_DAY = 'Zero-Day Exploit',
  SUPPLY_CHAIN = 'Supply Chain Attack',
  SOCIAL_ENGINEERING = 'Sophisticated Social Engineering',
  POLYMORPHIC_MALWARE = 'Polymorphic Malware',
  LOW_AND_SLOW = 'Low-and-Slow Data Exfiltration',
}

export enum DefenseMechanism {
  AI_ANOMALY_DETECTION = 'AI-driven Anomaly Detection',
  HONEYPOT = 'Deception Tech (Honeypots)',
  THREAT_HUNTING = 'Advanced Threat Hunting',
  ENDPOINT_PROTECTION = 'Next-Gen Endpoint Protection',
}

export interface ScenarioConfig {
  networkType: NetworkType;
  attackVectors: AttackVector[];
  defenseMechanisms: DefenseMechanism[];
}

export type SimulationState = 'IDLE' | 'RUNNING' | 'FINISHED';

export type SimulationEventType = 'INFO' | 'ATTACK' | 'DETECTION' | 'COMPROMISE' | 'DATA_EXFIL' | 'SUCCESS' | 'FAILURE';

export interface SimulationEvent {
  timestamp: number;
  type: SimulationEventType;
  description: string;
  target?: string;
  outcome?: 'SUCCESS' | 'FAIL' | 'DETECTED';
}

export interface ImpactScores {
  integrity: number;
  confidentiality: number;
  availability: number;
}
export interface SimulationResult {
  impact: ImpactScores;
  totalEvents: number;
  detectedAttacks: number;
  missedAttacks: number;
  finalLog: SimulationEvent[];
}
