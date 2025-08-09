import React, { useState } from 'react';
import { Send, Hash, Image, Clock } from 'lucide-react';

export function PostComposer({ variant = 'rich', onSubmit, platforms = [] }) {
  const [content, setContent] = useState({
    caption: '',
    hashtags: '',
    mediaPrompt: '',
    scheduledTime: '',
    selectedPlatforms: platforms.slice(0, 1)
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const hashtags = content.hashtags
      .split(' ')
      .filter(tag => tag.trim())
      .map(tag => tag.startsWith('#') ? tag : `#${tag}`);
    
    onSubmit({
      ...content,
      hashtags
    });
    
    // Reset form
    setContent({
      caption: '',
      hashtags: '',
      mediaPrompt: '',
      scheduledTime: '',
      selectedPlatforms: platforms.slice(0, 1)
    });
  };

  if (variant === 'minimal') {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={content.caption}
          onChange={(e) => setContent(prev => ({ ...prev, caption: e.target.value }))}
          placeholder="What's happening?"
          rows={3}
          className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none resize-none"
        />
        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          Post Now
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Caption
        </label>
        <textarea
          value={content.caption}
          onChange={(e) => setContent(prev => ({ ...prev, caption: e.target.value }))}
          placeholder="Write your post caption..."
          rows={4}
          className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none resize-none"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
          <Hash className="w-4 h-4" />
          Hashtags
        </label>
        <input
          type="text"
          value={content.hashtags}
          onChange={(e) => setContent(prev => ({ ...prev, hashtags: e.target.value }))}
          placeholder="#marketing #socialmedia #content"
          className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
          <Image className="w-4 h-4" />
          Media Prompt
        </label>
        <textarea
          value={content.mediaPrompt}
          onChange={(e) => setContent(prev => ({ ...prev, mediaPrompt: e.target.value }))}
          placeholder="Describe the image or video you want to create..."
          rows={2}
          className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none resize-none"
        />
      </div>

      {platforms.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Platforms
          </label>
          <div className="flex flex-wrap gap-2">
            {platforms.map(platform => (
              <label key={platform} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={content.selectedPlatforms.includes(platform)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setContent(prev => ({
                        ...prev,
                        selectedPlatforms: [...prev.selectedPlatforms, platform]
                      }));
                    } else {
                      setContent(prev => ({
                        ...prev,
                        selectedPlatforms: prev.selectedPlatforms.filter(p => p !== platform)
                      }));
                    }
                  }}
                  className="rounded"
                />
                <span className="text-sm capitalize">{platform}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Schedule (Optional)
        </label>
        <input
          type="datetime-local"
          value={content.scheduledTime}
          onChange={(e) => setContent(prev => ({ ...prev, scheduledTime: e.target.value }))}
          className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-white py-3 rounded-md hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        {content.scheduledTime ? 'Schedule Post' : 'Post Now'}
      </button>
    </form>
  );
}