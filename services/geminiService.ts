
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  // Always use a fresh instance to ensure the most up-to-date API key is utilized
  private static getAI() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  static async checkApiKey(): Promise<boolean> {
    if (typeof window.aistudio?.hasSelectedApiKey === 'function') {
      return await window.aistudio.hasSelectedApiKey();
    }
    return !!process.env.API_KEY;
  }

  static async requestApiKey(): Promise<void> {
    if (typeof window.aistudio?.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
    }
  }

  static async generateVideo(prompt: string, onProgress?: (msg: string) => void) {
    // Create a new GoogleGenAI instance right before the API call as per guidelines
    const ai = this.getAI();
    
    onProgress?.("Initiating Veo engine...");
    
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: '9:16'
      }
    });

    onProgress?.("Rendering neural pixels...");

    while (!operation.done) {
      // Poll for operation completion every 8 seconds
      await new Promise(resolve => setTimeout(resolve, 8000));
      try {
        operation = await ai.operations.getVideosOperation({ operation: operation });
        onProgress?.("Assembling video frames...");
      } catch (e: any) {
        // Handle potential API key expiration or removal during the long-running operation
        if (e.message?.includes("Requested entity was not found")) {
           throw new Error("API_KEY_EXPIRED");
        }
        throw e;
      }
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Video generation failed");

    // Fetch the MP4 bytes using the API key for authentication
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }
}
