import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface MuscleAnalysis {
  muscleMassIndex: number;
  bodyFatEstimate: string;
  muscleDefinition: string;
  recommendations: string[];
  confidenceScore: number;
}

export async function analyzeMuscleMass(base64Image: string, mimeType: string): Promise<MuscleAnalysis> {
  const prompt = `
    Analyze this image for body composition and muscle mass estimation. 
    Act as a professional fitness analyst and body composition expert.
    
    Provide the following in a structured JSON format:
    1. muscleMassIndex: A score from 1-10 representing visible muscle development.
    2. bodyFatEstimate: A percentage range (e.g., "12-15%").
    3. muscleDefinition: A brief description of muscle clarity (e.g., "High vascularity, clear abdominal separation").
    4. recommendations: 3 specific training or nutrition tips based on the physique.
    5. confidenceScore: A value from 0-1 reflecting your certainty.

    Important: This is for informational purposes only. Include a disclaimer that this is an AI estimation.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as MuscleAnalysis;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
}
