import React, { useState } from 'react';
import { useContentStore } from '../store/contentStore';
import { useAuthStore } from '../store/authStore';
import { generateWeeklyContent } from '../services/openai';
import { WeekPlanner as WeekPlannerComponent } from '../components/WeekPlanner';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  Sparkles, 
  Calendar, 
  Loader,
  Crown,
  Lock
} from 'lucide-react';
import { format, startOfWeek, addDays } from 'date-fns';

export function WeekPlanner() {
  const [selectedWeek, setSelectedWeek] = useState(new Date());
  const [paid, setPaid] = useState(false);
  const { 
    currentWeekPlan, 
    isGenerating, 
    addWeekPlan, 
    updateWeekPlan,
    setGenerating 
  } = useContentStore();
  const { brand, planTier } = useAuthStore();
  const { createSession } = usePaymentContext();

  const handleGenerateWeek = async () => {
    if (!brand) {
      alert('Please set up your brand profile in Settings first.');
      return;
    }

    if (planTier === 'free' && !paid) {
      try {
        await createSession("$9.99");
        setPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        alert('Payment required to generate content. Please try again.');
        return;
      }
    }

    setGenerating(true);
    try {
      const weekStart = startOfWeek(selectedWeek, { weekStartsOn: 1 });
      const contentData = await generateWeeklyContent(brand);
      
      const newWeekPlan = {
        id: `week-${Date.now()}`,
        weekStartDate: format(weekStart, 'MMM d, yyyy'),
        status: 'draft',
        posts: contentData.posts.map((post, index) => ({
          id: `post-${Date.now()}-${index}`,
          ...post
        }))
      };

      addWeekPlan(newWeekPlan);
    } catch (error) {
      console.error('Failed to generate content:', error);
      alert('Failed to generate content. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleUpdatePost = (postId, updates) => {
    if (currentWeekPlan) {
      const updatedPosts = currentWeekPlan.posts.map(post =>
        post.id === postId ? { ...post, ...updates } : post
      );
      updateWeekPlan(currentWeekPlan.id, { posts: updatedPosts });
    }
  };

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(startOfWeek(selectedWeek, { weekStartsOn: 1 }), i);
    return {
      date,
      day: format(date, 'EEE'),
      dayNumber: format(date, 'd')
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3">
            <Calendar className="w-8 h-8 text-primary" />
            Week Planner
          </h1>
          <p className="text-gray-400 mt-1">
            Generate and customize your weekly content strategy
          </p>
        </div>

        {planTier === 'free' && (
          <div className="flex items-center gap-2 px-3 py-2 bg-yellow-500/20 text-yellow-400 rounded-md">
            <Crown className="w-4 h-4" />
            <span className="text-sm">Free Plan - Limited Generation</span>
          </div>
        )}
      </div>

      {/* Week Selection */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Select Week</h2>
          <input
            type="week"
            value={format(selectedWeek, 'yyyy-\'W\'II')}
            onChange={(e) => setSelectedWeek(new Date(e.target.value))}
            className="px-3 py-2 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-7 gap-4 mb-6">
          {weekDays.map((day, index) => (
            <div key={index} className="text-center">
              <div className="p-3 rounded-md bg-surface">
                <p className="text-sm text-gray-400">{day.day}</p>
                <p className="font-semibold">{day.dayNumber}</p>
              </div>
            </div>
          ))}
        </div>

        {planTier === 'free' && !paid ? (
          <div className="text-center py-8 border-2 border-dashed border-gray-600 rounded-lg">
            <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Premium Content Generation</h3>
            <p className="text-gray-400 mb-4">
              Unlock AI-powered weekly content generation for just $9.99
            </p>
            <button
              onClick={handleGenerateWeek}
              disabled={isGenerating}
              className="bg-gradient-to-r from-accent to-primary text-white px-6 py-3 rounded-md hover:opacity-90 transition-opacity font-medium"
            >
              {isGenerating ? (
                <span className="flex items-center gap-2">
                  <Loader className="w-4 h-4 animate-spin" />
                  Processing Payment...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Unlock & Generate
                </span>
              )}
            </button>
          </div>
        ) : (
          <button
            onClick={handleGenerateWeek}
            disabled={isGenerating || !brand}
            className="w-full bg-gradient-to-r from-accent to-primary text-white py-3 rounded-md hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center gap-2">
                <Loader className="w-5 h-5 animate-spin" />
                Generating Your Week...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate This Week's Content
              </span>
            )}
          </button>
        )}

        {!brand && (
          <p className="text-center text-yellow-400 mt-2 text-sm">
            Please set up your brand profile in Settings to generate content.
          </p>
        )}
      </div>

      {/* Generated Content */}
      {currentWeekPlan && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">
              Week of {currentWeekPlan.weekStartDate}
            </h2>
            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-md text-sm">
              {currentWeekPlan.status}
            </span>
          </div>

          <WeekPlannerComponent
            weekPlan={currentWeekPlan}
            onUpdatePost={handleUpdatePost}
          />
        </div>
      )}
    </div>
  );
}