import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const StatsCard = ({ title, value, icon: Icon, color, change, trend = 'neutral' }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  };

  const trendClasses = {
    up: 'text-green-600 bg-green-50',
    down: 'text-red-600 bg-red-50',
    neutral: 'text-gray-600 bg-gray-50',
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4" />;
      case 'down':
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <Minus className="h-4 w-4" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className={`p-3 rounded-lg ${colorClasses[color]} shadow-sm`}>
              <Icon className="h-6 w-6" />
            </div>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 truncate">
              {title}
            </p>
            <p className="text-3xl font-bold text-gray-900">
              {value.toLocaleString()}
            </p>
          </div>
        </div>
        <div className={`flex items-center px-3 py-1 rounded-full text-xs font-medium ${trendClasses[trend]}`}>
          {getTrendIcon()}
          <span className="ml-1">{change}</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
