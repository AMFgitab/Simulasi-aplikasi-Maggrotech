
import React from 'react';
import { SensorData, SensorStatus } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface HistoricalChartProps {
  sensor: SensorData;
}

const statusColors = {
  [SensorStatus.NORMAL]: '#22c55e', // green-500
  [SensorStatus.WARNING]: '#f59e0b', // amber-500
  [SensorStatus.CRITICAL]: '#ef4444', // red-500
};


const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-2 border border-slate-300 dark:border-slate-700 rounded-md shadow-lg">
        <p className="label font-semibold text-slate-700 dark:text-slate-300">{`${label}`}</p>
        <p className="intro text-brand-green-600 dark:text-brand-green-400">{`${payload[0].name} : ${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};


const HistoricalChart: React.FC<HistoricalChartProps> = ({ sensor }) => {
    const strokeColor = statusColors[sensor.status] || '#8884d8';
    
    return (
      <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Riwayat Data: <span className="text-brand-green-600">{sensor.title}</span>
        </h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart
              data={sensor.history}
              margin={{
                top: 5,
                right: 20,
                left: -10,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.2)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b' }} fontSize={12} />
              <YAxis 
                tick={{ fill: '#64748b' }} 
                fontSize={12} 
                domain={['dataMin - 1', 'dataMax + 1']} 
                unit={sensor.unit}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                name={sensor.title}
                stroke={strokeColor}
                strokeWidth={2}
                dot={{ r: 2 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
};

export default HistoricalChart;
