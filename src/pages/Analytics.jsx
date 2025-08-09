import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Heart,
  MessageCircle,
  Share,
  Eye
} from 'lucide-react';

export function Analytics() {
  const metrics = [
    { name: 'Total Reach', value: '12.5K', change: '+15%', icon: Eye, positive: true },
    { name: 'Engagement Rate', value: '4.2%', change: '+0.8%', icon: Heart, positive: true },
    { name: 'Comments', value: '324', change: '+22%', icon: MessageCircle, positive: true },
    { name: 'Shares', value: '89', change: '-5%', icon: Share, positive: false },
  ];

  const weeklyPerformance = [
    { day: 'Mon', posts: 1, engagement: 85, reach: 1200 },
    { day: 'Tue', posts: 1, engagement: 92, reach: 1450 },
    { day: 'Wed', posts: 1, engagement: 78, reach: 980 },
    { day: 'Thu', posts: 1, engagement: 134, reach: 1680 },
    { day: 'Fri', posts: 1, engagement: 156, reach: 2100 },
    { day: 'Sat', posts: 1, engagement: 203, reach: 2650 },
    { day: 'Sun', posts: 1, engagement: 189, reach: 2340 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-primary" />
            Analytics & Insights
          </h1>
          <p className="text-gray-400 mt-1">
            Track your content performance and optimize your strategy
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <div key={metric.name} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-md ${metric.positive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                <metric.icon className="w-6 h-6" />
              </div>
              <span className={`text-sm font-medium ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                {metric.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-semibold mb-1">{metric.value}</p>
              <p className="text-sm text-gray-400">{metric.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Performance Chart */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-6">Weekly Performance</h2>
        <div className="space-y-6">
          {/* Engagement Chart */}
          <div>
            <h3 className="text-lg font-medium mb-4">Engagement by Day</h3>
            <div className="flex items-end justify-between h-48 bg-surface rounded-lg p-4">
              {weeklyPerformance.map((day, index) => (
                <div key={day.day} className="flex flex-col items-center gap-2">
                  <div
                    className="bg-accent rounded-t-md transition-all duration-300 hover:bg-accent/80"
                    style={{
                      height: `${(day.engagement / 250) * 100}%`,
                      minHeight: '8px',
                      width: '24px'
                    }}
                  />
                  <span className="text-sm text-gray-400">{day.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reach Chart */}
          <div>
            <h3 className="text-lg font-medium mb-4">Reach by Day</h3>
            <div className="flex items-end justify-between h-48 bg-surface rounded-lg p-4">
              {weeklyPerformance.map((day, index) => (
                <div key={day.day} className="flex flex-col items-center gap-2">
                  <div
                    className="bg-primary rounded-t-md transition-all duration-300 hover:bg-primary/80"
                    style={{
                      height: `${(day.reach / 3000) * 100}%`,
                      minHeight: '8px',
                      width: '24px'
                    }}
                  />
                  <span className="text-sm text-gray-400">{day.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-accent" />
          <h2 className="text-xl font-semibold">AI Recommendations</h2>
        </div>
        
        <div className="space-y-4">
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <h3 className="font-semibold text-green-400 mb-2">Best Performing Content</h3>
            <p className="text-gray-300">
              Your weekend posts get 40% more engagement. Consider scheduling more content on Fridays and Saturdays.
            </p>
          </div>
          
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h3 className="font-semibold text-blue-400 mb-2">Optimal Posting Times</h3>
            <p className="text-gray-300">
              Your audience is most active between 6-8 PM. Schedule your most important posts during this window.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h3 className="font-semibold text-yellow-400 mb-2">Content Opportunity</h3>
            <p className="text-gray-300">
              Behind-the-scenes content performs 25% better than promotional posts. Try sharing more authentic moments.
            </p>
          </div>
        </div>
      </div>

      {/* Top Performing Posts */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-6">Top Performing Posts This Week</h2>
        
        <div className="space-y-4">
          {[
            { content: "Behind the scenes of our creative process ✨", engagement: 203, reach: 2650 },
            { content: "Friday motivation for all creators out there! 💪", engagement: 189, reach: 2340 },
            { content: "Tips for building authentic brand voice 🎯", engagement: 156, reach: 2100 },
          ].map((post, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-surface rounded-lg">
              <div className="flex-1">
                <p className="font-medium mb-2">{post.content}</p>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {post.engagement} engagements
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {post.reach.toLocaleString()} reach
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-semibold text-green-400">#{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}