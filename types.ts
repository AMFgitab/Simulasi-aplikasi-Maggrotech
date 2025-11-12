// FIX: Import `ComponentType` from 'react' to resolve the 'Cannot find namespace 'React'' error.
import type { ComponentType } from 'react';

export enum SensorStatus {
  NORMAL = 'Normal',
  WARNING = 'Warning',
  CRITICAL = 'Critical',
}

export interface HistoryData {
  time: string;
  value: number;
}

export interface SensorData {
  id: string;
  title: string;
  value: number;
  unit: string;
  status: SensorStatus;
  idealRange: [number, number];
  warningRange: [number, number];
  history: HistoryData[];
  icon: ComponentType<{ className?: string }>;
}
