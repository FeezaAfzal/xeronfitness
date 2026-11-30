import React from "react";
import { Shield, X, CheckCircle2, ChevronRight, Award, Sparkles } from "lucide-react";
import { getRankFromLevel } from "../lib/constants";

interface PlayerRankModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRank: string;
  currentLevel: number;
}

export interface RankTierInfo {
  rank: string;
  name: string;
  levelRange: string;
  minLevel: number;
  maxLevel: number;
  title: string;
  benefits: string;
  badgeColor: string;
  borderColor: string;
  bgGlow: string;
}

export const RANK_TIERS: RankTierInfo[] = [
  {
    rank: "E",
    name: "E-Rank",
    levelRange: "Level 1 – Level 5",
    minLevel: 1,
    maxLevel: 5,
    title: "Rookie Athlete",
    benefits: "Standard quest access, basic routine tracking, entry-level workout library.",
    badgeColor: "text-neutral-400",
    borderColor: "border-neutral-700",
    bgGlow: "bg-neutral-900/40",
  },
  {
    rank: "D",
    name: "D-Rank",
    levelRange: "Level 6 – Level 15",
    minLevel: 6,
    maxLevel: 15,
    title: "Challenger",
    benefits: "Advanced quest multipliers, custom routine builder, wearable device syncing.",
    badgeColor: "text-blue-400",
    borderColor: "border-blue-900/60",
    bgGlow: "bg-blue-950/30",
  },
  {
    rank: "C",
    name: "C-Rank",
    levelRange: "Level 16 – Level 30",
    minLevel: 16,
    maxLevel: 30,
    title: "Elite Competitor",
    benefits: "XERON AI Coach custom programming, prestige profile badges, achievement bonuses.",
    badgeColor: "text-emerald-400",
    borderColor: "border-emerald-900/60",
    bgGlow: "bg-emerald-950/30",
  },
  {
    rank: "B",
    name: "B-Rank",
    levelRange: "Level 31 – Level 50",
    minLevel: 31,
    maxLevel: 50,
    title: "Master Athlete",
    benefits: "Custom macro meal plans, priority AI analysis, global leaderboard placement.",
    badgeColor: "text-amber-400",
    borderColor: "border-amber-900/60",
    bgGlow: "bg-amber-950/30",
  },
  {
    rank: "A",
    name: "A-Rank",
    levelRange: "Level 51 – Level 75",
    minLevel: 51,
    maxLevel: 75,
    title: "Apex Legend",
    benefits: "Apex badge aura, unlimited AI coach consultations, elite status styling.",
    badgeColor: "text-orange-400",
    borderColor: "border-orange-900/60",
    bgGlow: "bg-orange-950/30",
  },
  {
    rank: "S",
    name: "S-Rank",
    levelRange: "Level 76 – Level 99",
    minLevel: 76,
    maxLevel: 99,
    title: "Supreme Sovereign",
    benefits: "Supreme rank badge, 2.0x XP multiplier, legendary status.",
    badgeColor: "text-red-500",
    borderColor: "border-red-600",
    bgGlow: "bg-red-950/50",
  },
  {
    rank: "XERON TITAN",
    name: "XERON Titan",
    levelRange: "Level 100+",
    minLevel: 100,
    maxLevel: 999,
    title: "Ultimate Apex",
    benefits: "Exclusive metallic animated Titan badge, maximum XP multiplier, ultimate XERON prestige status.",
    badgeColor: "text-amber-400 animate-pulse",
    borderColor: "border-amber-500",
    bgGlow: "bg-gradient-to-r from-amber-950/60 via-red-950/60 to-neutral-900",
  },
];

export const PlayerRankModal: React.FC<PlayerRankModalProps> = ({
  isOpen,
  onClose,
  currentRank,
  currentLevel,
}) => {
  if (!isOpen) return null;

  const activeRank = getRankFromLevel(currentLevel);

  // Determine active tier based on calculated rank
  const activeTier = RANK_TIERS.find(
    (t) => t.rank === activeRank || (activeRank === 'S-RANK' && t.rank === 'S') || (activeRank === 'XERON TITAN' && t.rank === 'XERON TITAN')
  ) || (currentLevel >= 100 ? RANK_TIERS[6] : currentLevel >= 76 ? RANK_TIERS[5] : RANK_TIERS[0]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-neutral-950 border border-gray-200 dark:border-red-900/60 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-red-950/30 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-neutral-900 flex items-center justify-between sticky top-0 bg-white/95 dark:bg-neutral-950/95 backdrop-blur z-10">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-800/60 text-red-600 dark:text-red-500">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black font-mono text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                <span>XERON RANK ASCENSION SYSTEM</span>
              </h2>
              <p className="text-xs font-mono text-gray-600 dark:text-gray-400 mt-0.5">
                Level requirements & prestige status breakdown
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

        {/* Current User Status Banner */}
        <div className="p-6 space-y-6">
          <div className="bg-red-50 dark:bg-gradient-to-r dark:from-red-950/60 dark:via-neutral-900 dark:to-neutral-950 border border-red-200 dark:border-red-800/60 p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-red-600 dark:text-red-500 animate-pulse" />
              <div>
                <div className="text-[10px] font-mono text-red-600 dark:text-red-400 font-bold uppercase tracking-widest">
                  YOUR CURRENT PRESTIGE
                </div>
                <div className="text-lg font-black font-mono text-gray-900 dark:text-white flex items-center space-x-2">
                  <span>{activeTier.name} ({activeTier.title})</span>
                </div>
                <div className="text-xs font-mono text-gray-600 dark:text-gray-400">
                  Current Level: <span className="text-gray-900 dark:text-white font-bold">LVL {currentLevel}</span>
                </div>
              </div>
            </div>

            <span className="px-3 py-1 bg-red-600 text-white text-xs font-mono font-bold rounded-lg uppercase tracking-wider shadow-md shadow-red-600/30">
              ACTIVE RANK
            </span>
          </div>

          {/* Rank Breakdown List */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-gray-600 dark:text-neutral-400 uppercase tracking-wider">
              RANK TIER PROGRESSION HIERARCHY
            </div>

            {RANK_TIERS.map((tier) => {
              const isCurrentRank = currentLevel >= tier.minLevel && currentLevel <= tier.maxLevel;

              return (
                <div
                  key={tier.rank}
                  className={`p-4 rounded-xl border transition-all ${
                    isCurrentRank
                      ? `${tier.bgGlow} ${tier.borderColor} ring-1 ring-red-500/50 shadow-lg shadow-red-950/40`
                      : "bg-gray-50 dark:bg-neutral-900/60 border-gray-200 dark:border-neutral-800 hover:border-gray-300 dark:hover:border-neutral-700"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center space-x-2.5">
                      <Shield className={`w-5 h-5 ${tier.badgeColor}`} />
                      <span className={`text-sm font-black font-mono ${isCurrentRank ? "text-gray-900 dark:text-white" : "text-gray-800 dark:text-neutral-200"}`}>
                        {tier.name}
                      </span>
                      <span className="text-xs font-mono text-gray-500 dark:text-neutral-400">
                        • {tier.title}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-bold text-gray-700 dark:text-neutral-300 bg-gray-100 dark:bg-neutral-950 px-2.5 py-1 rounded border border-gray-200 dark:border-neutral-800">
                        {tier.levelRange}
                      </span>
                      {isCurrentRank && (
                        <span className="text-[10px] font-mono font-bold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950/80 border border-red-300 dark:border-red-800 px-2 py-0.5 rounded flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3 text-red-600 dark:text-red-500" />
                          <span>YOU ARE HERE</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs font-mono text-gray-600 dark:text-neutral-400 leading-relaxed pl-7">
                    <span className="text-gray-800 dark:text-neutral-300 font-semibold">Benefits:</span> {tier.benefits}
                  </p>
                </div>
              );
            })}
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
