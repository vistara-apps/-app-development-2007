import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { useAuthStore } from '../store/authStore';
import { 
  Sparkles, 
  ArrowRight, 
  Check,
  Calendar,
  BarChart3,
  Clock
} from 'lucide-react';

export function Onboarding() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    timezone: 'UTC',
    brandName: '',
    voiceProfile: '',
    industry: '',
    targetAudience: '',
  });
  
  const { isConnected } = useAccount();
  const { login, updateBrand } = useAuthStore();

  const handleComplete = () => {
    const userData = {
      id: `user-${Date.now()}`,
      email: 'user@example.com',
      name: formData.name,
      timezone: formData.timezone,
      planTier: 'free'
    };

    const brandData = {
      id: `brand-${Date.now()}`,
      userId: userData.id,
      name: formData.brandName,
      voiceProfile: formData.voiceProfile,
      industry: formData.industry,
      targetAudience: formData.targetAudience,
      colorPalette: '#3B82F6'
    };

    login(userData);
    updateBrand(brandData);
  };

  const features = [
    {
      icon: Calendar,
      title: 'Weekly Content Generation',
      description: 'AI-powered content planning for a complete week of posts'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track engagement and optimize your content strategy'
    },
    {
      icon: Clock,
      title: 'Smart Scheduling',
      description: 'Auto-schedule posts at optimal times across platforms'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {step === 1 && (
          <div className="text-center">
            <div className="mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-12 h-12 text-accent" />
                <h1 className="text-4xl font-bold">WeekCraft AI</h1>
              </div>
              <p className="text-xl text-gray-400">
                Draft, brand, and schedule a full week of social content in minutes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="card p-6 text-center">
                  <feature.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="card p-8 mb-6">
              <h2 className="text-2xl font-semibold mb-4">Connect Your Wallet</h2>
              <p className="text-gray-400 mb-6">
                Connect your wallet to get started with WeekCraft AI
              </p>
              <div className="flex justify-center">
                <ConnectButton />
              </div>
            </div>

            {isConnected && (
              <button
                onClick={() => setStep(2)}
                className="bg-gradient-to-r from-accent to-primary text-white px-8 py-3 rounded-md hover:opacity-90 transition-opacity font-medium flex items-center gap-2 mx-auto"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="card p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Personal Information</h2>
              <p className="text-gray-400">Tell us a bit about yourself</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your name"
                  className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Timezone
                </label>
                <select
                  value={formData.timezone}
                  onChange={(e) => setFormData(prev => ({ ...prev, timezone: e.target.value }))}
                  className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time</option>
                  <option value="America/Chicago">Central Time</option>
                  <option value="America/Denver">Mountain Time</option>
                  <option value="America/Los_Angeles">Pacific Time</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setStep(3)}
              disabled={!formData.name}
              className="w-full bg-primary text-white py-3 rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center gap-2"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="card p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Brand Setup</h2>
              <p className="text-gray-400">Configure your brand profile for AI content generation</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={formData.brandName}
                  onChange={(e) => setFormData(prev => ({ ...prev, brandName: e.target.value }))}
                  placeholder="Your brand or business name"
                  className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Industry
                </label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                  placeholder="e.g., Technology, Fashion, Food"
                  className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Target Audience
                </label>
                <input
                  type="text"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetAudience: e.target.value }))}
                  placeholder="e.g., Young professionals, Parents, Students"
                  className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Brand Voice & Personality
                </label>
                <textarea
                  value={formData.voiceProfile}
                  onChange={(e) => setFormData(prev => ({ ...prev, voiceProfile: e.target.value }))}
                  placeholder="Describe your brand's personality (e.g., friendly and approachable, professional and authoritative, quirky and creative)"
                  rows={3}
                  className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none resize-none"
                />
              </div>
            </div>

            <button
              onClick={handleComplete}
              disabled={!formData.brandName || !formData.voiceProfile}
              className="w-full bg-gradient-to-r from-accent to-primary text-white py-3 rounded-md hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center gap-2"
            >
              Complete Setup
              <Check className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}