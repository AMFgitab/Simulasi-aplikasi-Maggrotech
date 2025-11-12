
import React from 'react';
import { SensorStatus } from '../types';

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  status: SensorStatus;
  icon: React.ComponentType<{ className?: string }>;
  isSelected: boolean;
}

const statusStyles = {
  [SensorStatus.NORMAL]: {
    bg: 'bg-green-100 dark:bg-green-900/50',
    text: 'text-green-800 dark:text-green-300',
    border: 'border-green-500',
    icon: 'text-green-500',
  },
  [SensorStatus.WARNING]: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/50',
    text: 'text-yellow-800 dark:text-yellow-300',
    border: 'border-yellow-500',
    icon: 'text-yellow-500',
  },
  [SensorStatus.CRITICAL]: {
    bg: 'bg-red-100 dark:bg-red-900/50',
    text: 'text-red-800 dark:text-red-300',
    border: 'border-red-500',
    icon: 'text-red-500',
  },
};

const SensorCard: React.FC<SensorCardProps> = ({ title, value, unit, status, icon: Icon, isSelected }) => {
  const styles = statusStyles[status];

  return (
    <div
      className={`
        p-4 rounded-lg shadow-sm transition-all duration-300 cursor-pointer
        ${styles.bg} ${isSelected ? `ring-2 ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-900 ${styles.border}` : 'border border-transparent'}
      `}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        <Icon className={`h-6 w-6 ${styles.icon}`} />
      </div>
      <div className="mt-2">
        <span className="text-3xl font-bold text-slate-900 dark:text-white">{value.toFixed(1)}</span>
        <span className="ml-1 text-lg text-slate-500 dark:text-slate-400">{unit}</span>
      </div>
      <div className="mt-3 flex items-center text-xs">
        <span className={`h-2 w-2 rounded-full ${styles.icon} bg-current mr-2`}></span>
        <span className={`${styles.text} font-semibold`}>{status}</span>
      </div>
    </div>
  );
};

export default SensorCard;
