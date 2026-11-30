# ⚡ XERON MATRIX — Gamified High-Performance Athletic Training & Fitness Progression

> **COMPETE WITHOUT LIMITS • POWER • PASSION • PERFORMANCE**

[![Deploy Status](https://img.shields.io/badge/Deployment-Live%20on%20Cloud%20Run-000000?style=for-the-badge&logo=googlecloud&logoColor=white)](https://xeron-fitness.vercel.app/)
[![AI Powered](https://img.shields.io/badge/AI%20Coach-Google%20Gemini%203.6%20Flash-E50914?style=for-the-badge&logo=google&logoColor=white)](https://xeron-fitness.vercel.app/)
[![Auth](https://img.shields.io/badge/Auth-Firebase%20Authentication-FFA611?style=for-the-badge&logo=firebase&logoColor=black)](FIREBASE_EMAIL_SETUP.md)
[![License](https://img.shields.io/badge/License-MIT-red?style=for-the-badge)](LICENSE)

---

## 🌐 Live Deployed Application

🔗 **Official Web Application:** [https://xeron-fitness.vercel.app/](https://xeron-fitness.vercel.app/)

---

## 🎯 About XERON & The Real Problem Solved

### What is XERON?
**XERON Matrix** is a full-stack, RPG-inspired gamified fitness progression platform designed to elevate everyday workouts into an immersive athletic rank ascension experience. By combining real-time exercise tracking, hydration monitoring, daily quest matrices, and 140+ master achievements with **Google Gemini 3.6 Flash AI Tactical Coaching** and **Firebase Authentication**, XERON turns physical discipline into measurable leveling and prestige rewards.

### The Real Problem It Solves
* **Workout Fatigue & Loss of Motivation:** Traditional fitness apps operate like sterile spreadsheets or dry logging forms. Users abandon them after a few weeks due to lack of immediate feedback, sense of progression, or gamified reward loops.
* **Lack of Personal Form & Strategic Guidance:** Gym-goers often struggle to know *what* exercises to perform for their specific body, available equipment, or dietary goals, and cannot afford $100/hr personal trainers.
* **Fragmented Health Tracking:** Athletes are forced to use separate apps for workout sets, water intake, macro nutrition, exercise diagrams, and habit streaks.
* **Complex Account Activation & Email Deliverability:** Friction during signup leads to abandoned registrations. XERON implements seamless verification with spam/junk guidance, live status checks, and instant demo access.

### Who It Is Built For
* **Gamers & Fitness Enthusiasts:** Anyone who loves RPG leveling, rank tiers (Rank E to S-Rank Titan Sovereign), unlockable badges, and streak multipliers.
* **Self-Motivated Athletes:** Individuals seeking structured daily workout splits, rest timers, and biometric feedback.
* **Busy Professionals:** People looking for fast, custom 15–45 minute equipment-tailored workouts with personalized AI guidance.

---

## ✨ Comprehensive Features List

### 1. ⚔️ Gamified RPG Leveling & Rank Ascension
* **Dynamic XP Engine:** Earn Experience Points (XP) for completing workout sets, logging water intake, finishing daily quests, and maintaining streak consistency.
* **8 Rank Tiers:** Ascend through progressive rank tiers:
  * **Rank E (Initiate)** → **Rank D (Striker)** → **Rank C (Vanguard)** → **Rank B (Champion)** → **Rank A (Warlord)** → **Rank S (Apex)** → **S-Rank Sovereign** → **Ascended Titan**.
* **Prestige Badges & Titles:** Unlock titles like *Iron Initiate*, *Shadow Calisthenics Master*, *Hypertrophy Warlord*, and *Titan Sovereign*.

### 2. 🏆 140+ Master Achievements Catalog
* **Categorized Milestones:** Level Milestones, Rank Ascensions, Streak Records, Total Rep Volume, Hydration Targets, Quest Streaks, and Timetable Discipline.
* **Prestige Badges:** Interactive badge directory with progress bars, unlock criteria, timestamped completions, and filter tabs.

### 3. 📜 Daily Quest Matrix & Streak Multipliers
* **Tactical Quests:** Daily generated challenges (e.g., *100 Push-up Protocol*, *Hydration Matrix Surge*, *Heavy Leg Day Overdrive*).
* **Streak Multiplier System:** Maintain daily activity to unlock XP multipliers (1.1x up to 2.5x) and keep momentum alive.

### 4. 🏋️ Active Exercise Session Tracker & Rest Timers
* **Live Session Controller:** Interactive set completion counter, weight/rep logging, rest time countdown timers with Web Audio API chime indicators.
* **Interactive Muscle Group Diagrams:** Step-by-step execution instructions and anatomical muscle targeting highlights.
* **Confetti Celebrations:** Visual particle celebrations upon set and workout completions.

### 5. 📚 Interactive Exercise Library & Anatomical Diagrams
* **50+ Categorized Exercises:** Search and filter by muscle group (Chest, Back, Legs, Shoulders, Arms, Core) and equipment (Barbell, Dumbbell, Bodyweight, Cable).
* **Anatomical Visualization:** Anatomical muscle group diagrams detailing primary and secondary target zones.

### 6. 📅 My Routine & Weekly Timetable Planner
* **Custom Split Builder:** Organize workouts into Push/Pull/Legs, Upper/Lower, or custom daily routines.
* **Equipment Tagging & Duration Limits:** Tag routines by required gear and targeted session duration.

### 7. 💧 Hydration Matrix (Water Logger)
* **Quick-Add Logging:** Instant water logging with 250ml, 500ml, 750ml, and custom input buttons.
* **Hydration Gauge & Targets:** Live percentage progress gauge toward daily fluid goals with streak integration.

### 8. 🥗 Nutrition Engine & AI Macro Calculator
* **BMR/TDEE Calculator:** Automatically estimates daily target calories, protein, carbs, and fats based on weight, height, age, and fitness goals.
* **AI Meal Plan Generator:** Custom 4-meal daily nutritional plans (Breakfast, Lunch, Dinner, Snack) aligned with dietary preferences (High Protein, Vegan, Keto, Balanced).

### 9. 📈 Progress Analytics & Visual Charts
* **Recharts Integration:** Visual graphs tracking XP accumulation over time, workout split ratios, water intake consistency, and volume progression.

### 10. ⌚ Wearables Sync Integration
* **Simulated Device Connectors:** Sync step count, heart rate zones, and active calories with simulated **Apple Health**, **Garmin**, **Fitbit**, and **Strava** APIs.

### 11. 🔐 Firebase Authentication & Smart Email Verification
* **Official Firebase Auth:** Secure registration and sign-in backed by Firebase Auth SDK (`@firebase/auth`).
* **Email Verification & ActionCodeSettings:** Dispatches verification emails with redirect URLs returning directly to the app.
* **Deliverability & Spam Defense:** Visual advisory guide instructing athletes where to find their activation email (Primary Inbox, Spam/Junk with "Report not spam" advice, and Promotions tab).
* **Resend with 60-Second Cooldown:** Integrated countdown timer preventing API throttling while providing instant user feedback.
* **Live Status Reload:** "I'VE VERIFIED MY EMAIL" action triggers real-time credential reloads (`user.reload()`) with smooth transition animations.
* **Password Recovery & Guest Mode:** Secure reset links and one-click **"Continue as Guest (Try Demo)"** for immediate platform exploration.

---

## 🤖 The AI Feature — XERON AI Tactical Coach

### What It Does
The **XERON AI Tactical Coach** is an integrated, context-aware AI coach powered by **Google Gemini 3.6 Flash**. Unlike generic chatbots, XERON AI ingests the athlete's full biometric and progression profile in real-time—including their **Player Name, Level, Rank Tier, Height, Weight, Fitness Goals, Equipment Available, Workout Duration, and Cultural/Dietary Preferences**.

Key capabilities:
* **Tactical Workout Optimization:** Recommends exercise modifications on the fly based on available gear.
* **Form & Technique Guidance:** Provides scientific instructions on depth, tempo, and joint safety.
* **Nutritional Intelligence:** Generates customized 4-meal daily plans with exact macro breakdowns.
* **High-Energy Discipline Coaching:** Responds in an intense, encouraging, tactical persona to push athletes beyond their limits.

### System Prompt & Instructions Behind XERON AI Coach
Below is the system prompt configured in `server.ts` that governs the AI Coach's behavior:

```typescript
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
```

---

## 🛠️ Tools, Services, and Architecture

| Layer | Technology / Service | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript | High-performance single page UI architecture |
| **Styling & Theme** | Tailwind CSS v4 | Custom dark tactical (Black × Crimson Red × Metallic Silver) theme |
| **Icons & Motion** | Lucide React + Motion | Vector iconography & smooth UI state transitions |
| **Data Visualization** | Recharts | Interactive graphs for XP, volume, and hydration analytics |
| **Audio Engine** | Web Audio API | Built-in sound synthesis for rest timers, countdowns, and completion cues |
| **Celebrations** | Canvas Confetti | Visual particle bursts on rank ups and workout completions |
| **Backend Runtime** | Node.js + Express + TSX | API server routing and Vite middleware integration |
| **Build Tooling** | Vite 6 + ESBuild | Lightning-fast module bundling and CommonJS compilation |
| **AI Model & SDK** | Google Gemini 3.6 Flash (`@google/genai`) | Server-proxied AI Tactical Coach and Nutrition Generator |
| **Authentication** | Firebase Authentication (`firebase/auth`) | User identity, password recovery, and email verification |
| **Deliverability Guide** | DNS (SPF / DKIM / DMARC) | Documented in `FIREBASE_EMAIL_SETUP.md` for 100% inbox delivery |

---

## 📸 Screenshots of the App in Action

### 1. 📊 Main Dashboard & Athlete Rank Matrix
*The main hub displaying current XP progress bar, rank badge (Rank E through S-Rank Titan), daily quest progress, quick workout launcher, and recent activity logs.*

```
+-----------------------------------------------------------------------------------+
|  [XERON LOGO]   DASHBOARD | QUESTS | ROUTINES | EXERCISES | AI COACH | WATER | ⚙️  |
+-----------------------------------------------------------------------------------+
|  ATHLETE: SHADOW_WARRIOR  |  LEVEL 14 [████████████░░░░] 3,450 / 5,000 XP         |
|  RANK: S-RANK TITAN       |  STREAK: 🔥 12 DAYS (1.5x MULTIPLIER)                 |
+-----------------------------------------------------------------------------------+
|  [ DAILY QUEST MATRIX ]                 |  [ QUICK WORKOUT LAUNCHER ]            |
|  • 100 Push-up Protocol (+250 XP)  [✓]  |  ▶ PUSH DAY OVERDRIVE (Chest/Triceps)  |
|  • Hydration Surge (3,000 ml)      [✓]  |  ▶ HEAVY PULL PROTOCOL (Back/Biceps)   |
|  • AI Coach Consultation           [ ]  |  ▶ LEG DAY ASCENSION (Quads/Hams)     |
+-----------------------------------------------------------------------------------+
```

### 2. 🤖 XERON AI Tactical Coach Interface
*Real-time interactive chat interface connected to Google Gemini 3.6 Flash, providing personal workout adjustments and form analysis based on user biometrics.*

```
+-----------------------------------------------------------------------------------+
| 🤖 XERON AI TACTICAL COACH [GEMINI POWERED]                                       |
+-----------------------------------------------------------------------------------+
| AI: "GREETINGS ATHLETE SHADOW. I HAVE ANALYZED YOUR BIOMETRICS (LEVEL 14, S-RANK).|
|     HOW MAY I OPTIMIZE YOUR PROGRESSION TODAY?"                                  |
|                                                                                   |
| USER: "Optimize my bench press form to hit 100kg safely with dumbbells."          |
|                                                                                   |
| AI: "TACTICAL FORM ADJUSTMENT: Retract scapula 100%, drive feet into floor, keep   |
|     elbows tucked at 45 degrees. LEVEL UP. NO LIMITS."                            |
+-----------------------------------------------------------------------------------+
```

### 3. 🔐 Smart Email Verification & Auth Modal
*Authentication console featuring Firebase Auth with spam/junk deliverability instructions, 60-second resend cooldown timer, and real-time status check.*

```
+-----------------------------------------------------------------------------------+
|                            [XERON LOGO]                                           |
|                         VERIFY YOUR EMAIL                                         |
|                 CHECK YOUR INBOX & SPAM/JUNK FOLDER                               |
+-----------------------------------------------------------------------------------+
|  ✉ We've sent a verification email to: athlete@xeron.fit     [ PENDING ]          |
|                                                                                   |
|  📁 Where to check:                                                               |
|  • Inbox: Look for "Verify your XERON account"                                    |
|  • Spam/Junk: If located in Spam, mark as "Report not spam"                      |
|  • Promotions / Updates: Check secondary tabs for Gmail / Outlook                 |
|                                                                                   |
|  [ 🛡️ I'VE VERIFIED MY EMAIL ]                                                    |
|                                                                                   |
|  Didn't receive it?  [ 🔄 RESEND EMAIL (45s) ]                                     |
+-----------------------------------------------------------------------------------+
```

---

## 🚀 How to Run the Project Locally

### Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/xeron-fitness.git
cd xeron-fitness
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root directory (you can copy from `.env.example`):
```bash
cp .env.example .env
```

Add your **Google Gemini API Key** inside `.env`:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
NODE_ENV=development
```

*(Note: If `GEMINI_API_KEY` is not set, the app will run gracefully using offline fallback tactical coaching responses).*

### 4. Start the Local Development Server
```bash
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

### 5. Build for Production
To bundle the frontend with Vite and compile `server.ts` with esbuild for production deployment:
```bash
npm run build
npm start
```

---

## 📁 Email & Deliverability Guide

For production email deliverability and custom domain configuration (SPF, DKIM, DMARC), refer to the comprehensive setup guide in:
📄 **[FIREBASE_EMAIL_SETUP.md](FIREBASE_EMAIL_SETUP.md)**

---

## 📜 License & Credits

* **Brand & Design System:** Designed with the **XERON Black × Crimson Red × Metallic Silver** tactical aesthetic.
* **Developer:** Built with passion for athletes and gamers worldwide.
* **License:** MIT License.

---
<p align="center"><strong>⚡ XERON MATRIX — COMPETE WITHOUT LIMITS ⚡</strong></p>
