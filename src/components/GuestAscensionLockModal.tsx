import React from "react";
import { Lock, Sparkles, Trophy, ArrowRight, ShieldCheck, Flame, Award } from "lucide-react";
import { UserStats } from "../types";
import { getRankFromLevel } from "../lib/constants";

interface GuestAscensionLockModalProps {
  isOpen: boolean;
  stats: UserStats | null;
  onSignUp: () => void;
  onSignIn: () => void;
}

export const GuestAscensionLockModal: React.FC<GuestAscensionLockModalProps> = ({
  isOpen,
  stats,
  onSignUp,
  onSignIn,
}) => {
  if (!isOpen) return null;

  const currentLevel = stats?.level || 6;
  const currentRank = getRankFromLevel(currentLevel);
  const totalXp = stats?.totalXpEarned || 500;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-in fade-in duration-300 select-none">
      <div className="bg-white dark:bg-neutral-950 border-2 border-red-600/80 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-[0_0_50px_rgba(220,38,38,0.4)] relative flex flex-col space-y-6 text-center overflow-hidden">
        {/* Top Glow & Decorative Pattern */}
        <div className="absolute -top-12 -left-12 w-40 h-40 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header Badge */}
        <div className="flex flex-col items-center justify-center space-y-3 z-10">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-amber-500 p-0.5 shadow-xl shadow-red-600/40 flex items-center justify-center animate-pulse">
              <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                <Flame className="w-8 h-8 text-amber-500" />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-red-600 text-white rounded-full p-1 shadow-md">
              <Lock className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-600 dark:text-amber-400 font-mono text-[10px] font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
              <span>E-RANK MASTERED • ASCENSION REACHED</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-mono font-black text-gray-900 dark:text-white uppercase tracking-tight">
              ASCENSION REACHED
            </h2>
            <p className="text-xs font-mono text-red-600 dark:text-red-400 font-bold uppercase tracking-wider">
              ACCOUNT REGISTRATION REQUIRED TO CONTINUE
            </p>
          </div>
        </div>

        {/* Main Banner Message */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-red-950/80 via-neutral-900 to-amber-950/80 border border-red-600/60 shadow-lg text-left space-y-2 z-10">
          <p className="text-sm font-mono text-gray-100 dark:text-gray-200 leading-relaxed font-semibold">
            🔥 <span className="font-black text-amber-400">CONGRATULATIONS ATHLETE!</span> You've mastered E-Rank! To unlock D-Rank, save your progress, and continue using XERON, create your free account now.
          </p>
        </div>

        {/* Guest Progress Summary Box */}
        <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-gray-50 dark:bg-neutral-900/90 border border-gray-200 dark:border-neutral-800 font-mono text-left z-10">
          <div>
            <span className="text-[10px] text-gray-500 dark:text-neutral-400 uppercase font-bold block">
              CURRENT LEVEL
            </span>
            <div className="text-lg font-black text-amber-600 dark:text-amber-400 flex items-center space-x-1 mt-0.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>LVL {currentLevel}</span>
            </div>
          </div>

          <div>
            <span className="text-[10px] text-gray-500 dark:text-neutral-400 uppercase font-bold block">
              TOTAL XP SAVED
            </span>
            <div className="text-lg font-black text-gray-900 dark:text-white flex items-center space-x-1 mt-0.5">
              <Award className="w-4 h-4 text-red-500" />
              <span>{totalXp.toLocaleString()} XP</span>
            </div>
          </div>

          <div className="col-span-2 pt-2 border-t border-gray-200 dark:border-neutral-800 flex items-center justify-between text-xs font-bold">
            <span className="text-gray-600 dark:text-neutral-400 uppercase">ASCENSION TARGET:</span>
            <span className="text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>D-RANK APPRENTICE ({currentRank})</span>
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 z-10">
          <button
            onClick={onSignUp}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-mono font-black text-sm uppercase tracking-wider shadow-lg shadow-red-600/50 hover:shadow-red-600/70 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer border border-red-400/50"
          >
            <span>CREATE FREE ACCOUNT / SAVE PROGRESS</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-xs font-mono text-gray-600 dark:text-neutral-400">
            Already have an account?{" "}
            <button
              onClick={onSignIn}
              className="text-red-600 dark:text-red-400 hover:underline font-bold uppercase cursor-pointer"
            >
              Sign In Here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
