
import { NetworkType } from './types';

export const NETWORK_NODES: Record<NetworkType, string[]> = {
  [NetworkType.ENTERPRISE]: ['Firewall', 'Domain Controller', 'File Server', 'Workstation A', 'Workstation B', 'Database'],
  [NetworkType.IOT]: ['Gateway', 'Smart Lock', 'IP Camera', 'HVAC Controller', 'Smart Meter', 'Management Server'],
  [NetworkType.CLOUD]: ['VPC Gateway', 'API Server', 'Auth Service', 'S3 Bucket', 'VM Instance A', 'VM Instance B'],
};
