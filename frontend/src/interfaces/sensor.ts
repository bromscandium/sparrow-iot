import {SensorType, SensorStatus, ActivityType, Severity} from '@/types';

export interface SensorSchema {
  id: string;
  name: string;
  type: SensorType;
  unit: string;
  currentValue: number;
  status: SensorStatus;
  minValue: number;
  maxValue: number;
  icon: string;
  color: string;
  history: SensorReading[];
  recentActivity: Activity[];
  enabled: boolean;
}

export interface SensorReading {
  timestamp: string;
  value: number;
}

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  severity: Severity;
  icon: string;
  color: string;
}

export interface SensorCreate {
  name: string;
  type: SensorType;
  unit: string;
  minValue: number;
  maxValue: number;
  icon?: string;
  color?: string;
  enabled?: boolean;
}

export interface SensorUpdate {
  name?: string;
  unit?: string;
  minValue?: number;
  maxValue?: number;
  icon?: string;
  color?: string;
  enabled?: boolean;
}