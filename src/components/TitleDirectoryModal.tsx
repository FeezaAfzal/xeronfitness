import React from "react";
import { X, Award, Lock, CheckCircle2, Sparkles, Shield, ChevronRight } from "lucide-react";
import { PLAYER_TITLES, getTitleFromLevel, PlayerTitleInfo } from "../lib/constants";

interface TitleDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLevel: number;
}

export const TitleDirectoryModal: React.FC<TitleDirectoryModalProps> = ({
  isOpen,
  onClose,
  currentLevel,
}) => {
  if (!isOpen) return null;

  const activeTitle = getTitleFromLevel(currentLevel);

  // Find next title unlock if available
  const nextTitle = PLAYER_TITLES.find((t) => t.minLevel > currentLevel);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-white dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative space-y-5 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-neutral-800 pb-4 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-800/60 text-red-600 dark:text-red-500">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-mono font-black text-gray-900 dark:text-white uppercase tracking-tight flex items-center space-x-2">
                <span>TITLE DIRECTORY & MILESTONES</span>
              </h2>
              <p className="text-xs font-mono text-gray-600 dark:text-gray-400">
                Titles unlock automatically every 5 levels. Compete to reach Level 100+ Ascension.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white transition-colors p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-900"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Current Active Title Banner */}
        <div className="bg-red-50 dark:bg-gradient-to-r dark:from-red-950/90 dark:via-neutral-900 dark:to-neutral-950 border border-red-200 dark:border-red-700/60 p-4 rounded-xl shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center space-x-3 z-10">
            <span className="text-3xl">{activeTitle.badge}</span>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono font-bold bg-red-100 dark:bg-red-900/80 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700/60 px-2 py-0.5 rounded uppercase">
                  ACTIVE EQUIPPED TITLE
                </span>
                <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold">
                  LVL {currentLevel}
                </span>
              </div>
              <h3 className={`text-lg font-black font-mono tracking-tight uppercase mt-0.5 ${activeTitle.isSupreme ? "text-amber-600 dark:text-amber-400 animate-pulse drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "text-gray-900 dark:text-white"}`}>
                {activeTitle.title}
              </h3>
              <p className="text-xs font-mono text-gray-600 dark:text-neutral-300 mt-0.5">
                {activeTitle.description}
              </p>
            </div>
          </div>

          {nextTitle && (
            <div className="bg-white/90 dark:bg-neutral-950/80 border border-gray-200 dark:border-neutral-800 p-2.5 rounded-lg text-left sm:text-right shrink-0 z-10">
              <span className="text-[10px] font-mono text-gray-500 dark:text-neutral-400 block uppercase">NEXT UNLOCK AT LVL {nextTitle.minLevel}</span>
              <span className="text-xs font-mono font-bold text-red-600 dark:text-red-400 block mt-0.5">
                {nextTitle.badge} {nextTitle.title}
              </span>
              <span className="text-[10px] font-mono text-gray-500 block">
                {nextTitle.minLevel - currentLevel} level{nextTitle.minLevel - currentLevel > 1 ? "s" : ""} remaining
              </span>
            </div>
          )}
        </div>

        {/* Scrollable Titles Grid */}
        <div className="overflow-y-auto space-y-3 pr-1 flex-1 custom-scrollbar">
          <div className="text-xs font-mono font-bold text-gray-600 dark:text-neutral-400 uppercase tracking-wider mb-2">
            ALL ATHLETE TITLE MILESTONES (LEVEL 1 – 100+)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PLAYER_TITLES.map((t) => {
              const isUnlocked = currentLevel >= t.minLevel;
              const isCurrent = activeTitle.title === t.title;

              return (
                <div
                  key={t.title}
                  className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between space-y-2 relative overflow-hidden ${
                    t.isSupreme
                      ? isUnlocked
                        ? "bg-amber-50 dark:bg-gradient-to-r dark:from-red-950 dark:via-amber-950/60 dark:to-neutral-950 border-amber-400 dark:border-amber-500/80 shadow-lg"
                        : "bg-white dark:bg-neutral-950/80 border-amber-200 dark:border-amber-900/40 opacity-70"
                      : isCurrent
                      ? "bg-red-50 dark:bg-neutral-900 border-red-500 dark:border-red-600 shadow-md"
                      : isUnlocked
                      ? "bg-gray-50 dark:bg-neutral-900/70 border-gray-200 dark:border-neutral-800 hover:border-gray-300 dark:hover:border-neutral-700"
                      : "bg-white dark:bg-neutral-950 border-gray-200 dark:border-neutral-900 opacity-60"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-2xl">{t.badge}</span>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className={`text-xs font-black font-mono uppercase ${
                            t.isSupreme ? "text-amber-600 dark:text-amber-400 font-bold tracking-wider" : isUnlocked ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-neutral-400"
                          }`}>
                            {t.title}
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-gray-500 dark:text-neutral-400 mt-0.5">
                          {t.maxLevel ? `Levels ${t.minLevel} – ${t.maxLevel}` : `Level ${t.minLevel}+ (Supreme)`}
                        </div>
                      </div>
                    </div>

                    {isCurrent ? (
                      <span className="text-[9px] font-mono font-bold bg-red-600 text-white px-2 py-0.5 rounded uppercase tracking-wider shadow-sm flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    ) : isUnlocked ? (
                      <span className="text-[9px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.5 rounded flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span>UNLOCKED</span>
                      </span>
                    ) : (
                      <span className="text-[9px] font-mono font-semibold text-gray-500 dark:text-neutral-500 bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 px-2 py-0.5 rounded flex items-center space-x-1">
                        <Lock className="w-3 h-3 text-gray-400 dark:text-neutral-500" />
                        <span>LVL {t.minLevel}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] font-mono text-gray-600 dark:text-neutral-400 line-clamp-2">
                    {t.description}
                  </p>

                  {t.isSupreme && (
                    <div className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold flex items-center space-x-1 pt-1 border-t border-amber-200 dark:border-amber-900/40">
                      <Sparkles className="w-3 h-3 animate-spin text-amber-600 dark:text-amber-400" />
                      <span>ULTIMATE GOD TIER ASCENSION TITLE</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-gray-200 dark:border-neutral-800 shrink-0 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 border border-gray-200 dark:border-neutral-800 text-xs font-mono font-bold text-gray-700 hover:text-gray-900 dark:text-neutral-300 dark:hover:text-white uppercase transition-all"
          >
            CLOSE DIRECTORY
          </button>
        </div>
      </div>
    </div>
  );
};
