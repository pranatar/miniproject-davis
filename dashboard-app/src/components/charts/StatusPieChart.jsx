import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { statusData } from '../../data/mockData';

const StatusPieChart = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <h3 className="text-gray-600 font-semibold text-sm mb-4">Order Status</h3>
      <div className="w-64 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              innerRadius={0}
              outerRadius={95}
              paddingAngle={2}
              dataKey="value"
              stroke="#fbf5eb"
              strokeWidth={3}
              animationDuration={1500}
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} className="hover:opacity-90 cursor-pointer transition-opacity" />
              ))}
            </Pie>
            <Tooltip 
               contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'rgba(255, 255, 255, 0.9)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
               formatter={(value, name) => [`${value}%`, name]}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#6b7280' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatusPieChart;
