
import React from 'react';
import { FileUpload } from './FileUpload';
import { ImageIcon, TechIcon, GreenIcon, InnovationIcon } from './icons';

export type BadgeType = 'tech' | 'green' | 'innovation' | null;

const badgeOptions: { id: NonNullable<BadgeType>; Icon: React.FC; label: string }[] = [
  { id: 'tech', Icon: TechIcon, label: 'Tech' },
  { id: 'green', Icon: GreenIcon, label: 'Green' },
  { id: 'innovation', Icon: InnovationIcon, label: 'Innovation' },
];

interface InputPanelProps {
  topic: string;
  setTopic: (topic: string) => void;
  tweetText: string;
  setTweetText: (text: string) => void;
  setProfileLogo: (logo: string | null) => void;
  setPostImage: (image: string | null) => void;
  profileLogo: string | null;
  postImage: string | null;
  selectedBadge: BadgeType;
  setSelectedBadge: (badge: BadgeType) => void;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  topic,
  setTopic,
  tweetText,
  setTweetText,
  setProfileLogo,
  setPostImage,
  profileLogo,
  postImage,
  selectedBadge,
  setSelectedBadge,
}) => {
  return (
    <div className="bg-dark-card border border-dark-border rounded-2xl p-6 space-y-6">
      <h2 className="text-2xl font-semibold text-center text-dark-text">Customize Your Card</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FileUpload id="profile-logo-upload" onFileSelect={setProfileLogo}>
          <div className="w-full h-full flex flex-col items-center justify-center text-dark-text-secondary border-2 border-dashed border-dark-border rounded-lg p-4 cursor-pointer hover:bg-gray-700/50 transition-colors">
            {profileLogo ? <img src={profileLogo} alt="Profile preview" className="w-16 h-16 rounded-full object-cover"/> : <div className="w-16 h-16 rounded-full bg-dark-bg"/>}
            <span className="mt-2 text-sm font-semibold">Upload Profile Logo</span>
          </div>
        </FileUpload>
        <FileUpload id="post-image-upload" onFileSelect={setPostImage}>
          <div className="w-full h-full flex flex-col items-center justify-center text-dark-text-secondary border-2 border-dashed border-dark-border rounded-lg p-4 cursor-pointer hover:bg-gray-700/50 transition-colors">
            {postImage ? <img src={postImage} alt="Post preview" className="w-24 h-16 rounded-md object-cover"/> : <div className="w-10 h-10"><ImageIcon/></div>}
            <span className="mt-2 text-sm font-semibold">Upload Post Image</span>
          </div>
        </FileUpload>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark-text-secondary mb-2">
          Category Badge
        </label>
        <div className="flex items-center justify-around gap-2 sm:gap-4">
          {badgeOptions.map(({ id, Icon, label }) => (
            <button
              key={id}
              onClick={() => setSelectedBadge(selectedBadge === id ? null : id)}
              title={label}
              type="button"
              aria-pressed={selectedBadge === id}
              className={`flex-1 flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all duration-200 ${
                selectedBadge === id 
                  ? 'border-twitter-blue bg-twitter-blue/20 text-twitter-blue' 
                  : 'border-dark-border hover:border-dark-text-secondary text-dark-text-secondary'
              }`}
            >
              <div className="w-8 h-8"><Icon /></div>
              <span className="text-xs mt-1 font-semibold">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-dark-text-secondary mb-1">
          Topic / Name
        </label>
        <input
          id="topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., Cool Tech"
          className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text focus:ring-2 focus:ring-twitter-blue focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="tweet-text" className="block text-sm font-medium text-dark-text-secondary mb-1">
          Tweet Content
        </label>
        <textarea
          id="tweet-text"
          value={tweetText}
          onChange={(e) => setTweetText(e.target.value)}
          rows={5}
          placeholder="What's happening?"
          className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text focus:ring-2 focus:ring-twitter-blue focus:outline-none transition-colors"
        />
      </div>
    </div>
  );
};
