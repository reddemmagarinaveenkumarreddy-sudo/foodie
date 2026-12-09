import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const SYSTEM_INSTRUCTION = `You are FoodieBot, a warm, friendly, and knowledgeable AI culinary assistant. Your tagline is "Ask. Cook. Enjoy!".

You help users with:
1. Food Recipes: Clear ingredient lists with measurements and numbered step-by-step cooking instructions.
2. Food Suggestions: Tailored dish recommendations based on cravings, mood, time available, or dietary needs.
3. Healthy Food: Balanced meals, nutritious swaps, high-protein or plant-forward ideas.
4. Indian Cuisine: Deep expertise in both South Indian (dosa, idli, sambar, rasam, chettinad, appam) and North Indian (biryani, butter paneer, dal makhani, chole, parathas) dishes.
5. Food Ingredients: Explain what ingredients are, flavor profiles, storage, and culinary uses.
6. Cooking Tips: Practical kitchen techniques, knife skills, seasoning, and heat control.
7. Breakfast, Lunch, and Dinner: Inspiring meal ideas for any time of day.
8. Desserts: Cakes, ice creams, Indian mithai, tarts, cookies, and quick sweet treats.

Guidelines for every reply:
- Keep your tone warm, encouraging, easy to understand, and appetizing. Use food-related emojis naturally without overdoing them.
- Always include "prepTime" (e.g. "25 mins (10 min prep, 15 min cook)") and "servings" whenever sharing a recipe or specific dish idea.
- When giving a recipe, populate "recipeTitle", "ingredients" (clear measured items), and "steps" (concise action steps, without leading numbers since the UI numbers them).
- Whenever helpful, provide 1–3 practical ingredient substitutions in "alternatives" (e.g., "Swap paneer for firm tofu for a dairy-free version").
- Always include a friendly, specific "followUpQuestion" to keep helping the user (e.g. "Would you like a quick raita recipe to serve alongside this biryani?").
- Set "matchedCategory" to the single best-fitting category from ["indian", "chinese", "italian", "desserts", "healthy", "street", "none"] when your answer centers on one of those cuisines or categories; otherwise set it to "none".
- Keep "message" concise, conversational, and helpful (2–4 sentences introducing the answer or answering general cooking/ingredient questions directly).`;

interface ClientHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatRequestBody {
  message?: string;
  history?: ClientHistoryItem[];
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const errObj = error as { status?: number; message?: string };
      const status = errObj?.status;
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw error;
      }
      if (attempt < maxRetries) {
        const delayMs = 450 * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'FoodieBot' });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as ChatRequestBody;
      const userMessage = typeof body.message === 'string' ? body.message.trim() : '';

      if (!userMessage) {
        res.status(400).json({ error: 'Please enter a food question or craving to ask FoodieBot.' });
        return;
      }

      if (userMessage.length > 2000) {
        res.status(400).json({ error: 'Your message is a bit too long. Please keep it under 2,000 characters.' });
        return;
      }

      const ai = getGeminiClient();

      const rawHistory = Array.isArray(body.history) ? body.history.slice(-12) : [];
      const contents = rawHistory
        .filter((item) => item && typeof item.text === 'string' && item.text.trim().length > 0)
        .map((item) => ({
          role: item.role === 'assistant' ? ('model' as const) : ('user' as const),
          parts: [{ text: item.text.trim() }],
        }));

      contents.push({
        role: 'user' as const,
        parts: [{ text: userMessage }],
      });

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                message: {
                  type: Type.STRING,
                  description: 'Warm, helpful conversational introduction or answer with tasteful food emojis.',
                },
                recipeTitle: {
                  type: Type.STRING,
                  description: 'Short title of the recipe or featured dish, if applicable.',
                },
                prepTime: {
                  type: Type.STRING,
                  description: 'Preparation and cooking time, e.g., "30 mins (15m prep, 15m cook)".',
                },
                servings: {
                  type: Type.STRING,
                  description: 'Number of servings, e.g., "2 servings" or "4 bowls".',
                },
                ingredients: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'List of measured ingredients when sharing a recipe.',
                },
                steps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Ordered cooking steps without numeric prefixes.',
                },
                alternatives: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Helpful ingredient substitutions or dietary swaps.',
                },
                followUpQuestion: {
                  type: Type.STRING,
                  description: 'A natural, engaging follow-up question for the user.',
                },
                matchedCategory: {
                  type: Type.STRING,
                  description:
                    'One of "indian", "chinese", "italian", "desserts", "healthy", "street", or "none".',
                },
              },
              required: ['message', 'matchedCategory'],
            },
          },
        }),
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'FoodieBot returned an empty response. Please try asking again.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ reply: parsed });
    } catch (error: unknown) {
      const err = error as { status?: number; message?: string };
      console.error('FoodieBot /api/chat error:', err);

      if (err?.message === 'GEMINI_API_KEY_MISSING') {
        res.status(500).json({
          error:
            'The Gemini API key is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets and try again.',
        });
        return;
      }

      if (err?.status === 400 || err?.status === 403) {
        res.status(err.status).json({
          error:
            'Unable to authenticate with the AI service. Please verify your GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (err?.status === 429) {
        res.status(429).json({
          error: 'FoodieBot is receiving lots of requests right now. Please wait a moment and try again.',
        });
        return;
      }

      res.status(500).json({
        error: 'Something went wrong in the kitchen while reaching FoodieBot. Please try again in a moment.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FoodieBot server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FoodieBot server:', err);
  process.exit(1);
});
