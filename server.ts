import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client safely
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", brand: "XERON", tagline: "COMPETE WITHOUT LIMITS" });
  });

  // AI Coach API Endpoint
  app.post("/api/ai-coach", async (req, res) => {
    try {
      const { userContext, messages, prompt } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.status(200).json({
          reply: `[XERON AI Coach offline mode] Hello ${userContext?.playerName || 'Warrior'}! As your XERON Coach, I recommend focusing on your daily workout target and hydration goals today. Maintain consistency to unlock your next rank!`,
        });
      }

      const systemInstruction = `You are XERON AI COACH, an elite, high-performance athletic and fitness progression coach for the XERON platform.
Your persona is intense, highly encouraging, tactical, scientific, and motivating.
Brand Tagline: COMPETE WITHOUT LIMITS. Brand Motto: POWER • PASSION • PERFORMANCE.

User Context:
- Player Name: ${userContext?.playerName || 'Athlete'}
- Age: ${userContext?.age || 'Unspecified'}
- Height: ${userContext?.height ? userContext.height + ' cm' : 'Unspecified'}
- Weight: ${userContext?.weight ? userContext.weight + ' kg' : 'Unspecified'}
- Fitness Goal: ${userContext?.fitnessGoals?.join(', ') || 'General Fitness'}
- Fitness Level: ${userContext?.fitnessLevel || 'Intermediate'}
- Level: ${userContext?.level || 1}
- Rank: ${userContext?.rank || 'E'}
- Current Streak: ${userContext?.streak || 0} days
- Equipment Available: ${userContext?.equipment?.join(', ') || 'Bodyweight'}

Instructions:
1. Provide personalized, tactical, concise advice.
2. Address the user directly as ${userContext?.playerName || 'Athlete'}.
3. Keep answers focused on workout strategy, motivation, recovery, form tips, or mental discipline.
4. Never give medical advice or prescribe medicine. Include a gentle safety disclaimer for extreme questions.
5. End with a high-energy XERON motivational sign-off when appropriate (e.g., "NO LIMITS.", "LEVEL UP.", "POWER ON.").`;

      // Format conversation history for Gemini
      const conversationHistory = (messages || []).map((m: { role: string; content: string }) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));

      const contents = [
        ...conversationHistory,
        { role: 'user', parts: [{ text: prompt || 'Give me a daily workout and discipline tip based on my current level and goals.' }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "Push beyond your limits today! Focus on clean rep execution and stay hydrated.";

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Error in AI Coach API:", error);
      res.status(500).json({
        error: "Failed to generate AI Coach response.",
        details: error?.message || String(error)
      });
    }
  });

  // AI Nutrition API Endpoint
  app.post("/api/ai-nutrition", async (req, res) => {
    try {
      const { userContext, dietaryPreference, targetCalories, targetProteinG, targetCarbsG, targetFatG } = req.body;
      const ai = getGeminiClient();

      const pref = dietaryPreference || userContext?.culturalFoodPref || 'High Protein';

      if (!ai) {
        // Fallback nutrition recommendations if key is missing or offline
        return res.json({
          recommendations: [
            { category: "BREAKFAST", title: `${pref} Power Breakfast`, calories: "520 kcal", protein: "45g", carbs: "40g", fats: "18g", description: "Oatmeal with whey protein, egg whites, sliced banana, and chia seeds." },
            { category: "LUNCH", title: `${pref} Athletic Lunch Bowl`, calories: "650 kcal", protein: "52g", carbs: "55g", fats: "18g", description: "Lean protein source, quinoa pilaf, steamed broccoli, and avocado slices." },
            { category: "DINNER", title: `${pref} Recovery Dinner`, calories: "620 kcal", protein: "48g", carbs: "48g", fats: "22g", description: "Pan-seared protein fillet with sweet potato wedges and asparagus." },
            { category: "SNACK / PRE-WORKOUT", title: "Anabolic Performance Fuel", calories: "310 kcal", protein: "28g", carbs: "30g", fats: "8g", description: "Greek yogurt with mixed berries, honey, and almond butter." }
          ],
          tips: [
            "Hydrate with at least 500ml of water 30 minutes before every major meal.",
            "Distribute protein intake evenly across all 4 meals for continuous muscle protein synthesis.",
            "Prioritize complex carbohydrates around your high-intensity training windows."
          ]
        });
      }

      const prompt = `Generate a personalized 4-meal daily athletic nutrition plan for a XERON user:
User Context:
- Name: ${userContext?.playerName || 'Athlete'}
- Goal: ${userContext?.fitnessGoals?.join(', ') || 'Build Muscle'}
- Target Daily Calories: ${targetCalories || 2200} kcal
- Target Protein: ${targetProteinG || 150}g
- Target Carbs: ${targetCarbsG || 220}g
- Target Fats: ${targetFatG || 60}g
- Selected Dietary Preference: ${pref}

Respond in strictly valid JSON format with an array of exactly 4 meals (Breakfast, Lunch, Dinner, Snack/Pre-Workout) and 3 performance tips. Format:
{
  "recommendations": [
    { "category": "BREAKFAST", "title": "...", "calories": "520 kcal", "protein": "45g", "carbs": "40g", "fats": "18g", "description": "..." },
    { "category": "LUNCH", "title": "...", "calories": "650 kcal", "protein": "52g", "carbs": "55g", "fats": "18g", "description": "..." },
    { "category": "DINNER", "title": "...", "calories": "620 kcal", "protein": "48g", "carbs": "48g", "fats": "22g", "description": "..." },
    { "category": "SNACK / PRE-WORKOUT", "title": "...", "calories": "310 kcal", "protein": "28g", "carbs": "30g", "fats": "8g", "description": "..." }
  ],
  "tips": ["...", "...", "..."]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (error: any) {
      console.error("Error in AI Nutrition API:", error);
      res.status(500).json({ error: "Failed to generate nutrition guidance." });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`XERON Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
