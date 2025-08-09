import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateWeeklyContent = async (brandProfile, preferences = {}) => {
  const prompt = `
    Generate a complete week's worth of social media content for a brand with this profile:
    
    Brand Voice: ${brandProfile.voiceProfile}
    Industry: ${brandProfile.industry || 'General'}
    Target Audience: ${brandProfile.targetAudience || 'General audience'}
    Content Themes: ${brandProfile.contentThemes || 'Industry insights, tips, behind-the-scenes'}
    
    Create 7 unique post ideas (one for each day of the week) with:
    1. A compelling post concept
    2. Engaging caption (2-3 sentences)
    3. 5-8 relevant hashtags
    4. Media prompt for image/video creation
    5. Platform optimization notes
    
    Ensure variety in post types: educational, entertaining, promotional, behind-the-scenes, user-generated content inspiration, industry insights, and community engagement.
    
    Format as JSON with this structure:
    {
      "posts": [
        {
          "dayOfWeek": "Monday",
          "concept": "...",
          "caption": "...",
          "hashtags": ["#tag1", "#tag2"],
          "mediaPrompt": "...",
          "platformNotes": "..."
        }
      ]
    }
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert social media strategist. Generate engaging, brand-consistent content that drives engagement."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error('Error generating content:', error);
    throw new Error('Failed to generate weekly content');
  }
};

export const optimizeCaption = async (originalCaption, platform, brandVoice) => {
  const prompt = `
    Optimize this social media caption for ${platform}:
    "${originalCaption}"
    
    Brand voice: ${brandVoice}
    
    Platform-specific requirements:
    - Instagram: Visual storytelling, use of emojis, call-to-action
    - Twitter/X: Concise, trending topics, engagement hooks
    - LinkedIn: Professional tone, industry insights, networking
    - TikTok: Trend-aware, casual, hook in first 3 words
    
    Return only the optimized caption without additional explanation.
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 300
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error optimizing caption:', error);
    throw new Error('Failed to optimize caption');
  }
};