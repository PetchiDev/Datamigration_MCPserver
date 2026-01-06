import React, { useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import gsap from 'gsap';
import styles from './Dashboard.module.css';

const data = [
  { name: 'Jan', count: 400 },
  { name: 'Feb', count: 300 },
  { name: 'Mar', count: 600 },
  { name: 'Apr', count: 800 },
  { name: 'May', count: 500 },
  { name: 'Jun', count: 900 },
  { name: 'Jul', count: 1200 },
];

const AnalyticsChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      chartRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' }
    );
  }, []);

  return (
    <div className={styles.chartSection} ref={chartRef}>
      <div className={styles.chartHeader}>
        <h2 className={styles.chartTitle}>Employee Growth</h2>
        <p className={styles.chartSubtitle}>Monthly analytics overview of your organization</p>
      </div>
      <div style={{ width: '100%', height: 350 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '12px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                padding: '12px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="count" 
              stroke="var(--primary)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorCount)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;
