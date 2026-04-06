import React from 'react';

const KpiCard = ({ title, value, subtitle, icon: Icon, colorClass }) => {
  return (
    <div className="bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 p-6 flex flex-col justify-between group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${colorClass} opacity-80 group-hover:opacity-100 transition-opacity`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
      <p className="text-sm text-gray-600">
        {subtitle}
      </p>
    </div>
  );
};

export default KpiCard;
