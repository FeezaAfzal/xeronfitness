import React from "react";
import { Award, X, Sparkles, CheckCircle2, Flame, Dumbbell, Target, Droplet } from "lucide-react";
import { getXpForLevel } from "../lib/constants";

interface PlayerLevelModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLevel: number;
  currentXp: number;
  xpForNextLevel: number;
  totalXpEarned: number;
}

export const PlayerLevelModal: React.FC<PlayerLevelModalProps> = ({
  isOpen,
  onClose,
  currentLevel,
  currentXp,
  xpForNextLevel,
  totalXpEarned,
}) => {
  if (!isOpen) return null;

  const xpPercent = Math.min(100, Math.round((currentXp / xpForNextLevel) * 100));
  const xpNeeded = Math.max(0, xpForNextLevel - currentXp);

  // Generate Progression Table for Levels 1 to 100
  const levelTableData = Array.from({ length: 100 }, (_, i) => {
    const level = i + 1;
    const requiredXp = getXpForLevel(level);

    // Calculate cumulative XP
    let cumulative = 0;
    for (let l = 1; l <= level; l++) {
      cumulative += getXpForLevel(l);
    }

    let rankTier = "E-Rank";
    if (level >= 100) rankTier = "XERON Titan";
    else if (level >= 76) rankTier = "S-Rank";
    else if (level >= 51) rankTier = "A-Rank";
    else if (level >= 31) rankTier = "B-Rank";
    else if (level >= 16) rankTier = "C-Rank";
    else if (level >= 6) rankTier = "D-Rank";

    return {
      level,
      requiredXp,
      cumulative,
      rankTier,
    };
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-neutral-950 border border-gray-200 dark:border-red-900/60 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-red-950/30 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-neutral-900 flex items-center justify-between sticky top-0 bg-white/95 dark:bg-neutral-950/95 backdrop-blur z-10">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800/60 text-amber-600 dark:text-amber-500">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black font-mono text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                <span>PLAYER LEVEL & XP PROGRESSION TABLE</span>
              </h2>
              <p className="text-xs font-mono text-gray-600 dark:text-gray-400 mt-0.5">
                Level requirements, current XP progress, and earning breakdown
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 text-gray-500 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white hover:border-red-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Current Level Progress Card */}
          <div className="bg-amber-50/80 dark:bg-neutral-900/90 border border-amber-300 dark:border-amber-900/60 p-5 rounded-xl space-y-3 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-amber-200 dark:border-neutral-800">
              <div>
                <div className="text-[10px] font-mono text-amber-700 dark:text-amber-500 font-bold uppercase tracking-widest">
                  YOUR CURRENT STATUS
                </div>
                <div className="text-xl font-black font-mono text-gray-900 dark:text-white">
                  LEVEL {currentLevel} ATHLETE
                </div>
              </div>

              <div className="text-left sm:text-right">
                <div className="text-[10px] font-mono text-gray-500 dark:text-neutral-400 uppercase">
                  TOTAL XP EARNED
                </div>
                <div className="text-base font-black font-mono text-amber-600 dark:text-amber-400">
                  {totalXpEarned.toLocaleString()} XP
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs font-mono text-gray-700 dark:text-neutral-300 mb-1.5">
                <span>LEVEL {currentLevel} → LEVEL {currentLevel + 1} PROGRESS</span>
                <span className="font-bold text-amber-700 dark:text-amber-400">
                  {currentXp} / {xpForNextLevel} XP ({xpPercent}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-neutral-950 h-3.5 rounded-full overflow-hidden border border-gray-300 dark:border-neutral-800 p-0.5">
                <div
                  className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 h-full rounded-full transition-all duration-500 shadow-sm shadow-amber-500"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
              <p className="text-[11px] font-mono text-gray-600 dark:text-gray-400 mt-2">
                Need <span className="text-amber-700 dark:text-amber-400 font-bold">{xpNeeded} XP</span> more to reach Level {currentLevel + 1}.
              </p>
            </div>
          </div>

          {/* XP Earning Methods Breakdown */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-gray-600 dark:text-neutral-400 uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-500" />
              <span>XP EARNING METHODS & FORMULA</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 dark:bg-neutral-900/60 border border-gray-200 dark:border-neutral-800 rounded-xl space-y-1">
                <div className="flex items-center space-x-2 text-red-600 dark:text-red-400 font-mono text-xs font-bold">
                  <Target className="w-4 h-4" />
                  <span>Daily Quests</span>
                </div>
                <div className="text-sm font-black font-mono text-gray-900 dark:text-white">+100 – +300 XP</div>
                <p className="text-[10px] font-mono text-gray-500 dark:text-neutral-400">Per completed daily objective.</p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-neutral-900/60 border border-gray-200 dark:border-neutral-800 rounded-xl space-y-1">
                <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold">
                  <Dumbbell className="w-4 h-4" />
                  <span>Workouts</span>
                </div>
                <div className="text-sm font-black font-mono text-gray-900 dark:text-white">+150 – +500 XP</div>
                <p className="text-[10px] font-mono text-gray-500 dark:text-neutral-400">Based on volume & exercise intensity.</p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-neutral-900/60 border border-gray-200 dark:border-neutral-800 rounded-xl space-y-1">
                <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-mono text-xs font-bold">
                  <Droplet className="w-4 h-4" />
                  <span>Hydration Goal</span>
                </div>
                <div className="text-sm font-black font-mono text-gray-900 dark:text-white">+50 – +100 XP</div>
                <p className="text-[10px] font-mono text-gray-500 dark:text-neutral-400">Reaching 100% daily water target.</p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-neutral-900/60 border border-gray-200 dark:border-neutral-800 rounded-xl space-y-1">
                <div className="flex items-center space-x-2 text-orange-600 dark:text-orange-400 font-mono text-xs font-bold">
                  <Flame className="w-4 h-4" />
                  <span>Daily Streaks</span>
                </div>
                <div className="text-sm font-black font-mono text-gray-900 dark:text-white">+50 XP / day</div>
                <p className="text-[10px] font-mono text-gray-500 dark:text-neutral-400">Consecutive activity streak bonus.</p>
              </div>

              <div className="p-3 bg-amber-50/50 dark:bg-neutral-900/60 border border-amber-200 dark:border-neutral-800 rounded-xl space-y-1 sm:col-span-2 lg:col-span-2">
                <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>Level Calculation Formula</span>
                </div>
                <div className="text-xs font-black font-mono text-gray-900 dark:text-white">
                  Required XP = Math.floor(100 × Level<sup>1.35</sup>)
                </div>
                <p className="text-[10px] font-mono text-gray-600 dark:text-neutral-400">Higher levels require exponentially greater effort and discipline.</p>
              </div>
            </div>
          </div>

          {/* Level Progression Table */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-gray-600 dark:text-neutral-400 uppercase tracking-wider">
              LEVEL PROGRESSION TABLE (LEVELS 1 - 100)
            </div>

            <div className="border border-gray-200 dark:border-neutral-800 rounded-xl overflow-hidden max-h-80 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100 dark:bg-neutral-900 sticky top-0 text-[10px] font-mono text-gray-600 dark:text-neutral-400 uppercase border-b border-gray-200 dark:border-neutral-800">
                  <tr>
                    <th className="p-2.5">LEVEL</th>
                    <th className="p-2.5">REQUIRED XP</th>
                    <th className="p-2.5 hidden sm:table-cell">CUMULATIVE XP</th>
                    <th className="p-2.5">RANK TIER</th>
                    <th className="p-2.5 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-neutral-900 text-xs font-mono">
                  {levelTableData.map((row) => {
                    const isCurrent = row.level === currentLevel;
                    const isUnlocked = row.level < currentLevel;

                    return (
                      <tr
                        key={row.level}
                        className={`transition-colors ${
                          isCurrent
                            ? "bg-amber-100/90 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-bold border-l-2 border-l-amber-500"
                            : isUnlocked
                            ? "text-gray-700 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-900/40"
                            : "text-gray-400 dark:text-neutral-600 hover:bg-gray-50 dark:hover:bg-neutral-900/20"
                        }`}
                      >
                        <td className="p-2.5 flex items-center space-x-1.5">
                          <span className={isCurrent ? "text-amber-700 dark:text-amber-400 font-black" : ""}>
                            LVL {row.level}
                          </span>
                        </td>
                        <td className="p-2.5">{row.requiredXp.toLocaleString()} XP</td>
                        <td className="p-2.5 hidden sm:table-cell text-gray-500 dark:text-neutral-500">
                          ~{row.cumulative.toLocaleString()} XP
                        </td>
                        <td className="p-2.5">
                          <span className="text-[10px] bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 px-2 py-0.5 rounded text-gray-800 dark:text-neutral-300">
                            {row.rankTier}
                          </span>
                        </td>
                        <td className="p-2.5 text-right">
                          {isCurrent ? (
                            <span className="text-[10px] font-bold text-amber-800 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 px-2 py-0.5 rounded">
                              CURRENT
                            </span>
                          ) : isUnlocked ? (
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center justify-end space-x-1">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>UNLOCKED</span>
                            </span>
                          ) : (
                            <span className="text-[10px] text-gray-400 dark:text-neutral-600">LOCKED</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
