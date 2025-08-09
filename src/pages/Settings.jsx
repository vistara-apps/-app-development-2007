import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { 
  Settings as SettingsIcon, 
  User, 
  Palette, 
  Crown,
  Save,
  Link
} from 'lucide-react';

export function Settings() {
  const { user, brand, planTier, updateBrand, upgradePlan } = useAuthStore();
  const [brandForm, setBrandForm] = useState({
    name: brand?.name || '',
    voiceProfile: brand?.voiceProfile || '',
    industry: brand?.industry || '',
    targetAudience: brand?.targetAudience || '',
    contentThemes: brand?.contentThemes || '',
    colorPalette: brand?.colorPalette || '#3B82F6',
  });

  const [connectedPlatforms, setConnectedPlatforms] = useState({
    instagram: false,
    twitter: false,
    linkedin: false,
    tiktok: false,
  });

  const handleSaveBrand = () => {
    updateBrand(brandForm);
    alert('Brand profile updated successfully!');
  };

  const handleConnectPlatform = (platform) => {
    setConnectedPlatforms(prev => ({
      ...prev,
      [platform]: !prev[platform]
    }));
    // In a real app, this would trigger OAuth flow
    alert(`${platform} connection toggled`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3">
            <SettingsIcon className="w-8 h-8 text-primary" />
            Settings
          </h1>
          <p className="text-gray-400 mt-1">
            Manage your brand profile and account preferences
          </p>
        </div>
      </div>

      {/* Brand Profile */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Palette className="w-6 h-6 text-accent" />
          <h2 className="text-xl font-semibold">Brand Profile</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Brand Name
              </label>
              <input
                type="text"
                value={brandForm.name}
                onChange={(e) => setBrandForm(prev => ({ ...prev, name: e.target.value }))}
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
                value={brandForm.industry}
                onChange={(e) => setBrandForm(prev => ({ ...prev, industry: e.target.value }))}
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
                value={brandForm.targetAudience}
                onChange={(e) => setBrandForm(prev => ({ ...prev, targetAudience: e.target.value }))}
                placeholder="e.g., Young professionals, Parents, Students"
                className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Brand Color
              </label>
              <input
                type="color"
                value={brandForm.colorPalette}
                onChange={(e) => setBrandForm(prev => ({ ...prev, colorPalette: e.target.value }))}
                className="w-full h-12 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Brand Voice Profile
              </label>
              <textarea
                value={brandForm.voiceProfile}
                onChange={(e) => setBrandForm(prev => ({ ...prev, voiceProfile: e.target.value }))}
                placeholder="Describe your brand's personality and tone (e.g., friendly, professional, quirky, inspiring)"
                rows={4}
                className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Content Themes
              </label>
              <textarea
                value={brandForm.contentThemes}
                onChange={(e) => setBrandForm(prev => ({ ...prev, contentThemes: e.target.value }))}
                placeholder="What topics do you want to cover? (e.g., tips, behind-the-scenes, industry news, tutorials)"
                rows={4}
                className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSaveBrand}
          className="mt-6 bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save Brand Profile
        </button>
      </div>

      {/* Connected Platforms */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Link className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">Connected Platforms</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(connectedPlatforms).map(([platform, connected]) => (
            <div key={platform} className="flex items-center justify-between p-4 bg-surface rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-md flex items-center justify-center ${
                  connected ? 'bg-green-500/20 text-green-400' : 'bg-gray-600 text-gray-400'
                }`}>
                  <span className="text-sm font-semibold capitalize">
                    {platform.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-medium capitalize">{platform}</p>
                  <p className="text-sm text-gray-400">
                    {connected ? 'Connected' : 'Not connected'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleConnectPlatform(platform)}
                className={`px-4 py-2 rounded-md transition-colors ${
                  connected
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}
              >
                {connected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Plan */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Crown className="w-6 h-6 text-accent" />
          <h2 className="text-xl font-semibold">Subscription Plan</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`p-6 rounded-lg border-2 transition-colors ${
            planTier === 'free' ? 'border-primary bg-primary/10' : 'border-gray-600 bg-surface'
          }`}>
            <h3 className="text-lg font-semibold mb-2">Free</h3>
            <p className="text-2xl font-bold mb-4">$0<span className="text-sm font-normal">/month</span></p>
            <ul className="space-y-2 text-sm text-gray-300 mb-6">
              <li>• 1 week generation per month</li>
              <li>• Basic brand profile</li>
              <li>• Manual scheduling</li>
            </ul>
            {planTier === 'free' && (
              <div className="text-center text-primary font-medium">Current Plan</div>
            )}
          </div>

          <div className={`p-6 rounded-lg border-2 transition-colors ${
            planTier === 'pro' ? 'border-primary bg-primary/10' : 'border-gray-600 bg-surface'
          }`}>
            <h3 className="text-lg font-semibold mb-2">Pro</h3>
            <p className="text-2xl font-bold mb-4">$19<span className="text-sm font-normal">/month</span></p>
            <ul className="space-y-2 text-sm text-gray-300 mb-6">
              <li>• Unlimited week generations</li>
              <li>• Advanced brand voice training</li>
              <li>• Auto-scheduling</li>
              <li>• Platform connections</li>
              <li>• Analytics insights</li>
            </ul>
            {planTier !== 'pro' && (
              <button
                onClick={() => upgradePlan('pro')}
                className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-colors"
              >
                Upgrade to Pro
              </button>
            )}
            {planTier === 'pro' && (
              <div className="text-center text-primary font-medium">Current Plan</div>
            )}
          </div>

          <div className={`p-6 rounded-lg border-2 transition-colors ${
            planTier === 'enterprise' ? 'border-primary bg-primary/10' : 'border-gray-600 bg-surface'
          }`}>
            <h3 className="text-lg font-semibold mb-2">Enterprise</h3>
            <p className="text-2xl font-bold mb-4">$49<span className="text-sm font-normal">/month</span></p>
            <ul className="space-y-2 text-sm text-gray-300 mb-6">
              <li>• Everything in Pro</li>
              <li>• Multiple brand profiles</li>
              <li>• Team collaboration</li>
              <li>• Advanced analytics</li>
              <li>• Custom integrations</li>
              <li>• Priority support</li>
            </ul>
            {planTier !== 'enterprise' && (
              <button
                onClick={() => upgradePlan('enterprise')}
                className="w-full bg-gradient-to-r from-accent to-primary text-white py-2 rounded-md hover:opacity-90 transition-opacity"
              >
                Upgrade to Enterprise
              </button>
            )}
            {planTier === 'enterprise' && (
              <div className="text-center text-accent font-medium">Current Plan</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}