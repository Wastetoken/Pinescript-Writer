import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL_CODING, SYSTEM_INSTRUCTION } from '../constants';
import { GenerationResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePineScript = async (prompt: string): Promise<GenerationResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL_CODING,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2, // Low temperature for precise code generation
        maxOutputTokens: 8192, // Allow for long scripts
      },
    });

    const text = response.text || "";
    
    // Clean up markdown code blocks if present to just get the raw code for the editor
    const codeBlockRegex = /```(?:pinescript)?\s*([\s\S]*?)\s*```/i;
    const match = text.match(codeBlockRegex);
    const cleanedCode = match ? match[1] : text;

    return { code: cleanedCode };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return { error: error.message || "Failed to generate script." };
  }
};