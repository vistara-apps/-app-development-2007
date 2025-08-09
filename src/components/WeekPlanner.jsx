import React, { useState } from 'react';
import { Calendar, Clock, Hash, Image, Edit3, Save, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const daysOfWeek = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
];

export function WeekPlanner({ variant = 'expanded', weekPlan, onUpdatePost }) {
  const [editingPost, setEditingPost] = useState(null);
  const [editedContent, setEditedContent] = useState({});

  const handleEdit = (post) => {
    setEditingPost(post.id);
    setEditedContent({
      concept: post.concept,
      caption: post.caption,
      hashtags: post.hashtags.join(' '),
      mediaPrompt: post.mediaPrompt
    });
  };

  const handleSave = (postId) => {
    const hashtags = editedContent.hashtags
      .split(' ')
      .filter(tag => tag.trim())
      .map(tag => tag.startsWith('#') ? tag : `#${tag}`);
    
    onUpdatePost(postId, {
      ...editedContent,
      hashtags
    });
    
    setEditingPost(null);
    setEditedContent({});
  };

  const handleCancel = () => {
    setEditingPost(null);
    setEditedContent({});
  };

  if (!weekPlan || !weekPlan.posts) {
    return (
      <div className="text-center py-12">
        <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-400">No week plan available. Generate your first week!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {daysOfWeek.map((day, index) => {
        const post = weekPlan.posts.find(p => p.dayOfWeek === day);
        if (!post) return null;

        const isEditing = editingPost === post.id;

        return (
          <motion.div
            key={day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-primary/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{day}</h3>
                  <p className="text-sm text-gray-400">Day {index + 1}</p>
                </div>
              </div>
              
              <button
                onClick={() => isEditing ? handleSave(post.id) : handleEdit(post)}
                className="flex items-center gap-2 px-3 py-1 rounded-md bg-accent/20 text-accent hover:bg-accent/30 transition-colors"
              >
                {isEditing ? (
                  <>
                    <Save className="w-4 h-4" />
                    Save
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4" />
                    Edit
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">
                    Post Concept
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedContent.concept}
                      onChange={(e) => setEditedContent(prev => ({ ...prev, concept: e.target.value }))}
                      className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                    />
                  ) : (
                    <p className="text-gray-200">{post.concept}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">
                    Caption
                  </label>
                  {isEditing ? (
                    <textarea
                      value={editedContent.caption}
                      onChange={(e) => setEditedContent(prev => ({ ...prev, caption: e.target.value }))}
                      rows={3}
                      className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                    />
                  ) : (
                    <p className="text-gray-200">{post.caption}</p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    Hashtags
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedContent.hashtags}
                      onChange={(e) => setEditedContent(prev => ({ ...prev, hashtags: e.target.value }))}
                      placeholder="#hashtag1 #hashtag2"
                      className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {post.hashtags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-accent/20 text-accent rounded-md text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block flex items-center gap-2">
                    <Image className="w-4 h-4" />
                    Media Prompt
                  </label>
                  {isEditing ? (
                    <textarea
                      value={editedContent.mediaPrompt}
                      onChange={(e) => setEditedContent(prev => ({ ...prev, mediaPrompt: e.target.value }))}
                      rows={2}
                      className="w-full p-3 rounded-md bg-surface border border-gray-600 focus:border-primary focus:outline-none"
                    />
                  ) : (
                    <p className="text-gray-400 text-sm">{post.mediaPrompt}</p>
                  )}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {isEditing && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 flex justify-end gap-2 border-t border-gray-700 pt-4"
                >
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-4 py-2 rounded-md border border-gray-600 text-gray-300 hover:bg-surface transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSave(post.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-white hover:bg-primary/90 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}