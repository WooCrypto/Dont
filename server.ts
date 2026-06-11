import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini SDK lazily to avoid crashing on boot if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required but missing.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. API Route: Server-side Gemini Image Generation Proxy
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    console.log(`[Server] Generating image with prompt: "${prompt}"`);
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: '16:9'
        }
      }
    });

    let base64Data: string | null = null;
    let textFeedback: string | null = null;

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          base64Data = part.inlineData.data;
        } else if (part.text) {
          textFeedback = part.text;
        }
      }
    }

    if (base64Data) {
      const mimeType = 'image/png';
      const imageUrl = `data:${mimeType};base64,${base64Data}`;
      return res.json({ imageUrl, textFeedback });
    } else {
      console.warn('[Server] No image bytes returned by Gemini model.');
      return res.status(500).json({
        error: 'The model completed successfully but did not return any image data.',
        textFeedback
      });
    }

  } catch (err: any) {
    console.error('[Server Error] Image generation failed:', err);
    // Return a structured error so the client can display the exact issue (e.g. rate limit, invalid key)
    return res.status(500).json({
      error: err.message || 'An unexpected error occurred on the server during generation.',
      details: err.status ? `Status Code: ${err.status}` : undefined
    });
  }
});

// Mock/Static templates in case the user has no API quota or hits 429
app.get('/api/check-key', (req, res) => {
  res.json({
    hasKey: !!process.env.GEMINI_API_KEY,
  });
});

// 2. Vite Middleware Setup
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] running on http://localhost:${PORT}`);
  });
}

setupVite().catch(err => {
  console.error('[Server] Failed to setup Vite middleware:', err);
});
