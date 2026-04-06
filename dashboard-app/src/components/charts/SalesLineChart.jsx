import React from 'react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { monthlySales } from '../../data/mockData';

const SalesLineChart = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-end">
      <h3 className="text-gray-600 font-semibold text-sm mb-4">Monthly Revenue Trend</h3>
      <div className="w-64 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={monthlySales} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 11}} dy={10} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'rgba(255, 255, 255, 0.9)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value) => [`$${value}k`, "Revenue"]}
              cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '4 4' }}
            />
            <Line 
              type="linear" 
              dataKey="revenue" 
              stroke="#2cb7a4" 
              strokeWidth={3} 
              dot={{r: 5, fill: '#e13b6b', strokeWidth: 0}} 
              activeDot={{r: 8, strokeWidth: 0, fill: '#452758'}} 
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesLineChart;
