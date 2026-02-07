
import React from 'react';
import VideoCard from './VideoCard';
import { VideoMetadata } from '../types';

interface VideoFeedProps {
  videos: VideoMetadata[];
}

const VideoFeed: React.FC<VideoFeedProps> = ({ videos }) => {
  return (
    <div className="snap-container no-scrollbar w-full">
      {videos.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-gray-500">
          <p className="text-xl">No videos here yet.</p>
          <p className="text-sm">Be the first to create an AI video!</p>
        </div>
      ) : (
        videos.map((video) => (
          <div key={video.id} className="snap-item relative bg-black">
            <VideoCard video={video} />
          </div>
        ))
      )}
    </div>
  );
};

export default VideoFeed;
