import React from "react";
import { BRAND_NAME, BRAND_TAGLINE, BRAND_SUBTITLE, BRAND_LOGO_URL } from "../lib/constants";
import { Shield, Zap, Target, Bot, Trophy, Watch, ArrowRight, Flame, UserCheck } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface LandingPageProps {
  onStartJourney: () => void;
  onSignIn: () => void;
  onContinueAsGuest?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartJourney, onSignIn, onContinueAsGuest }) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden font-sans selection:bg-red-600 selection:text-white">
      {/* Background Energy Glow & Grid Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,#dc2626_0%,transparent_50%)] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Header Bar */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img
            src={BRAND_LOGO_URL}
            alt="XERON Brand Logo"
            className="h-10 w-auto rounded object-contain border border-red-600/50 shadow-md shadow-red-600/30"
          />
          <div>
            <span className="text-2xl font-black tracking-widest font-mono uppercase text-white">
              {BRAND_NAME}
            </span>
            <span className="block text-[10px] font-mono text-red-500 font-semibold tracking-widest uppercase">
              {BRAND_SUBTITLE}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-4">
          <ThemeToggle />
          <button
            onClick={onSignIn}
            className="px-5 py-2.5 rounded-lg border border-neutral-700 bg-neutral-900/80 hover:bg-neutral-800 text-sm font-mono font-bold uppercase tracking-wider text-neutral-200 hover:text-white transition-all"
          >
            SIGN IN
          </button>
          <button
            onClick={onStartJourney}
            className="hidden sm:flex items-center space-x-2 px-6 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-mono font-black uppercase tracking-wider shadow-lg shadow-red-600/40 hover:shadow-red-600/60 transition-all transform hover:-translate-y-0.5"
          >
            <span>START YOUR JOURNEY</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-6 pt-12 pb-20 max-w-5xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-red-950/80 border border-red-700/60 text-red-400 text-xs font-mono font-bold tracking-widest uppercase mb-8 shadow-inner">
          <Flame className="w-4 h-4 text-red-500 animate-pulse" />
          <span>THE NEXT EVOLUTION OF ATHLETIC PROGRESSION</span>
        </div>

        <div className="mb-6">
          <img
            src={BRAND_LOGO_URL}
            alt="XERON Symbol"
            className="h-28 sm:h-36 w-auto mx-auto mb-6 rounded-xl object-contain border-2 border-red-600/80 shadow-2xl shadow-red-600/40"
          />
          <h1 className="text-5xl sm:text-7xl font-black font-mono tracking-tight text-white uppercase drop-shadow-lg">
            {BRAND_NAME}
          </h1>
          <p className="text-2xl sm:text-4xl font-black font-mono text-red-500 tracking-wider uppercase mt-2">
            {BRAND_TAGLINE}
          </p>
        </div>

        <p className="text-lg sm:text-2xl font-bold font-mono tracking-widest text-neutral-300 uppercase mb-10 max-w-2xl border-b border-red-950 pb-4">
          TRAIN. COMPLETE. LEVEL UP.
        </p>

        <p className="text-neutral-400 max-w-2xl text-sm sm:text-base leading-relaxed mb-10">
          An AI-powered fitness progression platform combining daily quest mechanics, real-time exercise biomechanics guides, personalized timetables, wearable activity synchronization, and rank ascension from E-Rank to ASCENDED Legend.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl">
          <button
            onClick={onStartJourney}
            className="w-full sm:w-auto flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-black text-sm tracking-wider uppercase shadow-xl shadow-red-600/40 hover:shadow-red-600/60 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 border border-red-500/50"
          >
            <span>START YOUR JOURNEY</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onSignIn}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-red-600 text-neutral-200 hover:text-white font-mono font-bold text-sm tracking-wider uppercase transition-all"
          >
            SIGN IN
          </button>
          {onContinueAsGuest && (
            <button
              onClick={onContinueAsGuest}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-neutral-700/80 bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 hover:text-white font-mono font-bold text-sm tracking-wider uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-amber-500 shrink-0" />
              <span>GUEST DEMO</span>
            </button>
          )}
        </div>

        {/* Rank Progression Ladder Preview */}
        <div className="mt-20 w-full bg-neutral-950/90 border border-red-950/80 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          <div className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-6 flex items-center justify-center space-x-2">
            <Shield className="w-4 h-4 text-red-500" />
            <span>XERON RANK ASCENSION SYSTEM</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { rank: "E-RANK", label: "Rookie", color: "text-gray-400 border-gray-700" },
              { rank: "D-RANK", label: "Challenger", color: "text-blue-400 border-blue-800" },
              { rank: "C-RANK", label: "Elite", color: "text-emerald-400 border-emerald-800" },
              { rank: "B-RANK", label: "Master", color: "text-amber-400 border-amber-800" },
              { rank: "A-RANK", label: "Apex", color: "text-orange-400 border-orange-800" },
              { rank: "S-RANK", label: "Supreme", color: "text-red-500 border-red-800" },
              { rank: "XERON TITAN", label: "Peak (Lvl 100+)", color: "text-amber-400 border-amber-500 shadow-md shadow-amber-500/30 animate-pulse" },
            ].map((r) => (
              <div
                key={r.rank}
                className={`bg-neutral-900/90 border ${r.color} p-3 rounded-xl flex flex-col items-center justify-center text-center`}
              >
                <span className={`text-xl font-black font-mono ${r.color.split(' ')[0]}`}>
                  {r.rank}
                </span>
                <span className="text-[10px] font-mono font-semibold text-neutral-400 uppercase mt-1">
                  {r.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <div className="bg-neutral-950/80 border border-neutral-800 hover:border-red-900/80 p-6 rounded-2xl transition-all">
            <div className="p-3 bg-red-950/50 border border-red-800/60 rounded-xl w-fit mb-4 text-red-500">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-mono font-bold text-white uppercase mb-2">
              Daily Quests & Expiration
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Receive adaptive daily quests tailored to your level, goals, and equipment. Complete them before midnight to claim XP and preserve your streak.
            </p>
          </div>

          <div className="bg-neutral-950/80 border border-neutral-800 hover:border-red-900/80 p-6 rounded-2xl transition-all">
            <div className="p-3 bg-red-950/50 border border-red-800/60 rounded-xl w-fit mb-4 text-red-500">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-mono font-bold text-white uppercase mb-2">
              XERON AI Tactical Coach
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Get real-time exercise feedback, motivational coaching, and customized nutrition guidance powered by Gemini models integrated directly into your player profile.
            </p>
          </div>

          <div className="bg-neutral-950/80 border border-neutral-800 hover:border-red-900/80 p-6 rounded-2xl transition-all">
            <div className="p-3 bg-red-950/50 border border-red-800/60 rounded-xl w-fit mb-4 text-red-500">
              <Watch className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-mono font-bold text-white uppercase mb-2">
              Wearable & Device Sync
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Synchronize step counts, active calories, distance, and workout metrics from Android Health Connect, Google Fit, Apple Health, and Wear OS devices.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-neutral-900 bg-neutral-950/90 py-8 text-center text-xs font-mono text-neutral-500">
        <p className="text-neutral-400 font-bold uppercase tracking-widest mb-1">
          {BRAND_NAME} — {BRAND_TAGLINE}
        </p>
        <p className="text-neutral-600">
          Official Web Platform • Contact: <a href="mailto:business.xeron@gmail.com" className="text-red-500 hover:underline">business.xeron@gmail.com</a>
        </p>
      </footer>
    </div>
  );
};
