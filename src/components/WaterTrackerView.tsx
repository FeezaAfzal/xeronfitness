import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getWaterLogForToday, addWaterIntake } from "../lib/storage";
import { Droplet, Plus, Award, CheckCircle2 } from "lucide-react";

interface WaterTrackerViewProps {
  onTriggerCelebration: (title: string, xp: number) => void;
}

export const WaterTrackerView: React.FC<WaterTrackerViewProps> = ({ onTriggerCelebration }) => {
  const { user, refreshUserData } = useAuth();

  const [waterLog, setWaterLog] = useState(() =>
    getWaterLogForToday(user?.id || "", user?.waterGoalMl || 2500)
  );

  const [customAmount, setCustomAmount] = useState(250);

  if (!user) return null;

  const handleAddWater = (amountMl: number) => {
    const res = addWaterIntake(user.id, amountMl, user.waterGoalMl || 2500);
    setWaterLog({ ...res.waterLog });
    refreshUserData();

    if (res.goalReachedNow) {
      onTriggerCelebration("HYDRATION GOAL REACHED!", 50);
    }
  };

  const percent = Math.min(100, Math.round((waterLog.amountMl / waterLog.targetMl) * 100));

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-blue-950/80 border border-blue-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-blue-400 uppercase tracking-widest mb-1">
          <Droplet className="w-4 h-4 text-blue-400" />
          <span>XERON ATHLETIC HYDRATION ENGINE</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase">
          DAILY WATER TRACKER
        </h1>
        <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1">
          Target Goal: {waterLog.targetMl} ml • Reaching daily goal awards +50 XP
        </p>

        {/* Progress Bar */}
        <div className="mt-6 pt-4 border-t border-neutral-800">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-300 mb-1.5">
            <span>INTAKE: {waterLog.amountMl} / {waterLog.targetMl} ML</span>
            <span className="font-bold text-blue-400">{percent}% REACHED</span>
          </div>
          <div className="w-full bg-neutral-900 h-4 rounded-full overflow-hidden border border-neutral-800 p-0.5">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-500 shadow-sm shadow-blue-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick Add Buttons */}
      <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl space-y-4 shadow-xl">
        <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
          QUICK LOG WATER INTAKE
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => handleAddWater(250)}
            className="p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-600 text-white font-mono font-bold text-xs uppercase flex flex-col items-center justify-center space-y-1 transition-all"
          >
            <Droplet className="w-5 h-5 text-blue-400" />
            <span>+250 ML</span>
            <span className="text-[10px] text-neutral-500">GLASS</span>
          </button>

          <button
            onClick={() => handleAddWater(500)}
            className="p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-600 text-white font-mono font-bold text-xs uppercase flex flex-col items-center justify-center space-y-1 transition-all"
          >
            <Droplet className="w-5 h-5 text-blue-400" />
            <span>+500 ML</span>
            <span className="text-[10px] text-neutral-500">BOTTLE</span>
          </button>

          <button
            onClick={() => handleAddWater(750)}
            className="p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-600 text-white font-mono font-bold text-xs uppercase flex flex-col items-center justify-center space-y-1 transition-all"
          >
            <Droplet className="w-5 h-5 text-blue-400" />
            <span>+750 ML</span>
            <span className="text-[10px] text-neutral-500">LARGE BOTTLE</span>
          </button>

          <button
            onClick={() => handleAddWater(1000)}
            className="p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-600 text-white font-mono font-bold text-xs uppercase flex flex-col items-center justify-center space-y-1 transition-all"
          >
            <Droplet className="w-5 h-5 text-blue-400" />
            <span>+1000 ML</span>
            <span className="text-[10px] text-neutral-500">SHAKER / FLASK</span>
          </button>
        </div>

        {/* Custom Input */}
        <div className="pt-4 border-t border-neutral-900 flex items-center space-x-3">
          <div className="flex-1">
            <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">
              CUSTOM AMOUNT (ML)
            </label>
            <input
              type="number"
              step="50"
              value={customAmount}
              onChange={(e) => setCustomAmount(Number(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-800 focus:border-blue-600 rounded-xl px-4 py-2 text-xs font-mono text-white"
            />
          </div>

          <button
            onClick={() => handleAddWater(customAmount)}
            className="mt-5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-md shadow-blue-600/30"
          >
            <Plus className="w-4 h-4" />
            <span>LOG INTAKE</span>
          </button>
        </div>
      </div>

      {/* Today's Intake History */}
      <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl space-y-4 shadow-xl">
        <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
          TODAY'S INTAKE LOGS
        </h3>

        {waterLog.logs.length === 0 ? (
          <p className="text-xs font-mono text-neutral-500 py-4 text-center border border-dashed border-neutral-900 rounded-xl">
            No water intake logged yet today.
          </p>
        ) : (
          <div className="space-y-2">
            {waterLog.logs.map((log, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs font-mono"
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span className="text-white font-bold">+{log.amountMl} ml logged</span>
                </div>
                <span className="text-neutral-500">{log.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
