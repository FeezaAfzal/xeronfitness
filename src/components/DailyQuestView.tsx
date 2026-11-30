import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getDailyQuestForToday, toggleQuestItem } from "../lib/storage";
import { DailyQuest } from "../types";
import { Target, Clock, CheckCircle2, Award, Flame, AlertTriangle } from "lucide-react";

interface DailyQuestViewProps {
  onTriggerCelebration: (title: string, xp: number) => void;
}

export const DailyQuestView: React.FC<DailyQuestViewProps> = ({ onTriggerCelebration }) => {
  const { user, stats, syncVersion, refreshUserData } = useAuth();

  const [quest, setQuest] = useState<DailyQuest>(() =>
    getDailyQuestForToday(user?.id || "", stats?.level || 1, user?.availableEquipment || [])
  );

  const [timeRemaining, setTimeRemaining] = useState("");
  const [isExpired, setIsExpired] = useState(quest.expired);

  useEffect(() => {
    if (user?.id) {
      const q = getDailyQuestForToday(user.id, stats?.level || 1, user.availableEquipment || []);
      setQuest(q);
      setIsExpired(q.expired);
    }
  }, [user?.id, stats?.level, syncVersion]);

  // Live Countdown Timer to Local Midnight
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(23, 59, 59, 999);
      const diffMs = midnight.getTime() - now.getTime();

      if (diffMs <= 0) {
        setTimeRemaining("00:00:00");
        setIsExpired(true);
      } else {
        const hours = String(Math.floor(diffMs / (1000 * 60 * 60))).padStart(2, "0");
        const minutes = String(Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
        const seconds = String(Math.floor((diffMs % (1000 * 60)) / 1000)).padStart(2, "0");
        setTimeRemaining(`${hours}:${minutes}:${seconds}`);
        setIsExpired(false);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!user || !stats) return null;

  const handleToggleItem = (itemId: string) => {
    if (isExpired) return;

    const res = toggleQuestItem(user.id, quest.id, itemId);
    if (res) {
      setQuest({ ...res.quest });
      refreshUserData();
      if (res.xpAwarded > 0) {
        onTriggerCelebration("QUEST COMPLETED!", res.xpAwarded);
      }
    }
  };

  const completedCount = quest.items.filter((i) => i.completed).length;
  const totalCount = quest.items.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/90 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-red-500 uppercase tracking-widest">
              <Target className="w-4 h-4 text-red-500" />
              <span>XERON DAILY TACTICAL QUESTS</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase mt-1">
              TODAY'S MISSION DIRECTIVE
            </h1>
            <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1">
              Personalized targets scaled for Level {stats.level} • {user.fitnessGoals.join(", ")}
            </p>
          </div>

          {/* Countdown Display */}
          <div className="bg-neutral-900/90 border border-red-900/80 px-4 py-3 rounded-xl flex items-center space-x-3 w-fit">
            <Clock className={`w-6 h-6 ${isExpired ? "text-red-500" : "text-red-500 animate-pulse"}`} />
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                EXPIRES IN
              </div>
              <div className={`text-xl font-black font-mono ${isExpired ? "text-neutral-500 line-through" : "text-white"}`}>
                {isExpired ? "DAILY QUEST EXPIRED" : timeRemaining}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-4 border-t border-neutral-800">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-300 mb-1.5">
            <span>MISSION PROGRESS: {completedCount} / {totalCount} ITEMS COMPLETED</span>
            <span className="font-bold text-red-400">
              {quest.xpClaimed} / {quest.totalXpAvailable} XP EARNED
            </span>
          </div>
          <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden border border-neutral-800 p-0.5">
            <div
              className="bg-gradient-to-r from-red-600 to-red-500 h-full rounded-full transition-all duration-500 shadow-sm shadow-red-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Expiration Warning Alert */}
      {isExpired && (
        <div className="p-4 rounded-xl bg-red-950/80 border border-red-600/80 text-red-200 text-xs font-mono flex items-center space-x-3">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
          <div>
            <span className="font-bold uppercase tracking-wider block">DAILY QUEST EXPIRED</span>
            <p className="text-neutral-300 mt-0.5">
              Today's mission timer expired at midnight. Expired quests cannot award XP, but your long-term Level {stats.level} and Rank {stats.rank} remain safe! New daily quests will unlock tomorrow at 00:00.
            </p>
          </div>
        </div>
      )}

      {/* Quest Items List */}
      <div className="space-y-4">
        {quest.items.map((item, index) => (
          <div
            key={item.id}
            className={`p-5 rounded-2xl border transition-all select-none ${
              item.completed
                ? "bg-red-950/20 border-red-900/60 text-neutral-300 shadow-md shadow-red-950/30"
                : isExpired
                ? "bg-neutral-950 border-neutral-900 opacity-60 cursor-not-allowed"
                : "bg-neutral-950 border-neutral-800 text-white"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start space-x-4">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={item.completed}
                  disabled={isExpired}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isExpired) handleToggleItem(item.id);
                  }}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all cursor-pointer pointer-events-auto shrink-0 mt-1 ${
                    item.completed
                      ? "bg-red-600 border-red-500 text-white shadow-sm shadow-red-600/50"
                      : isExpired
                      ? "bg-neutral-900 border-neutral-800 cursor-not-allowed"
                      : "bg-neutral-900 border-neutral-700 hover:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                  }`}
                >
                  {item.completed && <CheckCircle2 className="w-4 h-4 text-white pointer-events-none" />}
                </button>

                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-bold bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded text-neutral-400 uppercase">
                      TASK #{index + 1} • {item.category}
                    </span>
                    {item.completed && (
                      <span className="text-[10px] font-mono font-bold text-red-400 bg-red-950 border border-red-800 px-2 py-0.5 rounded uppercase flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3 text-red-500 inline" />
                        <span>COMPLETED</span>
                      </span>
                    )}
                  </div>
                  <h3 className={`text-base font-mono font-bold mt-1 transition-colors ${item.completed ? "line-through text-neutral-400" : "text-white"}`}>
                    {item.name}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 font-sans">
                    {item.instructions}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 self-end sm:self-center">
                <div className="text-right">
                  <div className={`text-xs font-mono font-bold ${item.completed ? "text-red-300" : "text-red-400"}`}>
                    +{item.xpReward} XP
                  </div>
                  <div className="text-[10px] font-mono text-neutral-500">
                    Target: {item.target} {item.unit}
                  </div>
                </div>

                {!isExpired && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleItem(item.id);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                      item.completed
                        ? "bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400"
                        : "bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-600/30"
                    }`}
                  >
                    {item.completed ? "COMPLETED ✓" : "MARK COMPLETE"}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
