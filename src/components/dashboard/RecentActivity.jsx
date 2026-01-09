import React from 'react';
import { Activity, Clock, User } from 'lucide-react';
import { format } from 'date-fns';

const RecentActivity = () => {
  // Mock data - in real app, this would come from API
  const activities = [
    {
      id: 1,
      user: 'John Doe',
      action: 'Completed 30-minute workout',
      time: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      type: 'exercise'
    },
    {
      id: 2,
      user: 'Jane Smith',
      action: 'Read for 45 minutes',
      time: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      type: 'reading'
    },
    {
      id: 3,
      user: 'Mike Johnson',
      action: 'Logged sleep: 8 hours',
      time: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      type: 'sleep'
    },
    {
      id: 4,
      user: 'Sarah Wilson',
      action: 'Completed meditation session',
      time: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      type: 'meditation'
    }
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case 'exercise':
        return '🏃‍♂️';
      case 'reading':
        return '📚';
      case 'sleep':
        return '😴';
      case 'meditation':
        return '🧘‍♀️';
      default:
        return '📝';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'exercise':
        return 'text-green-600 bg-green-100';
      case 'reading':
        return 'text-blue-600 bg-blue-100';
      case 'sleep':
        return 'text-purple-600 bg-purple-100';
      case 'meditation':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                <span className="text-sm">{getActivityIcon(activity.type)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.user}
                  </p>
                  <p className="text-sm text-gray-500">
                    {format(activity.time, 'HH:mm')}
                  </p>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {activity.action}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <button className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-500">
            View all activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
