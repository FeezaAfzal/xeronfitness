import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getWorkoutHistory, getDailyUserActivityByDate } from "../lib/storage";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from "recharts";
import { LineChart, Trophy, Dumbbell } from "lucide-react";

export const ProgressAnalyticsView: React.FC = () => {
  const { user, stats } = useAuth();
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "all">("7d");

  const workouts = getWorkoutHistory(user?.id || "");

  if (!user || !stats) return null;

  // Generate dynamic trend data based strictly on actual logged activity
  const generateTrendData = () => {
    const data = [];
    let days = 7;
    if (timeRange === "7d") {
      days = 7;
    } else if (timeRange === "30d") {
      days = 30;
    } else {
      if (user.createdAt) {
        const createdDate = new Date(user.createdAt);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - createdDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        days = Math.max(30, diffDays + 1);
      } else {
        days = 30;
      }
    }

    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const dateObj = new Date(now);
      dateObj.setDate(now.getDate() - i);
      
      const year = dateObj.getFullYear();
      const month = String(dateObj.getMonth() + 1).padStart(2, "0");
      const day = String(dateObj.getDate()).padStart(2, "0");
      const dateKey = `${year}-${month}-${day}`;
      const dateDisplayStr = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });

      const activity = getDailyUserActivityByDate(user.id, dateKey);

      data.push({
        date: dateDisplayStr,
        xp: activity.xp,
        mins: activity.mins,
      });
    }
    return data;
  };

  const chartData = generateTrendData();

  const totalXp = stats.totalXpEarned || 0;
  const totalWorkouts = Math.max(stats.totalWorkoutsCompleted || 0, workouts.length);
  const totalQuests = stats.totalQuestsCompleted || 0;
  const streakDays = stats.streakDays || 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-1">
            <LineChart className="w-4 h-4 text-red-500" />
            <span>XERON ATHLETIC PERFORMANCE ANALYTICS</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase">
            PROGRESS & METRICS ENGINE
          </h1>
          <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1">
            Level {stats.level} • Rank {stats.rank} • Total XP: {totalXp}
          </p>
        </div>

        {/* Time Range Filter */}
        <div className="flex items-center space-x-2 bg-neutral-900 border border-neutral-800 p-1.5 rounded-xl w-fit">
          {(["7d", "30d", "all"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                timeRange === range
                  ? "bg-red-600 text-white shadow-md shadow-red-600/40"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {range === "7d" ? "LAST 7 DAYS" : range === "30d" ? "30 DAYS" : "ALL TIME"}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-2xl shadow-xl">
          <div className="text-xs font-mono text-neutral-400 uppercase mb-1">TOTAL XP EARNED</div>
          <div className="text-2xl font-black font-mono text-red-500">{totalXp} XP</div>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-2xl shadow-xl">
          <div className="text-xs font-mono text-neutral-400 uppercase mb-1">WORKOUTS LOGGED</div>
          <div className="text-2xl font-black font-mono text-white">{totalWorkouts}</div>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-2xl shadow-xl">
          <div className="text-xs font-mono text-neutral-400 uppercase mb-1">QUESTS COMPLETED</div>
          <div className="text-2xl font-black font-mono text-red-400">{totalQuests}</div>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-2xl shadow-xl">
          <div className="text-xs font-mono text-neutral-400 uppercase mb-1">ACTIVE STREAK</div>
          <div className="text-2xl font-black font-mono text-amber-400">{streakDays} DAYS</div>
        </div>
      </div>

      {/* Chart 1: XP EARNED TREND */}
      <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
          <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-red-500" />
            <span>XP EARNED DAILY TREND</span>
          </h3>
          <span className="text-xs font-mono text-neutral-400">POINTS / DAY</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="xpGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="date" stroke="#737373" fontSize={10} fontFamily="monospace" />
              <YAxis stroke="#737373" fontSize={10} fontFamily="monospace" />
              <Tooltip
                contentStyle={{ backgroundColor: "#0a0a0a", borderColor: "#dc2626", borderRadius: "12px", color: "#ffffff", fontFamily: "monospace", fontSize: "12px" }}
              />
              <Area type="monotone" dataKey="xp" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#xpGlow)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: WORKOUT MINUTES PER DAY */}
      <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
          <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Dumbbell className="w-4 h-4 text-red-500" />
            <span>WORKOUT DURATION (MINUTES / DAY)</span>
          </h3>
          <span className="text-xs font-mono text-neutral-400">MINUTES</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="date" stroke="#737373" fontSize={10} fontFamily="monospace" />
              <YAxis stroke="#737373" fontSize={10} fontFamily="monospace" />
              <Tooltip
                contentStyle={{ backgroundColor: "#0a0a0a", borderColor: "#dc2626", borderRadius: "12px", color: "#ffffff", fontFamily: "monospace", fontSize: "12px" }}
              />
              <Bar dataKey="mins" fill="#dc2626" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
