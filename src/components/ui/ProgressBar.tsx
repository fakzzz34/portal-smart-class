'use client';

import React from 'react';

interface ProgressBarProps {
  progress: number; // 0-100
  color?: 'blue' | 'green' | 'red' | 'yellow';
  height?: number;
  showPercentage?: boolean;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = 'blue',
  height = 8,
  showPercentage = false,
  className = ''
}) => {
  // Ensure progress is between 0-100
  const normalizedProgress = Math.min(Math.max(progress, 0), 100);
  
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500'
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <div 
          className="w-full bg-gray-200 rounded-full overflow-hidden" 
          style={{ height: `${height}px` }}
        >
          <div 
            className={`${colorClasses[color]} rounded-full`} 
            style={{ 
              width: `${normalizedProgress}%`,
              height: `${height}px`,
              transition: 'width 0.5s ease-in-out'
            }}
          ></div>
        </div>
        
        {showPercentage && (
          <div className="absolute right-0 -top-6 text-sm font-medium">
            {normalizedProgress}%
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressBar;