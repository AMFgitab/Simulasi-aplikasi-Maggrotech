
import React, { useState, useEffect } from 'react';
import SensorCard from './SensorCard';
import HistoricalChart from './HistoricalChart';
import { SensorData, SensorStatus } from '../types';
import { ThermometerIcon } from './icons/ThermometerIcon';
import { DropletIcon } from './icons/DropletIcon';
import { WindIcon } from './icons/WindIcon';
import { BugIcon } from './icons/BugIcon';

const initialSensorData: SensorData[] = [
  {
    id: 'temp',
    title: 'Suhu Kandang',
    value: 32.5,
    unit: '°C',
    status: SensorStatus.NORMAL,
    idealRange: [30, 35],
    warningRange: [28, 37],
    history: [],
    icon: ThermometerIcon
  },
  {
    id: 'humidity',
    title: 'Kelembapan',
    value: 65,
    unit: '%',
    status: SensorStatus.NORMAL,
    idealRange: [60, 75],
    warningRange: [50, 85],
    history: [],
    icon: DropletIcon
  },
  {
    id: 'ammonia',
    title: 'Bau (Ammonia)',
    value: 15,
    unit: 'ppm',
    status: SensorStatus.NORMAL,
    idealRange: [0, 25],
    warningRange: [25, 35],
    history: [],
    icon: WindIcon
  },
  {
    id: 'density',
    title: 'Kepadatan Maggot',
    value: 85,
    unit: 'kg/m³',
    status: SensorStatus.NORMAL,
    idealRange: [80, 100],
    warningRange: [70, 110],
    history: [],
    icon: BugIcon
  }
];

const generateInitialHistory = (baseValue: number) => {
    const history = [];
    const now = new Date();
    for (let i = 9; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 5000);
        history.push({
            time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            value: parseFloat((baseValue + (Math.random() - 0.5) * 2).toFixed(1))
        });
    }
    return history;
};

initialSensorData.forEach(sensor => {
    sensor.history = generateInitialHistory(sensor.value);
});


const Dashboard: React.FC = () => {
  const [sensors, setSensors] = useState<SensorData[]>(initialSensorData);
  const [selectedSensor, setSelectedSensor] = useState<SensorData>(sensors[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prevSensors =>
        prevSensors.map(sensor => {
          const change = (Math.random() - 0.5) * (sensor.id === 'ammonia' ? 1 : 0.2);
          const newValue = parseFloat((sensor.value + change).toFixed(1));

          let status = SensorStatus.NORMAL;
          if (newValue < sensor.idealRange[0] || newValue > sensor.idealRange[1]) {
            status = SensorStatus.WARNING;
          }
          if (newValue < sensor.warningRange[0] || newValue > sensor.warningRange[1]) {
            status = SensorStatus.CRITICAL;
          }
          
          const now = new Date();
          const newHistory = [...sensor.history.slice(1), { time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), value: newValue }];

          return { ...sensor, value: newValue, status, history: newHistory };
        })
      );
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
      // Update selected sensor's history
      const currentSelected = sensors.find(s => s.id === selectedSensor.id);
      if (currentSelected) {
          setSelectedSensor(currentSelected);
      }
  }, [sensors, selectedSensor.id]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sensors.map(sensor => (
          <div key={sensor.id} onClick={() => setSelectedSensor(sensor)}>
            <SensorCard
              title={sensor.title}
              value={sensor.value}
              unit={sensor.unit}
              status={sensor.status}
              icon={sensor.icon}
              isSelected={selectedSensor.id === sensor.id}
            />
          </div>
        ))}
      </div>
      <div>
        <HistoricalChart sensor={selectedSensor} />
      </div>
    </div>
  );
};

export default Dashboard;
