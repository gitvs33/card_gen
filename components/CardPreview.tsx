
import React, { forwardRef } from 'react';

interface CardPreviewProps {
  topic: string;
  tweetText: string;
  profileLogo: string | null;
  postImage: string | null;
  BadgeIcon: React.FC | null;
}

export const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(({ topic, tweetText, profileLogo, postImage, BadgeIcon }, ref) => {
  return (
    <div ref={ref} className="bg-dark-card border border-dark-border rounded-2xl p-4 max-w-xl mx-auto font-sans shadow-lg text-dark-text">
      <div className="flex flex-col space-y-3">
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-dark-bg flex-shrink-0">
              {profileLogo ? (
                <img src={profileLogo} alt="Profile Logo" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-twitter-blue flex items-center justify-center text-white text-2xl font-bold">
                  {topic.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base">{topic || 'Topic'}</span>
                {BadgeIcon && (
                  <div className="w-5 h-5 text-twitter-blue">
                    <BadgeIcon />
                  </div>
                )}
              </div>
              <span className="text-sm text-dark-text-secondary">@{topic.replace(/\s+/g, '') || 'topic'}</span>
            </div>
          </div>
        </div>

        <div className="whitespace-pre-wrap text-[15px] leading-snug">
          {tweetText || "Your tweet content will appear here..."}
        </div>

        {postImage && (
          <div className="rounded-2xl border border-dark-border overflow-hidden">
            <img src={postImage} alt="Post content" className="w-full h-auto object-cover" />
          </div>
        )}
      </div>
    </div>
  );
});
