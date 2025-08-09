import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useContentStore } from '../store/contentStore';
import { 
  Sparkles, 
  Calendar, 
  BarChart3, 
  Clock,
  TrendingUp,
  Users
} from 'lucide-react';

export function Dashboard() {
  const navigate = useNavigate();
  const { user, brand, planTier } = useAuthStore();
  const { weekPlans } = useContentStore();

  const stats = [
    { 
      name: 'Posts This Week', 
      value: weekPlans.length > 0 ? '7' : '0', 
      icon: Calendar,
      color: 'text-blue-400'
    },
    { 
      name: 'Avg Engagement', 
      value: '4.2%', 
      icon: TrendingUp,
      color: 'text-green-400'
    },
    { 
      name: 'Scheduled Posts', 
      value: '12', 
      icon: Clock,
      color: 'text-yellow-400'
    },
    { 
      name: 'Followers Growth', 
      value: '+125', 
      icon: Users,
      color: 'text-purple-400'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Welcome back, {user?.name || 'Creator'}!</h1>
          <p className="text-gray-400 mt-1">
            {brand ? `Managing ${brand.name}` : 'Set up your brand to get started'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-accent/20 text-accent rounded-md text-sm font-medium">
            {planTier} Plan
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">{stat.name}</p>
                <p className="text-2xl font-semibold mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-md bg-gray-800 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-accent" />
            <h2 className="text-xl font-semibold">Generate This Week's Content</h2>
          </div>
          <p className="text-gray-400 mb-6">
            Create a complete week of social media posts tailored to your brand voice in minutes.
          </p>
          <button
            onClick={() => navigate('/planner')}
            className="w-full bg-gradient-to-r from-accent to-primary text-white py-3 rounded-md hover:opacity-90 transition-opacity font-medium"
          >
            Start Creating
          </button>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Performance Insights</h2>
          </div>
          <p className="text-gray-400 mb-6">
            Track your content performance and get AI-powered recommendations for improvement.
          </p>
          <button
            onClick={() => navigate('/analytics')}
            className="w-full bg-primary text-white py-3 rounded-md hover:bg-primary/90 transition-colors font-medium"
          >
            View Analytics
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        {weekPlans.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-400">No content generated yet.</p>
            <p className="text-gray-500 text-sm">Create your first week plan to see it here.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {weekPlans.slice(-3).map((plan, index) => (
              <div key={plan.id} className="flex items-center justify-between p-3 rounded-md bg-surface">
                <div>
                  <p className="font-medium">Week of {plan.weekStartDate}</p>
                  <p className="text-sm text-gray-400">{plan.posts?.length || 0} posts generated</p>
                </div>
                <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-md text-xs">
                  {plan.status || 'Active'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}