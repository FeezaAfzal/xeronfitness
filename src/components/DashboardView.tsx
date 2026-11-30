import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { 
  getDailyQuestForToday, 
  toggleQuestItem,
  getRoutineItems, 
  getRoutineCompletions, 
  getWaterLogForToday, 
  addWaterIntake,
  resetWaterIntake,
  getWorkoutHistory,
  getUserAchievements,
  getTodayDateString
} from "../lib/storage";
import { BRAND_LOGO_URL, getRankFromLevel, getTitleFromLevel } from "../lib/constants";
import { NavTab } from "./Sidebar";
import { 
  Shield, 
  Award, 
  Flame, 
  Target, 
  Clock, 
  Droplet, 
  Dumbbell, 
  Trophy, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Plus,
  RotateCcw
} from "lucide-react";

interface DashboardViewProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenShareModal: () => void;
  onOpenRankModal?: () => void;
  onOpenLevelModal?: () => void;
  onOpenTitleModal?: () => void;
  onTriggerCelebration?: (title: string, xp: number) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setActiveTab,
  onOpenShareModal,
  onOpenRankModal,
  onOpenLevelModal,
  onOpenTitleModal,
  onTriggerCelebration,
}) => {
  const { user, stats, syncVersion, refreshUserData } = useAuth();
  const activeTitle = stats ? getTitleFromLevel(stats.level) : null;
  const todayStr = getTodayDateString();

  const [quest, setQuest] = useState(() => getDailyQuestForToday(user?.id || "", stats?.level || 1, user?.availableEquipment || []));
  const [routineItems, setRoutineItems] = useState(() => getRoutineItems(user?.id || ""));
  const [completedRoutineIds, setCompletedRoutineIds] = useState(() => getRoutineCompletions(user?.id || "", todayStr));
  const [waterLog, setWaterLog] = useState(() => getWaterLogForToday(user?.id || "", user?.waterGoalMl || 2500));
  const [customWaterInput, setCustomWaterInput] = useState("");
  const [workouts, setWorkouts] = useState(() => getWorkoutHistory(user?.id || ""));
  const [achievements, setAchievements] = useState(() => getUserAchievements(user?.id || ""));

  const handleAddWater = (amountMl: number) => {
    if (!user) return;
    const targetMl = user.waterGoalMl || 2500;
    const res = addWaterIntake(user.id, amountMl, targetMl);
    setWaterLog({ ...res.waterLog });
    refreshUserData();

    if (res.goalReachedNow && onTriggerCelebration) {
      onTriggerCelebration("HYDRATION GOAL REACHED!", 50);
    }
  };

  const handleCustomAddWater = () => {
    const parsed = parseInt(customWaterInput, 10);
    if (isNaN(parsed) || parsed <= 0) return;
    handleAddWater(parsed);
    setCustomWaterInput("");
  };

  const handleResetWater = () => {
    if (!user) return;
    const targetMl = user.waterGoalMl || 2500;
    const resetLog = resetWaterIntake(user.id, targetMl);
    setWaterLog({ ...resetLog });
    refreshUserData();
  };

  const handleToggleQuestItem = (itemId: string) => {
    if (!user) return;
    const res = toggleQuestItem(user.id, quest.id, itemId);
    if (res) {
      setQuest({ ...res.quest });
      refreshUserData();
      if (res.xpAwarded > 0 && onTriggerCelebration) {
        onTriggerCelebration("QUEST COMPLETED!", res.xpAwarded);
      }
    }
  };

  const [timeRemaining, setTimeRemaining] = useState("");
  const [showStreakResetNote, setShowStreakResetNote] = useState<boolean>(() => {
    if (!user?.id) return false;
    try {
      return sessionStorage.getItem(`xeron_streak_reset_${user.id}`) === "true";
    } catch (e) {
      return false;
    }
  });

  const handleDismissResetNote = () => {
    setShowStreakResetNote(false);
    if (user?.id) {
      try {
        sessionStorage.removeItem(`xeron_streak_reset_${user.id}`);
      } catch (e) {}
    }
  };

  useEffect(() => {
    if (user?.id) {
      const currentDay = getTodayDateString();
      setQuest(getDailyQuestForToday(user.id, stats?.level || 1, user.availableEquipment || []));
      setRoutineItems(getRoutineItems(user.id));
      setCompletedRoutineIds(getRoutineCompletions(user.id, currentDay));
      setWaterLog(getWaterLogForToday(user.id, user.waterGoalMl || 2500));
      setWorkouts(getWorkoutHistory(user.id));
      setAchievements(getUserAchievements(user.id));
    }
  }, [user?.id, user?.waterGoalMl, stats?.level, syncVersion]);

  // Live Countdown to Midnight Expiration
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(23, 59, 59, 999);
      const diffMs = midnight.getTime() - now.getTime();

      if (diffMs <= 0) {
        setTimeRemaining("DAILY QUEST EXPIRED");
      } else {
        const hours = String(Math.floor(diffMs / (1000 * 60 * 60))).padStart(2, "0");
        const minutes = String(Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
        const seconds = String(Math.floor((diffMs % (1000 * 60)) / 1000)).padStart(2, "0");
        setTimeRemaining(`${hours}:${minutes}:${seconds}`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!user || !stats) return null;

  // Next 3 upcoming routine items
  const upcomingRoutineItems = routineItems.slice(0, 3);

  // Recent unlocked achievements
  const recentAchievements = achievements.filter((a) => a.unlocked).slice(0, 3);

  // Calculate XP percentage to next level
  const xpPercent = Math.min(100, Math.round((stats.xp / stats.xpForNextLevel) * 100));

  // Water percentage
  const waterPercent = Math.min(100, Math.round((waterLog.amountMl / waterLog.targetMl) * 100));

  return (
    <div className="space-y-6 pb-12">
      {/* Banner / Welcome Hero */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl shadow-red-950/40">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center space-x-4">
            <img
              src={BRAND_LOGO_URL}
              alt="XERON Logo"
              className="h-16 w-auto rounded-xl object-contain border border-red-600/60 shadow-lg shadow-red-600/30"
            />
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest">
                  XERON COMMAND CENTER
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase mt-0.5">
                {user.playerName}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1 flex items-center space-x-1.5">
                <span>Title:</span>
                <button
                  onClick={onOpenTitleModal}
                  className={`font-bold font-mono transition-colors cursor-pointer hover:underline uppercase inline-flex items-center space-x-1 ${
                    activeTitle?.isSupreme
                      ? "text-amber-400 animate-pulse drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                      : "text-red-400 hover:text-red-300"
                  }`}
                  title="Click to view Title Directory & Milestones"
                >
                  <span>{activeTitle?.badge}</span>
                  <span>{activeTitle?.title}</span>
                </button>
              </p>
            </div>
          </div>

          <button
            onClick={onOpenShareModal}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-red-600/30 flex items-center justify-center space-x-2 w-full md:w-auto transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>SHARE MY XERON PROFILE</span>
          </button>
        </div>

        {/* Streak Reset Status Note Banner */}
        {showStreakResetNote && (
          <div className="bg-red-950/80 border border-red-700/80 text-red-200 text-xs font-mono p-3.5 rounded-xl flex items-center justify-between shadow-lg mt-4 animate-in fade-in slide-in-from-top duration-300">
            <div className="flex items-center space-x-2.5">
              <div className="p-1 rounded bg-red-900/60 border border-red-700/60 text-red-400 shrink-0">
                <Flame className="w-4 h-4 text-red-500 animate-pulse" />
              </div>
              <div>
                <span className="font-bold text-red-400 uppercase">Streak Reset:</span>{" "}
                <span>Missed yesterday's target. Start fresh today!</span>
              </div>
            </div>
            <button
              onClick={handleDismissResetNote}
              className="text-neutral-400 hover:text-white text-xs font-mono font-bold px-2 py-1 rounded hover:bg-neutral-800 transition-colors"
            >
              DISMISS ✕
            </button>
          </div>
        )}

        {/* Player Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-neutral-800/80">
          {/* Player Level Card - Clickable */}
          <div
            onClick={onOpenLevelModal}
            className="bg-neutral-900/90 hover:bg-neutral-800/90 border border-neutral-800 hover:border-amber-500/60 p-3.5 rounded-xl cursor-pointer transition-all hover:shadow-lg hover:shadow-amber-950/30 group relative overflow-hidden"
            title="Click to view Level & XP Progression"
          >
            <div className="flex items-center justify-between text-neutral-400 group-hover:text-amber-400 text-xs font-mono mb-1 transition-colors">
              <span>PLAYER LEVEL</span>
              <Award className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl font-black font-mono text-white group-hover:text-amber-300 transition-colors">
              LEVEL {stats.level}
            </div>
            <div className="text-[10px] font-mono text-amber-500/80 mt-1 flex items-center space-x-1 opacity-80 group-hover:opacity-100">
              <span>View XP Table</span>
              <span>→</span>
            </div>
          </div>

          {/* Player Rank Card - Clickable */}
          <div
            onClick={onOpenRankModal}
            className="bg-neutral-900/90 hover:bg-neutral-800/90 border border-neutral-800 hover:border-red-600/60 p-3.5 rounded-xl cursor-pointer transition-all hover:shadow-lg hover:shadow-red-950/30 group relative overflow-hidden"
            title="Click to view Rank Ascension System"
          >
            <div className="flex items-center justify-between text-neutral-400 group-hover:text-red-400 text-xs font-mono mb-1 transition-colors">
              <span>PLAYER RANK</span>
              <Shield className="w-4 h-4 text-red-500 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl font-black font-mono text-red-500 group-hover:text-red-400 transition-colors">
              {getRankFromLevel(stats.level) === "XERON TITAN"
                ? "XERON TITAN"
                : getRankFromLevel(stats.level) === "S-RANK"
                ? "S-RANK"
                : `${getRankFromLevel(stats.level)} RANK`}
            </div>
            <div className="text-[10px] font-mono text-red-500/80 mt-1 flex items-center space-x-1 opacity-80 group-hover:opacity-100">
              <span>View Ranks</span>
              <span>→</span>
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border transition-all ${
              stats.streakDays > 0
                ? "bg-neutral-900/90 border-red-900/80 shadow-md shadow-red-950/30"
                : "bg-neutral-900/60 border-neutral-800"
            }`}
          >
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono mb-1">
              <span>CURRENT STREAK</span>
              <Flame
                className={`w-4 h-4 ${
                  stats.streakDays > 0
                    ? "text-red-500 animate-pulse filter drop-shadow-[0_0_8px_rgba(239,68,68,0.9)]"
                    : "text-neutral-600"
                }`}
              />
            </div>
            <div
              className={`text-2xl font-black font-mono ${
                stats.streakDays > 0 ? "text-red-400" : "text-neutral-500"
              }`}
            >
              {stats.streakDays} {stats.streakDays === 1 ? "DAY" : "DAYS"}
            </div>
          </div>

          <div className="bg-neutral-900/90 border border-neutral-800 p-3.5 rounded-xl">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono mb-1">
              <span>TOTAL WORKOUTS</span>
              <Dumbbell className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="text-2xl font-black font-mono text-white">
              {stats.totalWorkoutsCompleted}
            </div>
          </div>
        </div>

        {/* XP Progress Bar - Clickable */}
        <div
          onClick={onOpenLevelModal}
          className="mt-4 cursor-pointer group p-2 rounded-xl hover:bg-neutral-900/60 transition-colors border border-transparent hover:border-neutral-800"
          title="Click to view Level & XP Progression"
        >
          <div className="flex justify-between items-center text-xs font-mono text-neutral-300 mb-1.5">
            <span className="group-hover:text-amber-400 transition-colors flex items-center space-x-1">
              <span>XP PROGRESS TO LEVEL {stats.level + 1}</span>
              <span className="text-[10px] text-amber-500 font-bold ml-1">(Click for detail)</span>
            </span>
            <span className="font-bold text-red-400 group-hover:text-amber-400 transition-colors">
              {stats.xp} / {stats.xpForNextLevel} XP ({xpPercent}%)
            </span>
          </div>
          <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden border border-neutral-800 p-0.5">
            <div
              className="bg-gradient-to-r from-red-700 via-red-600 to-red-500 group-hover:from-amber-600 group-hover:via-amber-500 group-hover:to-amber-400 h-full rounded-full transition-all duration-500 shadow-sm shadow-red-500"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Daily Quests & Today's Routine */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* TODAY'S DAILY QUEST SUMMARY */}
        <div className="bg-neutral-950 border border-neutral-800 hover:border-red-900/60 p-6 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-900">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-red-500" />
              <h2 className="text-base font-mono font-bold text-white uppercase tracking-wider">
                TODAY'S DAILY QUEST
              </h2>
            </div>
            <div className="flex items-center space-x-1.5 bg-red-950/60 border border-red-800/60 px-2.5 py-1 rounded-lg text-xs font-mono font-bold text-red-400">
              <Clock className="w-3.5 h-3.5 text-red-500" />
              <span>{timeRemaining}</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {quest.items.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className={`p-3.5 rounded-xl border flex items-center justify-between transition-all select-none ${
                  item.completed
                    ? "bg-red-950/30 border-red-900/60 text-neutral-300 shadow-sm shadow-red-900/20"
                    : "bg-neutral-900/80 border-neutral-800 text-white"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={item.completed}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleQuestItem(item.id);
                    }}
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all cursor-pointer pointer-events-auto shrink-0 ${
                      item.completed
                        ? "bg-red-600 border-red-500 text-white shadow-sm shadow-red-600/50"
                        : "bg-neutral-800 border-neutral-700 hover:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                    }`}
                  >
                    {item.completed && <CheckCircle2 className="w-3.5 h-3.5 text-white pointer-events-none" />}
                  </button>
                  <span className={`text-xs font-mono font-semibold transition-colors ${item.completed ? "line-through text-neutral-400" : "text-white"}`}>
                    {item.name}
                  </span>
                </div>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded transition-colors ${
                  item.completed
                    ? "text-red-300 bg-red-950/80 border border-red-800/80"
                    : "text-red-400 bg-red-950/60 border border-red-900/60"
                }`}>
                  +{item.xpReward} XP
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTab("daily_quest")}
            className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-900 text-xs font-mono font-bold text-red-400 uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
          >
            <span>VIEW ALL QUESTS ({quest.items.filter((i) => i.completed).length}/{quest.items.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* TODAY'S ROUTINE SECTION */}
        <div className="bg-neutral-950 border border-neutral-800 hover:border-red-900/60 p-6 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-900">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-red-500" />
              <h2 className="text-base font-mono font-bold text-white uppercase tracking-wider">
                TODAY'S ROUTINE
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-400">
              {completedRoutineIds.length} / {routineItems.length} COMPLETED
            </span>
          </div>

          <div className="space-y-2.5">
            {upcomingRoutineItems.map((item) => {
              const isCompleted = completedRoutineIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                    isCompleted
                      ? "bg-red-950/30 border-red-900/60 text-neutral-400"
                      : "bg-neutral-900/80 border-neutral-800 text-white"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono font-bold text-red-400 bg-neutral-950 border border-neutral-800 px-2 py-1 rounded">
                      {item.time}
                    </span>
                    <div>
                      <h4 className={`text-xs font-mono font-bold ${isCompleted ? "line-through text-neutral-500" : "text-white"}`}>
                        {item.title}
                      </h4>
                      <p className="text-[10px] font-mono text-neutral-400">
                        Category: {item.category}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      isCompleted
                        ? "bg-red-900/40 border-red-700 text-red-300"
                        : "bg-neutral-800 border-neutral-700 text-neutral-400"
                    }`}
                  >
                    {isCompleted ? "COMPLETED" : "UPCOMING"}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setActiveTab("my_routine")}
            className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-red-900 text-xs font-mono font-bold text-red-400 uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
          >
            <span>VIEW FULL ROUTINE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Secondary Dashboard Row: Hydration & Recent Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* HYDRATION PROGRESS */}
        <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-900">
            <div className="flex items-center space-x-2">
              <Droplet className="w-5 h-5 text-blue-500" />
              <h2 className="text-base font-mono font-bold text-white uppercase tracking-wider">
                HYDRATION STATUS
              </h2>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-blue-400 font-bold">
                {waterLog.amountMl} / {waterLog.targetMl} ML
              </span>
              <button
                type="button"
                onClick={handleResetWater}
                title="Reset today's water intake"
                className="p-1 rounded text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900 transition-colors"
                aria-label="Reset water intake"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div>
            <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden border border-neutral-800 p-0.5">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500 shadow-sm shadow-blue-500"
                style={{ width: `${waterPercent}%` }}
              />
            </div>
            <p className="text-xs font-mono text-neutral-400 mt-2">
              Daily target: {waterLog.targetMl} ml • {waterLog.amountMl >= waterLog.targetMl ? "Goal achieved for today!" : `${Math.max(0, waterLog.targetMl - waterLog.amountMl)} ml remaining`}
            </p>
          </div>

          {/* Quick-add & Custom Inline Controls */}
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleAddWater(250)}
                className="py-2 px-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-600/80 text-white font-mono font-bold text-xs flex flex-col items-center justify-center transition-all group cursor-pointer"
              >
                <span className="text-blue-400 font-bold group-hover:scale-105 transition-transform">+250 ML</span>
                <span className="text-[9px] text-neutral-500 font-sans uppercase font-normal">Glass</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddWater(500)}
                className="py-2 px-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-600/80 text-white font-mono font-bold text-xs flex flex-col items-center justify-center transition-all group cursor-pointer"
              >
                <span className="text-blue-400 font-bold group-hover:scale-105 transition-transform">+500 ML</span>
                <span className="text-[9px] text-neutral-500 font-sans uppercase font-normal">Bottle</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddWater(750)}
                className="py-2 px-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-600/80 text-white font-mono font-bold text-xs flex flex-col items-center justify-center transition-all group cursor-pointer"
              >
                <span className="text-blue-400 font-bold group-hover:scale-105 transition-transform">+750 ML</span>
                <span className="text-[9px] text-neutral-500 font-sans uppercase font-normal">Large Bottle</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <input
                  type="number"
                  min="1"
                  max="5000"
                  value={customWaterInput}
                  onChange={(e) => setCustomWaterInput(e.target.value)}
                  placeholder="Custom ml"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleCustomAddWater();
                    }
                  }}
                  className="w-full bg-neutral-900/90 border border-neutral-800 focus:border-blue-600 rounded-xl px-3 py-2 text-xs text-white font-mono placeholder:text-neutral-600 focus:outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-neutral-500 pointer-events-none">
                  ML
                </span>
              </div>
              <button
                type="button"
                onClick={handleCustomAddWater}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-1 shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>ADD</span>
              </button>
            </div>
          </div>
        </div>

        {/* RECENT UNLOCKED ACHIEVEMENTS */}
        <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-900">
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h2 className="text-base font-mono font-bold text-white uppercase tracking-wider">
                RECENT UNLOCKED ACHIEVEMENTS
              </h2>
            </div>
            <span className="text-xs font-mono text-amber-500 font-bold">
              {achievements.filter((a) => a.unlocked).length} / {achievements.length}
            </span>
          </div>

          {recentAchievements.length === 0 ? (
            <div className="text-xs font-mono text-neutral-500 text-center py-4 border border-dashed border-neutral-800 rounded-xl">
              Complete workouts and quests to unlock achievements!
            </div>
          ) : (
            <div className="space-y-2">
              {recentAchievements.map((ach) => (
                <div
                  key={ach.id}
                  className="p-3 bg-neutral-900/90 border border-amber-900/40 rounded-xl flex items-center space-x-3"
                >
                  <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <h4 className="text-xs font-mono font-bold text-white">
                      {ach.title}
                    </h4>
                    <p className="text-[10px] font-mono text-neutral-400">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => setActiveTab("achievements")}
            className="w-full py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
          >
            <span>VIEW ALL 50+ ACHIEVEMENTS</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
