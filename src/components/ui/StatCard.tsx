'use client';

import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'blue' | 'green' | 'orange' | 'purple';
  isLast?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = 'blue',
  isLast = false
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600'
  };

  // Fungsi untuk menampilkan progress indicator untuk Kelas Selesai
  const renderProgressIndicator = () => {
    if (typeof value === 'string' && value.includes('/')) {
      const [current, total] = value.split('/').map(v => parseInt(v));
      const percentage = (current / total) * 100;
      
      return (
        <div className="flex items-center ml-2">
          <div className="w-[80px] bg-[#E8EEFA] rounded-full h-[30px] flex items-center">
            <div 
              className="bg-[#0361FE] h-[30px] rounded-full" 
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full sm:w-1/2 lg:w-1/4 p-4 relative">
      {/* Garis vertikal pemisah, tidak ditampilkan pada item terakhir */}
      {!isLast && <div className="absolute right-0 top-[10%] h-[80%] w-[1px] bg-[#E5EAEE]"></div>}
      
      <div className="flex items-center mb-2">
        {icon && (
          <div className={`w-12 h-12 rounded-full ${colorClasses[color]} flex items-center justify-center mr-4`}>
            {icon}
          </div>
        )}
        <p className="text-gray-700 font-medium">{title}</p>
      </div>
      <div>
        <div className="flex items-center gap-2">
          {renderProgressIndicator()}
          <h3 className="text-2xl font-bold text-[#1B1C1E]">{value}</h3>
          <p className="text-gray-500 text-sm">{subtitle}</p>
          {trend && (
            <span className={`text-sm ${trend.isPositive ? 'text-green-500' : 'text-red-500'} bg-[#DCFBE4] rounded-[12px] px-2 py-1`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;