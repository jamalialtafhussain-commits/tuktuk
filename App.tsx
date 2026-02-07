
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import VideoFeed from './components/VideoFeed';
import BottomNav from './components/BottomNav';
import CreateModal from './components/CreateModal';
import { VideoMetadata } from './types';

// Initial Mock Data
const INITIAL_VIDEOS: VideoMetadata[] = [
  {
    id: '1',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-33433-large.mp4',
    author: 'neon_vibe',
    description: 'Neon dreams in the city lights ✨ #cyberpunk #neon',
    tags: ['cyberpunk', 'neon'],
    likes: 12400,
    comments: 450,
    shares: 890,
    isAiGenerated: false
  },
  {
    id: '2',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-mysterious-woman-walking-in-the-fog-42240-large.mp4',
    author: 'mystery_walker',
    description: 'Walking through the mist... where am I? 🌫️ #mist #vibes',
    tags: ['mist', 'vibes'],
    likes: 8900,
    comments: 210,
    shares: 120,
    isAiGenerated: false
  },
  {
    id: '3',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4',
    author: 'nature_seeker',
    description: 'Morning meditation by the stream 🌿 #nature #calm',
    tags: ['nature', 'calm'],
    likes: 15600,
    comments: 890,
    shares: 430,
    isAiGenerated: false
  }
];

const App: React.FC = () => {
  const [videos, setVideos] = useState<VideoMetadata[]>(INITIAL_VIDEOS);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleNewVideo = (newVideo: VideoMetadata) => {
    setVideos(prev => [newVideo, ...prev]);
    setIsCreateOpen(false);
  };

  return (
    <Router>
      <div className="relative w-full h-screen bg-black overflow-hidden flex flex-col md:flex-row">
        {/* Mobile Feed */}
        <main className="flex-1 relative overflow-hidden">
          <Routes>
            <Route path="/" element={<VideoFeed videos={videos} />} />
            <Route path="/trending" element={<VideoFeed videos={videos.slice().reverse()} />} />
            <Route path="/ai" element={<VideoFeed videos={videos.filter(v => v.isAiGenerated)} />} />
          </Routes>
        </main>

        <BottomNav onCreateClick={() => setIsCreateOpen(true)} />

        {isCreateOpen && (
          <CreateModal 
            onClose={() => setIsCreateOpen(false)} 
            onSuccess={handleNewVideo} 
          />
        )}
      </div>
    </Router>
  );
};

export default App;
