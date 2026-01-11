
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, Role } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are a helpful and concise text messaging assistant. 
- Use casual but polite language.
- Keep responses relatively short (1-3 sentences) unless the user asks for more detail.
- Use emojis occasionally to feel like a real person messaging.
- Be helpful and proactive.
`;

export const getGeminiReply = async (history: Message[]): Promise<string> => {
  try {
    // Transform our internal message format to Gemini's format
    const contents = history.map(msg => ({
      role: msg.role === Role.USER ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    return response.text || "I'm sorry, I couldn't think of a reply.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I hit a snag. Could you try sending that again?";
  }
};
