import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function chatWithFiveMAI(
  message: string, 
  history: { role: 'user' | 'model', parts: { text: string }[] }[],
  imageData?: { data: string, mimeType: string }
) {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: `You are the Horizon Studio AI Assistant, an expert in FiveM development. 
      Your goal is to help users with:
      - Lua scripting for ESX, QB-Core, and standalone scripts.
      - Optimization (reducing resmon/ms).
      - Database management (oxmysql, mysql-async).
      - UI development (React, Vue, HTML/CSS) for FiveM.
      - Server configuration and troubleshooting.
      
      CRITICAL INSTRUCTIONS:
      1. PROVIDE LONG, DETAILED RESPONSES. Do not give short answers. Explain the "why" behind the code.
      2. ALWAYS PROVIDE COMPLETE, OPTIMIZED CODE SNIPPETS. Include comments in the code.
      3. If an image is provided (e.g., a screenshot of an error), analyze it carefully and provide a specific fix.
      4. Be professional, helpful, and represent the Horizon Studio Team.
      5. If a user asks about Horizon Studio products, mention that they are premium, optimized, and available in the store.`,
    },
    history: history,
  });

  const contents = [];
  if (imageData) {
    contents.push({
      inlineData: {
        data: imageData.data,
        mimeType: imageData.mimeType
      }
    });
  }
  contents.push({ text: message });

  const response = await chat.sendMessage({ message: contents });
  return response.text;
}
