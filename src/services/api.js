import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Mock data for professional demo
const mockUsers = [
  {
    _id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    isActive: true,
    role: 'user',
    createdAt: '2024-01-15T10:30:00Z',
    lastLogin: '2024-01-20T14:22:00Z',
    stats: {
      totalActivities: 45,
      exerciseSessions: 23,
      readingSessions: 18,
      totalMinutes: 1280,
      healthScore: 85,
      streakDays: 12
    }
  },
  {
    _id: '2',
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    isActive: true,
    role: 'user',
    createdAt: '2024-01-10T09:15:00Z',
    lastLogin: '2024-01-20T16:45:00Z',
    stats: {
      totalActivities: 38,
      exerciseSessions: 20,
      readingSessions: 15,
      totalMinutes: 950,
      healthScore: 78,
      streakDays: 8
    }
  },
  {
    _id: '3',
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    isActive: false,
    role: 'user',
    createdAt: '2024-01-05T11:20:00Z',
    lastLogin: '2024-01-18T12:30:00Z',
    stats: {
      totalActivities: 22,
      exerciseSessions: 12,
      readingSessions: 8,
      totalMinutes: 560,
      healthScore: 65,
      streakDays: 3
    }
  },
  {
    _id: '4',
    name: 'Admin User',
    email: 'admin@healthapp.com',
    isActive: true,
    role: 'admin',
    createdAt: '2024-01-01T08:00:00Z',
    lastLogin: '2024-01-20T18:00:00Z',
    stats: {
      totalActivities: 60,
      exerciseSessions: 30,
      readingSessions: 25,
      totalMinutes: 1650,
      healthScore: 92,
      streakDays: 20
    }
  }
];

// Mock dashboard stats
const getMockDashboardStats = () => {
  const totalUsers = mockUsers.length;
  const activeUsers = mockUsers.filter(user => user.isActive).length;
  const adminUsers = mockUsers.filter(user => user.role === 'admin').length;
  const recentActivities = mockUsers.reduce((sum, user) => sum + user.stats.totalActivities, 0);
  const newUsers = mockUsers.filter(user => {
    const createdAt = new Date(user.createdAt);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return createdAt >= sevenDaysAgo;
  }).length;

  const mostActiveUsers = mockUsers
    .map(user => ({
      _id: user._id,
      activityCount: user.stats.totalActivities,
      totalDuration: user.stats.totalMinutes,
      user: [{ name: user.name, email: user.email }]
    }))
    .sort((a, b) => b.activityCount - a.activityCount)
    .slice(0, 5);

  return {
    totalUsers,
    activeUsers,
    adminUsers,
    recentActivities,
    newUsers,
    mostActiveUsers,
    avgHealthScore: Math.round(mockUsers.reduce((sum, user) => sum + user.stats.healthScore, 0) / totalUsers),
    totalExerciseSessions: mockUsers.reduce((sum, user) => sum + user.stats.exerciseSessions, 0),
    totalReadingSessions: mockUsers.reduce((sum, user) => sum + user.stats.readingSessions, 0),
    totalMinutes: mockUsers.reduce((sum, user) => sum + user.stats.totalMinutes, 0),
    avgStreakDays: Math.round((mockUsers.reduce((sum, user) => sum + user.stats.streakDays, 0) / totalUsers) * 10) / 10
  };
};

// Auth API
export const authAPI = {
  login: (credentials) => {
    // Mock login - accept demo credentials
    if (credentials.email === 'admin@healthapp.com' && credentials.password === 'admin123456') {
      const token = 'mock-admin-token-' + Date.now();
      localStorage.setItem('adminToken', token);
      return Promise.resolve({
        data: {
          success: true,
          token,
          user: {
            _id: 'admin-1',
            name: 'Admin User',
            email: 'admin@healthapp.com',
            role: 'admin'
          }
        }
      });
    }
    return Promise.reject(new Error('Invalid credentials'));
  },
  logout: () => {
    localStorage.removeItem('adminToken');
    return Promise.resolve({ data: { success: true } });
  },
  getProfile: () => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      return Promise.resolve({
        data: {
          _id: 'admin-1',
          name: 'Admin User',
          email: 'admin@healthapp.com',
          role: 'admin'
        }
      });
    }
    return Promise.reject(new Error('Not authenticated'));
  },
};

// Admin API
export const adminAPI = {
  getDashboardStats: () => {
    // Simulate API delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: getMockDashboardStats() });
      }, 500);
    });
  },
  getUsers: (params = {}) => {
    let filteredUsers = [...mockUsers];
    
    // Apply search filter
    if (params.search) {
      const searchTerm = params.search.toLowerCase();
      filteredUsers = filteredUsers.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply role filter
    if (params.role) {
      filteredUsers = filteredUsers.filter(user => user.role === params.role);
    }
    
    // Apply active filter
    if (params.isActive !== undefined) {
      filteredUsers = filteredUsers.filter(user => user.isActive === (params.isActive === 'true'));
    }
    
    // Pagination
    const page = parseInt(params.page) || 1;
    const limit = parseInt(params.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
    
    return Promise.resolve({
      data: {
        users: paginatedUsers,
        totalPages: Math.ceil(filteredUsers.length / limit),
        currentPage: page,
        total: filteredUsers.length
      }
    });
  },
  getUserById: (id) => {
    const user = mockUsers.find(u => u._id === id);
    if (!user) {
      return Promise.reject(new Error('User not found'));
    }
    
    // Mock detailed user data
    const userDetails = {
      ...user,
      activities: [
        { _id: '1', type: 'exercise', title: 'Morning Run', duration: 30, date: '2024-01-20' },
        { _id: '2', type: 'reading', title: 'Health Article', duration: 15, date: '2024-01-20' },
        { _id: '3', type: 'exercise', title: 'Strength Training', duration: 45, date: '2024-01-19' }
      ],
      stats: {
        ...user.stats,
        dailyStats: [
          { _id: '2024-01-20', totalDuration: 45, activityCount: 2, types: ['exercise', 'reading'] },
          { _id: '2024-01-19', totalDuration: 45, activityCount: 1, types: ['exercise'] },
          { _id: '2024-01-18', totalDuration: 30, activityCount: 1, types: ['reading'] }
        ]
      }
    };
    
    return Promise.resolve({ data: userDetails });
  },
  updateUser: (id, data) => {
    const userIndex = mockUsers.findIndex(u => u._id === id);
    if (userIndex === -1) {
      return Promise.reject(new Error('User not found'));
    }
    
    mockUsers[userIndex] = { ...mockUsers[userIndex], ...data, updatedAt: new Date().toISOString() };
    return Promise.resolve({
      data: {
        message: 'User updated successfully',
        user: mockUsers[userIndex]
      }
    });
  },
  deleteUser: (id) => {
    const userIndex = mockUsers.findIndex(u => u._id === id);
    if (userIndex === -1) {
      return Promise.reject(new Error('User not found'));
    }
    
    mockUsers.splice(userIndex, 1);
    return Promise.resolve({
      data: { message: 'User deleted successfully' }
    });
  },
  getUserStats: (id) => {
    const user = mockUsers.find(u => u._id === id);
    if (!user) {
      return Promise.reject(new Error('User not found'));
    }
    
    return Promise.resolve({ data: user.stats });
  },
  bulkUpdateUsers: (data) => {
    // Mock bulk update
    return Promise.resolve({
      data: { message: 'Users updated successfully', updatedCount: data.length }
    });
  },
  exportUsers: (format) => {
    // Mock export
    return Promise.resolve({
      data: { message: `Users exported as ${format}`, downloadUrl: '/downloads/users.csv' }
    });
  },
};

// Messages API
export const messagesAPI = {
  getMessages: (params) => {
    const mockMessages = [
      {
        _id: '1',
        text: 'Welcome to our health app!',
        timestamp: '2024-01-20T10:00:00Z',
        from: 'Admin',
        read: true
      },
      {
        _id: '2',
        text: 'Keep up the great work with your exercise routine!',
        timestamp: '2024-01-19T15:30:00Z',
        from: 'Admin',
        read: false
      }
    ];
    
    return Promise.resolve({ data: mockMessages });
  },
  sendMessage: (data) => {
    return Promise.resolve({
      data: { message: 'Message sent successfully', messageId: Date.now() }
    });
  },
  sendBroadcast: (data) => {
    return Promise.resolve({
      data: { message: 'Broadcast message sent successfully', recipients: mockUsers.length }
    });
  },
  markAsRead: (id) => {
    return Promise.resolve({
      data: { message: 'Message marked as read' }
    });
  },
  getAllMessages: (params) => {
    const mockMessages = [
      {
        _id: '1',
        text: 'Welcome to our health app!',
        timestamp: '2024-01-20T10:00:00Z',
        from: 'Admin',
        recipient: 'All Users',
        read: true
      }
    ];
    
    return Promise.resolve({ data: mockMessages });
  },
  deleteMessage: (id) => {
    return Promise.resolve({
      data: { message: 'Message deleted successfully' }
    });
  },
};

export default api;
