import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Utensils, Flame, Sparkles, Loader2, AlertCircle, RefreshCw, Check, ChevronDown } from "lucide-react";
import { getGeminiClient } from "../lib/gemini";

export const DIETARY_OPTIONS = [
  "High Protein",
  "Keto / Low Carb",
  "Balanced Athletic",
  "Vegetarian",
  "Vegan",
  "Calorie Deficit (Weight Loss)",
  "Bulking / Hypertrophy",
] as const;

export type DietaryPreference = typeof DIETARY_OPTIONS[number];

export interface MealItem {
  category: "BREAKFAST" | "LUNCH" | "DINNER" | "SNACK / PRE-WORKOUT";
  title: string;
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
  description: string;
}

export interface MealPlanData {
  preference: string;
  recommendations: MealItem[];
  tips: string[];
}

const FALLBACK_MEAL_PLANS: Record<DietaryPreference, { recommendations: MealItem[]; tips: string[] }> = {
  "High Protein": {
    recommendations: [
      {
        category: "BREAKFAST",
        title: "Anabolic Egg White & Turkey Bacon Scramble",
        calories: "520 kcal",
        protein: "48g",
        carbs: "38g",
        fats: "16g",
        description: "6 egg whites, 1 whole egg, 2 turkey bacon strips, sautéed spinach, and 1 slice of Ezekiel toast."
      },
      {
        category: "LUNCH",
        title: "Grilled Chicken Breast with Quinoa & Broccoli",
        calories: "650 kcal",
        protein: "58g",
        carbs: "54g",
        fats: "15g",
        description: "220g grilled lean chicken breast, 1 cup cooked quinoa, steamed broccoli florets, and 1 tsp extra virgin olive oil."
      },
      {
        category: "DINNER",
        title: "Seared Lean Steak Fillet with Roasted Sweet Potato",
        calories: "680 kcal",
        protein: "55g",
        carbs: "46g",
        fats: "22g",
        description: "200g lean sirloin steak, roasted sweet potato wedges with rosemary, and grilled asparagus."
      },
      {
        category: "SNACK / PRE-WORKOUT",
        title: "Isolate Whey Protein Shake & Greek Yogurt",
        calories: "320 kcal",
        protein: "38g",
        carbs: "22g",
        fats: "6g",
        description: "1 scoop Whey Protein Isolate, 150g non-fat Greek yogurt, mixed berries, and 1 tbsp honey."
      }
    ],
    tips: [
      "Distribute protein evenly across all 4 meals to keep muscle protein synthesis elevated.",
      "Consume 500ml of water prior to each meal for optimal digestion and nutrient absorption.",
      "Time your highest carbohydrate meals around your daily workout session."
    ]
  },
  "Keto / Low Carb": {
    recommendations: [
      {
        category: "BREAKFAST",
        title: "Smoked Salmon & Goat Cheese Omelet",
        calories: "510 kcal",
        protein: "42g",
        carbs: "4g",
        fats: "36g",
        description: "3 whole eggs, 80g smoked wild salmon, goat cheese crumble, and sautéed spinach in avocado oil."
      },
      {
        category: "LUNCH",
        title: "Ribeye Steak & Avocado Cobb Salad",
        calories: "720 kcal",
        protein: "52g",
        carbs: "8g",
        fats: "54g",
        description: "Seared ribeye steak strips, 1 whole sliced avocado, blue cheese, hard-boiled egg, and extra virgin olive oil."
      },
      {
        category: "DINNER",
        title: "Herb-Crusted Salmon with Cauliflower Mash",
        calories: "670 kcal",
        protein: "46g",
        carbs: "7g",
        fats: "48g",
        description: "Baked Atlantic salmon, buttered cauliflower mash with garlic, and sautéed green beans in macadamia oil."
      },
      {
        category: "SNACK / PRE-WORKOUT",
        title: "Keto MCT Collagen Shake & Macadamia Nuts",
        calories: "380 kcal",
        protein: "22g",
        carbs: "5g",
        fats: "30g",
        description: "1 scoop collagen protein with MCT powder, 30g raw macadamia nuts, and unsweetened almond milk."
      }
    ],
    tips: [
      "Maintain strict carbohydrate limits (<25g net carbs) to remain in optimal nutritional ketosis.",
      "Ensure sufficient sodium and electrolyte replenishment (magnesium, potassium) during hard training.",
      "Prioritize healthy monounsaturated fats from avocados, olives, and macadamia nuts."
    ]
  },
  "Balanced Athletic": {
    recommendations: [
      {
        category: "BREAKFAST",
        title: "Steel-Cut Oats with Berries & Protein Blend",
        calories: "540 kcal",
        protein: "38g",
        carbs: "68g",
        fats: "12g",
        description: "1 cup steel-cut oatmeal cooked with whey protein powder, blueberries, chia seeds, and raw honey."
      },
      {
        category: "LUNCH",
        title: "Turkey Breast Grain Bowl with Sweet Potato",
        calories: "640 kcal",
        protein: "48g",
        carbs: "72g",
        fats: "14g",
        description: "Sliced roast turkey breast, brown rice, baked sweet potato cubes, bell peppers, and tahini drizzle."
      },
      {
        category: "DINNER",
        title: "Grilled Wild Cod Pilaf with Roasted Vegetables",
        calories: "620 kcal",
        protein: "45g",
        carbs: "60g",
        fats: "18g",
        description: "Pan-grilled cod fillet, wild rice blend, roasted zucchini, yellow squash, and lemon herb dressing."
      },
      {
        category: "SNACK / PRE-WORKOUT",
        title: "Peanut Butter Banana Toast & Rice Cakes",
        calories: "330 kcal",
        protein: "14g",
        carbs: "45g",
        fats: "11g",
        description: "1 slice whole grain bread, 1 banana, 2 tbsp natural peanut butter, and 2 brown rice cakes."
      }
    ],
    tips: [
      "Fuel workout windows with fast-absorbing complex carbohydrates for steady glycogen replenishment.",
      "Keep a balanced macro split (40% carbs, 35% protein, 25% fats) for sustained daily endurance.",
      "Include a colorful variety of antioxidant-rich vegetables with lunch and dinner."
    ]
  },
  "Vegetarian": {
    recommendations: [
      {
        category: "BREAKFAST",
        title: "Greek Yogurt Power Parfait with Pumpkin Seeds",
        calories: "480 kcal",
        protein: "34g",
        carbs: "50g",
        fats: "16g",
        description: "200g Greek yogurt, pumpkin seeds, walnuts, fresh raspberries, and a scoop of vegetarian plant protein."
      },
      {
        category: "LUNCH",
        title: "Quinoa, Lentil & Feta Mediterranean Bowl",
        calories: "590 kcal",
        protein: "30g",
        carbs: "74g",
        fats: "18g",
        description: "Cooked green lentils, white quinoa, crumbled feta cheese, cherry tomatoes, cucumbers, and olive oil."
      },
      {
        category: "DINNER",
        title: "Crispy Pan-Seared Tofu & Jasmine Rice Bowl",
        calories: "610 kcal",
        protein: "38g",
        carbs: "68g",
        fats: "20g",
        description: "200g firm organic tofu stir-fried with bok choy, mushrooms, jasmine rice, and sesame ginger glaze."
      },
      {
        category: "SNACK / PRE-WORKOUT",
        title: "Plant Isolate Protein Smoothie & Almond Butter",
        calories: "340 kcal",
        protein: "28g",
        carbs: "38g",
        fats: "10g",
        description: "Pea & rice protein isolate blended with frozen banana, almond milk, and flaxseeds."
      }
    ],
    tips: [
      "Combine grain and legume protein sources (rice + lentils) to complete the full essential amino acid spectrum.",
      "Supplement with Vitamin B12 and Vitamin D3 to support high athletic energy output.",
      "Use Greek yogurt or cottage cheese for convenient, high-biological-value protein."
    ]
  },
  "Vegan": {
    recommendations: [
      {
        category: "BREAKFAST",
        title: "High-Protein Tofu & Turmeric Scramble",
        calories: "460 kcal",
        protein: "30g",
        carbs: "46g",
        fats: "16g",
        description: "Crumbled firm tofu scrambled with turmeric, spinach, nutritional yeast, and sprouted grain toast."
      },
      {
        category: "LUNCH",
        title: "Tempeh Buddha Bowl with Tahini & Kale",
        calories: "620 kcal",
        protein: "36g",
        carbs: "70g",
        fats: "20g",
        description: "Organic marinated tempeh, cooked quinoa, massaged kale, roasted chickpeas, and lemon tahini dressing."
      },
      {
        category: "DINNER",
        title: "Red Lentil & Chickpea Dahl with Basmati Rice",
        calories: "580 kcal",
        protein: "32g",
        carbs: "82g",
        fats: "12g",
        description: "Hearty red lentil dahl cooked with ginger, garlic, tomatoes, served over steamed basmati rice and broccoli."
      },
      {
        category: "SNACK / PRE-WORKOUT",
        title: "Vegan Pea Protein Fuel Shake & Berries",
        calories: "310 kcal",
        protein: "30g",
        carbs: "32g",
        fats: "6g",
        description: "Organic pea protein isolate, blueberries, chia seeds, and unsweetened oat milk."
      }
    ],
    tips: [
      "Leverage nutritional yeast and organic soy derivatives (tempeh/tofu) for dense vegan protein.",
      "Ensure sufficient daily iron intake by consuming iron-rich greens alongside Vitamin C.",
      "Pre-load workouts with whole grain complex carbohydrates for sustained athletic energy."
    ]
  },
  "Calorie Deficit (Weight Loss)": {
    recommendations: [
      {
        category: "BREAKFAST",
        title: "Volumized Egg White & Mushroom Scramble",
        calories: "320 kcal",
        protein: "38g",
        carbs: "20g",
        fats: "6g",
        description: "7 egg whites, bell peppers, button mushrooms, salsa, and 1 slice light Ezekiel bread."
      },
      {
        category: "LUNCH",
        title: "Lean Roast Turkey Breast Salad & Balsamic",
        calories: "410 kcal",
        protein: "48g",
        carbs: "22g",
        fats: "10g",
        description: "220g sliced turkey breast, spinach, romaine, sliced cucumber, tomatoes, and light balsamic vinegar."
      },
      {
        category: "DINNER",
        title: "Baked Cod Fillet with Cauliflower Rice",
        calories: "390 kcal",
        protein: "45g",
        carbs: "18g",
        fats: "8g",
        description: "200g Atlantic cod baked with lemon & herbs, seasoned cauliflower rice, and air-fried asparagus."
      },
      {
        category: "SNACK / PRE-WORKOUT",
        title: "Non-Fat Greek Yogurt & Cinnamon Crisp",
        calories: "180 kcal",
        protein: "24g",
        carbs: "16g",
        fats: "1g",
        description: "200g non-fat plain Greek yogurt, stevia, cinnamon, and 50g fresh blueberries."
      }
    ],
    tips: [
      "Prioritize high-volume, low-calorie vegetables (spinach, cauliflower, cucumber) for fullness.",
      "Keep protein elevated at 2.2g/kg to preserve lean muscle tissue while losing body fat.",
      "Drink a full glass of water prior to every meal and snack to reduce unnecessary cravings."
    ]
  },
  "Bulking / Hypertrophy": {
    recommendations: [
      {
        category: "BREAKFAST",
        title: "Hypertrophy Oats, Eggs & Peanut Butter Feast",
        calories: "780 kcal",
        protein: "52g",
        carbs: "85g",
        fats: "28g",
        description: "4 whole eggs, 1 cup rolled oats cooked in milk, 2 tbsp natural peanut butter, and a sliced banana."
      },
      {
        category: "LUNCH",
        title: "Double Ground Beef & Jasmine Rice Bowl",
        calories: "880 kcal",
        protein: "64g",
        carbs: "80g",
        fats: "32g",
        description: "250g lean ground beef (90/10), 1.5 cups jasmine rice, black beans, avocado slices, and hot sauce."
      },
      {
        category: "DINNER",
        title: "Grilled Salmon Fillet with Double Roast Potato",
        calories: "820 kcal",
        protein: "58g",
        carbs: "70g",
        fats: "34g",
        description: "220g Atlantic salmon fillet, double portion roasted garlic potatoes, and steamed broccoli in butter."
      },
      {
        category: "SNACK / PRE-WORKOUT",
        title: "Anabolic Mass Shake with Whey Isolate & Oats",
        calories: "560 kcal",
        protein: "48g",
        carbs: "55g",
        fats: "18g",
        description: "2 scoops whey isolate, 1/2 cup ground oats, 2 tbsp peanut butter, whole milk, and honey."
      }
    ],
    tips: [
      "Consistently maintain a 300-500 calorie surplus above baseline TDEE to fuel lean muscle growth.",
      "Consume liquid calories (shakes with oats & nut butters) if solid meal satiety is too high.",
      "Ensure sufficient intra-workout and post-workout glycogen intake for maximum training pumps."
    ]
  }
};

export const NutritionView: React.FC = () => {
  const { user } = useAuth();

  const [dietaryPref, setDietaryPref] = useState<DietaryPreference>(() => {
    if (user?.culturalFoodPref && DIETARY_OPTIONS.includes(user.culturalFoodPref as any)) {
      return user.culturalFoodPref as DietaryPreference;
    }
    return "High Protein";
  });

  const [aiMealPlan, setAiMealPlan] = useState<MealPlanData | null>(null);
  const [isLoadingMealPlan, setIsLoadingMealPlan] = useState(false);

  if (!user) return null;

  // Calculate estimated maintenance calories & macro targets
  // Mifflin-St Jeor formula baseline
  const weightKg = user.weightKg || 70;
  const heightCm = user.heightCm || 175;
  const age = user.age || 25;

  const bmr = Math.round(10 * weightKg + 6.25 * heightCm - 5 * age + 5);
  const tdee = Math.round(bmr * 1.55); // Moderate activity multiplier

  // Adjust calories based on primary goal
  let targetCalories = tdee;
  if (user.fitnessGoals.includes("Lose Weight")) {
    targetCalories -= 400;
  } else if (user.fitnessGoals.includes("Build Muscle")) {
    targetCalories += 300;
  }

  // Protein = 2.0g per kg bodyweight
  const targetProteinG = Math.round(weightKg * 2.0);
  // Fats = 25% of total calories (9 kcal/g)
  const targetFatG = Math.round((targetCalories * 0.25) / 9);
  // Carbs = Remaining calories (4 kcal/g)
  const remainingCalsForCarbs = targetCalories - targetProteinG * 4 - targetFatG * 9;
  const targetCarbsG = Math.max(50, Math.round(remainingCalsForCarbs / 4));

  const handleGenerateMealPlan = async () => {
    setIsLoadingMealPlan(true);

    try {
      const ai = getGeminiClient();

      if (!ai) {
        const fallback = FALLBACK_MEAL_PLANS[dietaryPref] || FALLBACK_MEAL_PLANS["High Protein"];
        setAiMealPlan({
          preference: dietaryPref,
          recommendations: fallback.recommendations,
          tips: fallback.tips,
        });
        return;
      }

      const prompt = `Generate a personalized 4-meal daily athletic nutrition plan for a XERON user:
User Context:
- Name: ${user.playerName || 'Athlete'}
- Goal: ${user.fitnessGoals?.join(', ') || 'Build Muscle'}
- Target Daily Calories: ${targetCalories} kcal
- Target Protein: ${targetProteinG}g
- Target Carbs: ${targetCarbsG}g
- Target Fats: ${targetFatG}g
- Selected Dietary Preference: ${dietaryPref}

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

      if (parsed && Array.isArray(parsed.recommendations) && parsed.recommendations.length > 0) {
        const formattedRecs: MealItem[] = parsed.recommendations.map((item: any, idx: number) => {
          const categories: ("BREAKFAST" | "LUNCH" | "DINNER" | "SNACK / PRE-WORKOUT")[] = [
            "BREAKFAST",
            "LUNCH",
            "DINNER",
            "SNACK / PRE-WORKOUT",
          ];
          return {
            category: item.category || categories[idx % 4],
            title: item.title || `${dietaryPref} Meal ${idx + 1}`,
            calories: item.calories || "500 kcal",
            protein: item.protein || "40g",
            carbs: item.carbs || "45g",
            fats: item.fats || "15g",
            description: item.description || "Balanced athletic nutrition designed for high performance.",
          };
        });

        setAiMealPlan({
          preference: dietaryPref,
          recommendations: formattedRecs,
          tips: Array.isArray(parsed.tips) && parsed.tips.length > 0 ? parsed.tips : FALLBACK_MEAL_PLANS[dietaryPref].tips,
        });
      } else {
        const fallback = FALLBACK_MEAL_PLANS[dietaryPref] || FALLBACK_MEAL_PLANS["High Protein"];
        setAiMealPlan({
          preference: dietaryPref,
          recommendations: fallback.recommendations,
          tips: fallback.tips,
        });
      }
    } catch (e) {
      console.error("Client AI Nutrition error:", e);
      const fallback = FALLBACK_MEAL_PLANS[dietaryPref] || FALLBACK_MEAL_PLANS["High Protein"];
      setAiMealPlan({
        preference: dietaryPref,
        recommendations: fallback.recommendations,
        tips: fallback.tips,
      });
    } finally {
      setIsLoadingMealPlan(false);
    }
  };

  // Calculate totals from generated plan
  const calculateTotals = () => {
    if (!aiMealPlan) return { cals: targetCalories, protein: targetProteinG, carbs: targetCarbsG, fats: targetFatG };
    let cals = 0;
    let protein = 0;
    let carbs = 0;
    let fats = 0;

    aiMealPlan.recommendations.forEach((item) => {
      const c = parseInt(item.calories) || 0;
      const p = parseInt(item.protein) || 0;
      const cb = parseInt(item.carbs) || 0;
      const f = parseInt(item.fats) || 0;
      cals += c;
      protein += p;
      carbs += cb;
      fats += f;
    });

    return {
      cals: cals || targetCalories,
      protein: protein || targetProteinG,
      carbs: carbs || targetCarbsG,
      fats: fats || targetFatG,
    };
  };

  const totals = calculateTotals();

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-1">
          <Utensils className="w-4 h-4 text-red-500" />
          <span>XERON NUTRITIONAL & MACRONUTRIENT INTELLIGENCE</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase">
          PERSONALIZED NUTRITION ENGINE
        </h1>
        <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1 max-w-2xl">
          Scientific macro distribution tailored to your body composition ({weightKg}kg, {heightCm}cm) and primary objective ({user.fitnessGoals.join(", ")}).
        </p>
      </div>

      {/* Daily Macro Targets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>TARGET CALORIES</span>
            <Flame className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-3xl font-black font-mono text-white">
            {targetCalories} <span className="text-xs text-neutral-400 font-normal">KCAL / DAY</span>
          </div>
          <p className="text-[10px] font-mono text-neutral-500 mt-2">
            Base TDEE: {tdee} kcal
          </p>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>TARGET PROTEIN</span>
            <span className="text-xs font-mono text-red-400 font-bold">2.0G / KG</span>
          </div>
          <div className="text-3xl font-black font-mono text-red-500">
            {targetProteinG} <span className="text-xs text-neutral-400 font-normal">GRAMS</span>
          </div>
          <p className="text-[10px] font-mono text-neutral-500 mt-2">
            Muscle protein synthesis & repair
          </p>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>TARGET CARBS</span>
            <span className="text-xs font-mono text-amber-400 font-bold">ENERGY</span>
          </div>
          <div className="text-3xl font-black font-mono text-amber-400">
            {targetCarbsG} <span className="text-xs text-neutral-400 font-normal">GRAMS</span>
          </div>
          <p className="text-[10px] font-mono text-neutral-500 mt-2">
            Glycogen replenishment & stamina
          </p>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>TARGET FATS</span>
            <span className="text-xs font-mono text-blue-400 font-bold">25% CALS</span>
          </div>
          <div className="text-3xl font-black font-mono text-blue-400">
            {targetFatG} <span className="text-xs text-neutral-400 font-normal">GRAMS</span>
          </div>
          <p className="text-[10px] font-mono text-neutral-500 mt-2">
            Hormonal health & absorption
          </p>
        </div>
      </div>

      {/* AI Meal Plan Generator Section */}
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-col gap-4 pb-6 border-b border-neutral-900">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black font-mono text-white uppercase flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-red-500" />
                <span>XERON AI NUTRITIONAL MEAL PLAN GENERATOR</span>
              </h3>
              <p className="text-xs font-mono text-neutral-400 mt-1">
                Select your dietary preference and generate an instant, macro-balanced 4-meal daily blueprint.
              </p>
            </div>

            <button
              onClick={handleGenerateMealPlan}
              disabled={isLoadingMealPlan}
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-lg shadow-red-600/30 flex items-center justify-center space-x-2 disabled:opacity-50 transition-all shrink-0"
            >
              {isLoadingMealPlan ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>GENERATING PLAN...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>GENERATE DAILY MEAL PLAN</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Dietary Preference Control */}
          <div className="mt-2 space-y-2">
            <label className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider flex items-center justify-between">
              <span>SELECT DIETARY PREFERENCE</span>
              <span className="text-[10px] text-red-400 font-normal">ACTIVE: {dietaryPref}</span>
            </label>

            {/* Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map((option) => {
                const isSelected = dietaryPref === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setDietaryPref(option)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center space-x-1.5 ${
                      isSelected
                        ? "bg-red-950/80 border border-red-500 text-white font-bold shadow-md shadow-red-950/50"
                        : "bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-red-500 shrink-0" />}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Meal Plan Display */}
        {isLoadingMealPlan ? (
          <div className="p-12 text-center border border-neutral-800 rounded-2xl bg-neutral-900/40 space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-red-500 mx-auto" />
            <div className="text-sm font-mono font-bold text-white uppercase">Calculating Optimal Macros & Meals...</div>
            <p className="text-xs font-mono text-neutral-400 max-w-md mx-auto">
              Analyzing {dietaryPref} preference against {targetCalories} kcal target ({targetProteinG}g Protein, {targetCarbsG}g Carbs, {targetFatG}g Fats).
            </p>
          </div>
        ) : aiMealPlan ? (
          <div className="space-y-6">
            {/* Macro Summary Cards */}
            <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="text-center p-2 bg-neutral-950/80 border border-neutral-800 rounded-lg">
                <div className="text-[10px] font-mono text-neutral-400 uppercase">PLAN CALORIES</div>
                <div className="text-lg sm:text-xl font-black font-mono text-white">{totals.cals} kcal</div>
              </div>
              <div className="text-center p-2 bg-neutral-950/80 border border-neutral-800 rounded-lg">
                <div className="text-[10px] font-mono text-neutral-400 uppercase">PROTEIN</div>
                <div className="text-lg sm:text-xl font-black font-mono text-red-400">{totals.protein}g</div>
              </div>
              <div className="text-center p-2 bg-neutral-950/80 border border-neutral-800 rounded-lg">
                <div className="text-[10px] font-mono text-neutral-400 uppercase">CARBS</div>
                <div className="text-lg sm:text-xl font-black font-mono text-amber-400">{totals.carbs}g</div>
              </div>
              <div className="text-center p-2 bg-neutral-950/80 border border-neutral-800 rounded-lg">
                <div className="text-[10px] font-mono text-neutral-400 uppercase">FATS</div>
                <div className="text-lg sm:text-xl font-black font-mono text-blue-400">{totals.fats}g</div>
              </div>
            </div>

            {/* Meal-by-Meal Card Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiMealPlan.recommendations.map((meal, idx) => (
                <div
                  key={idx}
                  className="bg-neutral-900/80 border border-neutral-800 hover:border-neutral-700 p-5 rounded-2xl flex flex-col justify-between transition-all space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 uppercase px-2 py-0.5 rounded bg-red-950/80 border border-red-900/50">
                        {meal.category}
                      </span>
                      <span className="text-xs font-mono font-bold text-neutral-300">
                        {meal.calories}
                      </span>
                    </div>

                    <h4 className="text-sm font-black font-mono text-white leading-snug">
                      {meal.title}
                    </h4>

                    <p className="text-xs font-mono text-neutral-400 leading-relaxed">
                      {meal.description}
                    </p>
                  </div>

                  {/* Macro Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-neutral-800/80">
                    <span className="text-[11px] font-mono font-bold text-red-400 bg-red-950/60 border border-red-900/50 px-2 py-0.5 rounded-lg">
                      P: {meal.protein}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-amber-400 bg-amber-950/60 border border-amber-900/50 px-2 py-0.5 rounded-lg">
                      C: {meal.carbs}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-blue-400 bg-blue-950/60 border border-blue-900/50 px-2 py-0.5 rounded-lg">
                      F: {meal.fats}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Performance Nutrition Tips */}
            {aiMealPlan.tips && aiMealPlan.tips.length > 0 && (
              <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl space-y-2">
                <h4 className="text-xs font-mono font-bold text-red-500 uppercase tracking-wider flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-red-500" />
                  <span>XERON PERFORMANCE NUTRITION DIRECTIVES ({aiMealPlan.preference.toUpperCase()})</span>
                </h4>
                <ul className="space-y-1.5 text-xs font-mono text-neutral-300 pt-1">
                  {aiMealPlan.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 text-center border border-dashed border-neutral-800 rounded-xl text-xs font-mono text-neutral-500 space-y-2">
            <p>Click "GENERATE DAILY MEAL PLAN" above to receive an instant, AI-tailored daily meal breakdown matching your dietary preference.</p>
          </div>
        )}
      </div>

      {/* Medical Disclaimer */}
      <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-900 text-neutral-500 text-[11px] font-mono flex items-start space-x-3">
        <AlertCircle className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
        <p>
          <span className="font-bold text-neutral-400 uppercase">MEDICAL & NUTRITIONAL DISCLAIMER:</span> XERON nutritional targets and meal recommendations are calculated for informational performance guidelines only and do not replace medical advice, diagnosis, or treatment. Consult a licensed physician or registered dietitian before commencing any aggressive dietary deficit or athletic regimen.
        </p>
      </div>
    </div>
  );
};

