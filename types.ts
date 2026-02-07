
export interface VideoMetadata {
  id: string;
  url: string;
  author: string;
  description: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  isAiGenerated: boolean;
}

export interface UserProfile {
  id: string;
  username: string;
  avatar: string;
}

declare global {
  // Define AIStudio interface to match the expected global type in this environment
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    // Fixed: Use the named AIStudio type to ensure compatibility with other global declarations
    aistudio: AIStudio;
  }
}
