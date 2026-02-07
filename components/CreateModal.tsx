
import React, { useState } from 'react';
import { X, Sparkles, Wand2, AlertCircle } from 'lucide-react';
import { GeminiService } from '../services/geminiService';
import { VideoMetadata } from '../types';

interface CreateModalProps {
  onClose: () => void;
  onSuccess: (video: VideoMetadata) => void;
}

const CreateModal: React.FC<CreateModalProps> = ({ onClose, onSuccess }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setStatusMessage("Checking AI Studio key...");

    try {
      const hasKey = await GeminiService.checkApiKey();
      if (!hasKey) {
        await GeminiService.requestApiKey();
        // After opening key selector, we proceed (assume user handled it or will retry)
        // In real use, we might want to check again, but the prompt says assume success
      }

      const videoUrl = await GeminiService.generateVideo(prompt, (msg) => setStatusMessage(msg));
      
      const newVideo: VideoMetadata = {
        id: Date.now().toString(),
        url: videoUrl,
        author: 'ai_creator_me',
        description: `${prompt} #gemini #veo #aivideo`,
        tags: ['gemini', 'veo', 'aivideo'],
        likes: 0,
        comments: 0,
        shares: 0,
        isAiGenerated: true
      };

      onSuccess(newVideo);
    } catch (err: any) {
      console.error(err);
      if (err.message === "API_KEY_EXPIRED") {
        setError("API Key invalid or expired. Please re-select a paid billing key.");
        await GeminiService.requestApiKey();
      } else {
        setError("Something went wrong while dreaming up your video. Try again!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-zinc-900 w-full max-w-lg rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="text-purple-400" />
            Gemini Veo Creator
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-zinc-800 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              What should Gemini visualize for you?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A futuristic cyberpunk city with flying neon taxis in a rainy night..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none h-32"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-3 rounded-lg text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {loading ? (
            <div className="space-y-4">
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                  <Wand2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-purple-400 animate-pulse" />
                </div>
                <p className="mt-4 font-medium text-purple-400 animate-pulse">
                  {statusMessage}
                </p>
                <p className="text-xs text-zinc-500 mt-2 text-center max-w-[250px]">
                  Video generation takes a few minutes. Gemini is rendering your imagination...
                </p>
              </div>
            </div>
          ) : (
            <button
              type="submit"
              disabled={!prompt.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95"
            >
              Generate AI Video
            </button>
          )}

          <div className="text-[10px] text-zinc-600 text-center uppercase tracking-widest">
            Powered by Veo 3.1 & Gemini Pro
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateModal;
