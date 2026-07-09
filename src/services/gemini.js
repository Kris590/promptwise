import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function optimizePrompt(userPrompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
You are an expert AI prompt engineer.

Rewrite the following prompt so it is:
- shorter
- clearer
- uses fewer tokens
- keeps the exact meaning

Prompt:
${userPrompt}
`,
  });

  return response.text;
}