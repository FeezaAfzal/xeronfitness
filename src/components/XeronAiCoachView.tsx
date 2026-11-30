import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Bot, Send, Loader2, Sparkles, User, Zap } from "lucide-react";
import { getGeminiClient } from "../lib/gemini";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export const XeronAiCoachView: React.FC = () => {
  const { user, stats } = useAuth();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg_init",
      sender: "ai",
      text: `GREETINGS ATHLETE ${user?.playerName?.toUpperCase() || ""}. I AM YOUR XERON TACTICAL AI COACH. I HAVE ANALYZED YOUR PROFILE (LEVEL ${stats?.level || 1}, RANK ${stats?.rank || "E"}, GOALS: ${user?.fitnessGoals.join(", ") || "General"}). HOW MAY I OPTIMIZE YOUR PROGRESSION TODAY?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (!user || !stats) return null;

  const quickPrompts = [
    "Optimize my workout for today based on my equipment",
    "How do I improve my push-up & squat depth form?",
    "Suggest a high-protein nutrition plan for my target weight",
    "What should I focus on to rank up to the next tier?",
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || isLoading) return;

    const userMsg: Message = {
      id: `msg_user_${Date.now()}`,
      sender: "user",
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsLoading(true);

    try {
      const ai = getGeminiClient();

      if (!ai) {
        const aiMsg: Message = {
          id: `msg_ai_${Date.now()}`,
          sender: "ai",
          text: `[XERON AI Coach offline mode] Hello ${user.playerName || "Warrior"}! As your XERON Coach, I recommend focusing on your daily workout target and hydration goals today. Maintain consistency to unlock your next rank!`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, aiMsg]);
        return;
      }

      const systemInstruction = `You are XERON AI COACH, an elite, high-performance athletic and fitness progression coach for the XERON platform.
Your persona is intense, highly encouraging, tactical, scientific, and motivating.
Brand Tagline: COMPETE WITHOUT LIMITS. Brand Motto: POWER • PASSION • PERFORMANCE.

User Context:
- Player Name: ${user.playerName || 'Athlete'}
- Age: ${user.age || 'Unspecified'}
- Height: ${user.heightCm ? user.heightCm + ' cm' : 'Unspecified'}
- Weight: ${user.weightKg ? user.weightKg + ' kg' : 'Unspecified'}
- Fitness Goal: ${user.fitnessGoals?.join(', ') || 'General Fitness'}
- Fitness Level: ${user.fitnessLevel || 'Intermediate'}
- Level: ${stats.level || 1}
- Rank: ${stats.rank || 'E'}
- Current Streak: ${stats.streak || 0} days
- Equipment Available: ${user.availableEquipment?.join(', ') || 'Bodyweight'}

Instructions:
1. Provide personalized, tactical, concise advice.
2. Address the user directly as ${user.playerName || 'Athlete'}.
3. Keep answers focused on workout strategy, motivation, recovery, form tips, or mental discipline.
4. Never give medical advice or prescribe medicine. Include a gentle safety disclaimer for extreme questions.
5. End with a high-energy XERON motivational sign-off when appropriate (e.g., "NO LIMITS.", "LEVEL UP.", "POWER ON.").`;

      const conversationHistory = messages.map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      }));

      const contents = [
        ...conversationHistory,
        { role: "user", parts: [{ text: messageText }] },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const aiReply = response.text || "Push beyond your limits today! Focus on clean rep execution and stay hydrated.";

      const aiMsg: Message = {
        id: `msg_ai_${Date.now()}`,
        sender: "ai",
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (e: any) {
      console.error("Gemini AI Coach Error:", e);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg_err_${Date.now()}`,
          sender: "ai",
          text: `Communication link interrupted. (${e?.message || "Verify connection"}).`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-5xl mx-auto bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border-b border-red-900/60 p-4 sm:p-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-red-950 border border-red-700/60 rounded-xl text-red-500 shadow-sm shadow-red-500">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black font-mono text-white uppercase tracking-wider flex items-center space-x-2">
              <span>XERON AI TACTICAL COACH</span>
              <span className="text-[10px] font-mono bg-red-900/60 text-red-300 border border-red-700/50 px-2 py-0.5 rounded">
                GEMINI POWERED
              </span>
            </h2>
            <p className="text-xs font-mono text-gray-300">
              Personalized form feedback, progression strategies, and nutritional intelligence
            </p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""
            }`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                msg.sender === "user"
                  ? "bg-neutral-800 text-white border border-neutral-700"
                  : "bg-red-950 text-red-400 border border-red-800"
              }`}
            >
              {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm font-sans leading-relaxed ${
                msg.sender === "user"
                  ? "bg-red-600 text-white rounded-tr-none font-mono"
                  : "bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-tl-none whitespace-pre-line"
              }`}
            >
              {msg.text}
              <span className="block text-[10px] font-mono text-neutral-400 mt-2 text-right opacity-70">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-red-950 text-red-400 border border-red-800 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-neutral-900 border border-neutral-800 px-4 py-3 rounded-2xl flex items-center space-x-2 text-xs font-mono text-neutral-400">
              <Loader2 className="w-4 h-4 animate-spin text-red-500" />
              <span>XERON AI IS ANALYZING BIOMETRICS & TRAINING DATA...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-4 py-2 bg-neutral-900/60 border-t border-neutral-900 overflow-x-auto flex items-center space-x-2 scrollbar-none">
        <Sparkles className="w-4 h-4 text-red-500 shrink-0 mr-1" />
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(qp)}
            disabled={isLoading}
            className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white whitespace-nowrap transition-all disabled:opacity-50"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Input Field */}
      <div className="p-4 bg-neutral-950 border-t border-neutral-900">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-3"
        >
          <input
            type="text"
            placeholder="Ask XERON AI Coach anything about form, workouts, macros..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-3 text-xs sm:text-sm text-white font-mono placeholder-neutral-500 focus:outline-none transition-all"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-lg shadow-red-600/30 flex items-center space-x-2 disabled:opacity-50 transition-all"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">SEND</span>
          </button>
        </form>
      </div>
    </div>
  );
};
