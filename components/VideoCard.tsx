
import React, { useRef, useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Music, User, Sparkles } from 'lucide-react';
import { VideoMetadata } from '../types';

interface VideoCardProps {
  video: VideoMetadata;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.6,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
          setIsPlaying(true);
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, options);
    if (videoRef.current) observer.observe(videoRef.current);

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Video Element */}
      <video
        ref={videoRef}
        src={video.url}
        className="w-full h-full object-cover cursor-pointer"
        loop
        playsInline
        onClick={togglePlay}
      />

      {/* Play/Pause Overlay Icon (visible briefly) */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50">
           <div className="w-16 h-16 bg-black/40 rounded-full flex items-center justify-center">
             <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2"></div>
           </div>
        </div>
      )}

      {/* Interaction Sidebar */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6 z-10">
        <div className="relative mb-2">
          <div className="w-12 h-12 bg-gray-700 rounded-full border-2 border-white flex items-center justify-center overflow-hidden">
            <User className="text-white w-6 h-6" />
          </div>
          <button className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-red-500 rounded-full w-5 h-5 flex items-center justify-center text-white font-bold text-xs">
            +
          </button>
        </div>

        <div className="flex flex-col items-center">
          <button 
            onClick={() => setLiked(!liked)}
            className={`transition-colors duration-200 ${liked ? 'text-red-500' : 'text-white'}`}
          >
            <Heart className={`w-8 h-8 ${liked ? 'fill-current' : ''}`} />
          </button>
          <span className="text-xs font-semibold mt-1">{video.likes + (liked ? 1 : 0)}</span>
        </div>

        <div className="flex flex-col items-center">
          <button className="text-white">
            <MessageCircle className="w-8 h-8" />
          </button>
          <span className="text-xs font-semibold mt-1">{video.comments}</span>
        </div>

        <div className="flex flex-col items-center">
          <button className="text-white">
            <Share2 className="w-8 h-8" />
          </button>
          <span className="text-xs font-semibold mt-1">{video.shares}</span>
        </div>

        <div className="animate-spin-slow">
           <div className="w-10 h-10 bg-gradient-to-tr from-gray-800 to-gray-600 rounded-full border-4 border-gray-900 flex items-center justify-center">
              <Music className="w-4 h-4 text-white" />
           </div>
        </div>
      </div>

      {/* Bottom Info Overlay */}
      <div className="absolute left-4 bottom-24 right-20 z-10 space-y-3">
        <div className="flex items-center space-x-2">
          <h3 className="font-bold text-base">@{video.author}</h3>
          {video.isAiGenerated && (
            <span className="bg-purple-600/80 text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider font-black">
              <Sparkles className="w-2.5 h-2.5" /> Gemini AI
            </span>
          )}
        </div>
        <p className="text-sm line-clamp-2">
          {video.description}
        </p>
        <div className="flex items-center space-x-2">
          <Music className="w-4 h-4" />
          <div className="overflow-hidden whitespace-nowrap w-48">
            <p className="text-sm animate-marquee">
              Original sound - {video.author} • Gemini Generated Audio
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 8s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default VideoCard;
