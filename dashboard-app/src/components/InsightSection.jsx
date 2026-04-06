import React from 'react';
import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';

const InsightSection = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-6 relative overflow-hidden shadow-sm">
      {/* Decorative background element */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-200 rounded-full opacity-40 blur-3xl pointer-events-none"></div>
      <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-indigo-200 rounded-full opacity-30 blur-2xl pointer-events-none"></div>
      
      <h3 className="text-xl font-bold text-blue-950 mb-4 flex items-center gap-2 relative z-10">
        <Lightbulb className="text-amber-500" size={24} />
        Data Insights & Recommendations
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <div className="bg-white/70 backdrop-blur-md p-5 rounded-xl border border-white shadow-sm hover:shadow-md transition-shadow">
          <h4 className="font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-green-500" />
            Key Findings
          </h4>
          <ul className="text-sm text-gray-700 space-y-2.5">
            <li className="flex gap-2">
              <span className="text-blue-500 mt-1">•</span>
              <span>Revenue peaked significantly in <strong className="text-gray-900">December ($13k)</strong>, likely due to holiday season sales.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-500 mt-1">•</span>
              <span><strong className="text-gray-900">Electronics</strong> is the top performing category, contributing $4,000 to total sales.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-500 mt-1">•</span>
              <span>A healthy <strong className="text-gray-900">70%</strong> of overall orders have been successfully completed without issues.</span>
            </li>
          </ul>
        </div>
        
        <div className="bg-white/70 backdrop-blur-md p-5 rounded-xl border border-white shadow-sm hover:shadow-md transition-shadow">
          <h4 className="font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <AlertCircle size={18} className="text-amber-500" />
            Recommendations
          </h4>
          <ul className="text-sm text-gray-700 space-y-2.5">
            <li className="flex gap-2">
              <span className="text-amber-500 mt-1">•</span>
              <span>Increase inventory for Electronics and Books ahead of the next holiday season.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-amber-500 mt-1">•</span>
              <span>Investigate the 10% Cancellation rate in lower-performing months to improve customer retention.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-amber-500 mt-1">•</span>
              <span>Consider running promotional campaigns in February to boost its historically lower revenue ($3k).</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InsightSection;
