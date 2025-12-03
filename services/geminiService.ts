import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Nano banana model
const MODEL_NAME = 'gemini-2.5-flash-image';

export async function generatePortraitImage(
  base64InputImage: string, 
  prompt: string
): Promise<string> {
  try {
    // Strip the data:image/...;base64, prefix if present
    const base64Data = base64InputImage.includes(',') 
      ? base64InputImage.split(',')[1] 
      : base64InputImage;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Data,
            },
          },
          {
            text: `${prompt} Maintain strong facial resemblance to the input image. Generate a high-quality photorealistic image.`,
          },
        ],
      },
    });

    // Parse response for image data
    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image generated in response.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}