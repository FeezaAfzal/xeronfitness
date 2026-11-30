import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserAchievements } from "../lib/storage";
import { Achievement } from "../types";
import { Trophy, Filter, Lock, CheckCircle2, Shield, Flame, Sparkles } from "lucide-react";

export const AchievementsView: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const achievements = getUserAchievements(user?.id || "");

  const categories = [
    "ALL",
    "level",
    "rank",
    "workout_count",
    "quest_count",
    "streak_days",
    "water_days",
    "routine_days",
    "total_xp",
    "total_reps",
    "water_ml",
  ];

  const categoryLabels: Record<string, string> = {
    ALL: "ALL ACHIEVEMENTS",
    level: "LEVEL MILESTONES",
    rank: "RANK ASCENSION",
    workout_count: "WORKOUT VOLUME",
    quest_count: "DAILY QUESTS",
    streak_days: "STREAK MASTERY",
    water_days: "HYDRATION GOALS",
    routine_days: "TIMETABLE DISCIPLINE",
    total_xp: "XP ACCUMULATION",
    total_reps: "REP VOLUME",
    water_ml: "WATER VOLUME",
  };

  const filtered = achievements.filter(
    (a) => selectedCategory === "ALL" || a.reqType === selectedCategory
  );

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = achievements.length;
  const percent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-amber-950/80 border border-amber-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-amber-500 uppercase tracking-widest mb-1">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>XERON ATHLETIC PRESTIGE & ACHIEVEMENTS</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase">
              ACHIEVEMENTS DIRECTORY
            </h1>
            <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1">
              Unlock metallic prestige badges across {totalCount}+ athletic milestones.
            </p>
          </div>

          <div className="bg-neutral-900/90 border border-amber-900/80 px-5 py-3 rounded-xl text-right w-fit">
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
              UNLOCKED PRESTIGE
            </span>
            <span className="text-2xl font-black font-mono text-amber-400">
              {unlockedCount} / {totalCount} ({percent}%)
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-6 pt-4 border-t border-neutral-800">
          <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden border border-neutral-800 p-0.5">
            <div
              className="bg-gradient-to-r from-amber-600 to-amber-400 h-full rounded-full transition-all duration-500 shadow-sm shadow-amber-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-amber-500 shrink-0 mr-1" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold uppercase whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? "bg-amber-600 text-white border border-amber-500 shadow-md shadow-amber-600/40"
                : "bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-400 border border-gray-300 dark:border-neutral-800 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {categoryLabels[cat] || cat}
          </button>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ach) => {
          const isUnlocked = ach.unlocked;
          const isMythic = ach.isMythic || ach.badgeStyle === "mythic";
          const reqVal = typeof ach.reqValue === "number" ? ach.reqValue : 1;
          const progPercent = Math.min(100, Math.round((ach.progress / ach.maxProgress) * 100));

          return (
            <div
              key={ach.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-4 shadow-xl ${
                isMythic
                  ? isUnlocked
                    ? "bg-amber-50/80 dark:bg-gradient-to-b dark:from-amber-950/80 dark:via-red-950/50 dark:to-neutral-950 border-amber-500/90 shadow-2xl shadow-amber-500/30 ring-1 ring-amber-500/60"
                    : "bg-white dark:bg-gradient-to-b dark:from-amber-950/30 dark:via-neutral-950 dark:to-neutral-950 border-amber-400/60 dark:border-amber-500/50 shadow-lg ring-1 ring-amber-400/30"
                  : isUnlocked
                  ? "bg-amber-50/60 dark:bg-gradient-to-b dark:from-neutral-950 dark:to-amber-950/20 border-amber-400/60 dark:border-amber-600/60 shadow-amber-950/10"
                  : "bg-white dark:bg-neutral-950 border-gray-200 dark:border-neutral-800/80 opacity-90 dark:opacity-70"
              }`}
            >
              <div className="flex items-start space-x-4">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                    isMythic
                      ? "bg-gradient-to-br from-amber-200/60 to-red-200/60 dark:from-amber-500/30 dark:to-red-600/30 border-amber-500 dark:border-amber-400 text-amber-700 dark:text-amber-300 shadow-md shadow-amber-500/30 ring-1 ring-amber-400/60"
                      : isUnlocked
                      ? "bg-amber-100 dark:bg-amber-500/20 border-amber-500 text-amber-600 dark:text-amber-400 shadow-md shadow-amber-500/20"
                      : "bg-gray-100 dark:bg-neutral-900 border-gray-200 dark:border-neutral-800 text-gray-400 dark:text-neutral-600"
                  }`}
                >
                  {isUnlocked ? (
                    <Trophy className="w-6 h-6" />
                  ) : isMythic ? (
                    <Sparkles className="w-6 h-6 text-amber-500 dark:text-amber-400 animate-pulse" />
                  ) : (
                    <Lock className="w-6 h-6" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                    {isMythic && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase bg-gradient-to-r from-amber-100 via-red-100 to-amber-100 dark:from-amber-950 dark:via-red-950 dark:to-amber-950 text-amber-800 dark:text-amber-300 border-amber-400 dark:border-amber-500/80 shadow-sm shadow-amber-500/20 flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                        <span>MYTHIC</span>
                      </span>
                    )}
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
                        isUnlocked
                          ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800"
                          : "bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-gray-300 border border-gray-300 dark:border-zinc-700"
                      }`}
                    >
                      {isUnlocked ? "UNLOCKED" : "LOCKED"}
                    </span>
                    <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold uppercase">
                      +{ach.xpReward} XP
                    </span>
                  </div>

                  <h3 className="text-base font-black font-mono text-gray-900 dark:text-amber-100 uppercase mt-1">
                    {ach.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 font-sans mt-0.5 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* Progress Bar for Locked / Date for Unlocked */}
              <div className="pt-3 border-t border-gray-200 dark:border-neutral-900">
                {isUnlocked ? (
                  <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Unlocked on {new Date(ach.unlockedAt || "").toLocaleDateString()}</span>
                  </span>
                ) : (
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-gray-600 dark:text-gray-400 mb-1">
                      <span>PROGRESS</span>
                      <span>
                        {ach.progress} / {ach.maxProgress} ({progPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden border border-gray-300 dark:border-neutral-800">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isMythic
                            ? "bg-gradient-to-r from-amber-500 to-red-500 shadow-sm shadow-amber-500"
                            : "bg-amber-600"
                        }`}
                        style={{ width: `${progPercent}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
