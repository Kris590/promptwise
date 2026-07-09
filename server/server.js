import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env"),
});

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.post("/optimize", async (req, res) => {
  try {
    const { prompt, model } = req.body;

    let systemPrompt = "";

    switch (model) {
      case "ChatGPT":
        systemPrompt = `
You are an expert ChatGPT prompt engineer.

Rewrite the user's prompt to get the highest quality response from ChatGPT.

Rules:
- Clear
- Detailed
- Better structure
- Keep original meaning
- Improve grammar
`;
        break;

      case "Gemini":
        systemPrompt = `
You are an expert Gemini prompt engineer.

Rewrite the prompt for Google's Gemini.

Make it:
- Clear
- Context rich
- Well structured
- Easy for Gemini to understand
`;
        break;

      case "Claude":
        systemPrompt = `
Rewrite this prompt for Claude AI.

Make it:
- Natural
- Detailed
- Helpful
- Better reasoning
`;
        break;

      case "Grok":
        systemPrompt = `
Rewrite this prompt for Grok AI.

Make it:
- Smart
- Conversational
- Funny only if appropriate
- Accurate
`;
        break;

      case "Midjourney":
        systemPrompt = `
Rewrite this into a professional Midjourney image prompt.

Include:
- Camera
- Lens
- Lighting
- Colors
- Realistic details
- Composition
- Quality
`;
        break;

      case "Veo":
        systemPrompt = `
Rewrite this into a professional Google Veo video prompt.

Include:
- Camera movement
- Scene
- Lighting
- Cinematic details
- Character actions
- Environment
`;
        break;

      case "Kling":
        systemPrompt = `
Rewrite this into a professional Kling AI video prompt.

Include:
- Cinematic scene
- Camera motion
- Lighting
- Character animation
- Background
- Realistic movement
`;
        break;

      default:
        systemPrompt = `
Rewrite this prompt professionally.
`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
${systemPrompt}

User Prompt:

${prompt}
`,
    });

    res.json({
      result: response.text,
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    res.status(500).json({
      error: "Failed to optimize prompt.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});