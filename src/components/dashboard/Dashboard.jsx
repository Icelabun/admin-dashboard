import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { Users, Activity, TrendingUp, MessageSquare } from 'lucide-react';
import StatsCard from './StatsCard';
import RecentActivity from './RecentActivity';
import UserChart from './UserChart';
import Loading from '../common/Loading';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await adminAPI.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: Users,
      color: 'blue',
      change: `+${stats?.newUsers || 0} this week`,
      trend: stats?.newUsers > 0 ? 'up' : 'neutral'
    },
    {
      title: 'Active Users',
      value: stats?.activeUsers || 0,
      icon: Activity,
      color: 'green',
      change: `${Math.round(((stats?.activeUsers || 0) / (stats?.totalUsers || 1)) * 100)}% of total`,
      trend: 'up'
    },
    {
      title: 'Avg Health Score',
      value: stats?.avgHealthScore || 0,
      icon: TrendingUp,
      color: 'purple',
      change: 'Platform average',
      trend: 'up'
    },
    {
      title: 'Total Sessions',
      value: (stats?.totalExerciseSessions || 0) + (stats?.totalReadingSessions || 0),
      icon: MessageSquare,
      color: 'orange',
      change: `${stats?.totalMinutes || 0} min total`,
      trend: 'up'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of your health app administration</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Performance Overview */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Performance Overview</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats?.totalExerciseSessions || 0}</div>
              <div className="text-sm text-gray-500">Exercise Sessions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats?.totalReadingSessions || 0}</div>
              <div className="text-sm text-gray-500">Reading Sessions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{Math.round((stats?.totalMinutes || 0) / 60)}h</div>
              <div className="text-sm text-gray-500">Total Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{stats?.avgStreakDays || 0}</div>
              <div className="text-sm text-gray-500">Avg Streak Days</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UserChart />
        <RecentActivity />
      </div>

      {/* Most Active Users */}
      {stats?.mostActiveUsers && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Most Active Users</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {stats.mostActiveUsers.map((user, index) => (
                <div key={user._id} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {user.user?.[0]?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">
                        {user.user?.[0]?.name || 'Unknown User'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {user.activityCount} activities
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {Math.round(user.totalDuration / 60)}h
                    </p>
                    <p className="text-sm text-gray-500">total time</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
