import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { categoryData } from '../../data/mockData';

const CategoryBarChart = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-end">
      <h3 className="text-gray-600 font-semibold text-sm mb-4">Sales by Category</h3>
      <div className="w-56 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={categoryData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 11}} angle={-45} textAnchor="end" dy={10} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'rgba(255, 255, 255, 0.9)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              cursor={{fill: 'rgba(0,0,0,0.05)'}}
            />
            <Bar dataKey="sales" radius={[4, 4, 0, 0]} barSize={16} animationDuration={1500}>
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CategoryBarChart;
