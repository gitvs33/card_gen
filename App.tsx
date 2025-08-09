
import React, { useState, useRef, useCallback } from 'react';
import { CardPreview } from './components/CardPreview';
import { InputPanel, type BadgeType } from './components/InputPanel';
import { DownloadIcon, PixelHeartIcon, TechIcon, GreenIcon, InnovationIcon } from './components/icons';
import './types';

const badgeIcons: { [key in NonNullable<BadgeType>]: React.FC } = {
  tech: TechIcon,
  green: GreenIcon,
  innovation: InnovationIcon,
};

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('Tech Innovations');
  const [tweetText, setTweetText] = useState<string>("Just built this awesome Card Generator with React & Tailwind CSS! You can customize everything and download it as a PNG. Check it out! #React #WebDev");
  const [profileLogo, setProfileLogo] = useState<string | null>(null);
  const [postImage, setPostImage] = useState<string | null>('https://picsum.photos/600/400');
  const [selectedBadge, setSelectedBadge] = useState<BadgeType>('tech');
  
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = useCallback(async () => {
    if (!cardRef.current || !window.html2canvas) {
        alert("Card element not found or html2canvas not loaded.");
        return;
    };

    try {
        const canvas = await window.html2canvas(cardRef.current, {
            useCORS: true,
            backgroundColor: '#192734', // Match card background for consistency
            scale: 2, // Increase resolution
        });
        const link = document.createElement('a');
        link.download = `card-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("Error generating image:", error);
        alert("Sorry, there was an error generating the image.");
    }
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text font-sans p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <div className="flex items-center justify-center gap-4">
            <div className="w-10 h-10 text-white"><PixelHeartIcon /></div>
            <h1 className="text-3xl sm:text-4xl font-bold text-dark-text">Card Generator</h1>
        </div>
        <p className="text-dark-text-secondary mt-2">Create and share custom content cards instantly.</p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <div className="lg:order-2 flex flex-col items-center justify-center">
            <h2 className="text-2xl font-semibold mb-4 text-center">Live Preview</h2>
            <div className="w-full max-w-xl">
                 <CardPreview
                    ref={cardRef}
                    topic={topic}
                    tweetText={tweetText}
                    profileLogo={profileLogo}
                    postImage={postImage}
                    BadgeIcon={selectedBadge ? badgeIcons[selectedBadge] : null}
                />
            </div>
        </div>

        <div className="lg:order-1">
             <InputPanel
                topic={topic}
                setTopic={setTopic}
                tweetText={tweetText}
                setTweetText={setTweetText}
                setProfileLogo={setProfileLogo}
                setPostImage={setPostImage}
                profileLogo={profileLogo}
                postImage={postImage}
                selectedBadge={selectedBadge}
                setSelectedBadge={setSelectedBadge}
            />
            <button
                onClick={handleDownload}
                className="w-full mt-6 bg-twitter-blue hover:bg-sky-500 text-white font-bold py-3 px-4 rounded-full transition-colors duration-300 flex items-center justify-center gap-2 text-lg"
            >
                <div className="w-6 h-6"><DownloadIcon /></div>
                Download as PNG
            </button>
        </div>
      </main>
    </div>
  );
};

export default App;
