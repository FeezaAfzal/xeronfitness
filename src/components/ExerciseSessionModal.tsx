import React, { useState, useEffect } from "react";
import { Exercise, WorkoutSession } from "../types";
import { ExerciseDiagram } from "./ExerciseDiagram";
import { useAuth } from "../context/AuthContext";
import { saveWorkoutSession } from "../lib/storage";
import { X, Play, Pause, RotateCcw, Check, Dumbbell, Award, Flame, Clock } from "lucide-react";

interface ExerciseSessionModalProps {
  exercise: Exercise | null;
  onClose: () => void;
  onSessionFinished: (session: WorkoutSession, levelUp: boolean, rankUp: boolean) => void;
}

export const ExerciseSessionModal: React.FC<ExerciseSessionModalProps> = ({
  exercise,
  onClose,
  onSessionFinished,
}) => {
  const { user } = useAuth();

  const [setsCompleted, setSetsCompleted] = useState(0);
  const [repsDone, setRepsDone] = useState<number[]>([]);
  const [currentRepsInput, setCurrentRepsInput] = useState(exercise?.defaultReps || 12);
  const [weightUsed, setWeightUsed] = useState(0);

  // Timer states
  const [seconds, setSeconds] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Rest Timer states
  const [restSeconds, setRestSeconds] = useState(0);
  const [isResting, setIsResting] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isTimerActive) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive]);

  useEffect(() => {
    let restInterval: any = null;
    if (isResting && restSeconds > 0) {
      restInterval = setInterval(() => {
        setRestSeconds((r) => r - 1);
      }, 1000);
    } else if (restSeconds === 0) {
      setIsResting(false);
    }
    return () => clearInterval(restInterval);
  }, [isResting, restSeconds]);

  if (!exercise || !user) return null;

  const targetSets = exercise.defaultSets || 3;

  const handleStartTimer = () => {
    setIsTimerActive(true);
  };

  const handlePauseTimer = () => {
    setIsTimerActive(false);
  };

  const handleResetTimer = () => {
    setIsTimerActive(false);
    setSeconds(0);
  };

  const handleLogSet = () => {
    const updatedReps = [...repsDone, currentRepsInput];
    setRepsDone(updatedReps);
    setSetsCompleted((s) => s + 1);

    // Trigger Rest Timer (e.g. 45s)
    setRestSeconds(45);
    setIsResting(true);
  };

  const handleFinishWorkout = () => {
    setIsTimerActive(false);

    const totalRepsLogged = repsDone.reduce((a, b) => a + b, 0);
    const durationMins = Math.max(1, Math.round(seconds / 60));
    const xpEarned = exercise.xpReward * Math.max(1, setsCompleted);

    const session: WorkoutSession = {
      id: `wo_${Date.now()}`,
      userId: user.id,
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      category: exercise.category,
      setsCompleted: setsCompleted || 1,
      totalRepsCompleted: totalRepsLogged || exercise.defaultReps,
      durationMins,
      caloriesBurned: Math.round(durationMins * 7.5),
      xpEarned,
      completedAt: new Date().toISOString(),
    };

    const xpResult = saveWorkoutSession(user.id, session);
    onSessionFinished(session, xpResult.levelUp, xpResult.rankUp);
  };

  const formatTime = (totalSec: number) => {
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl bg-neutral-950 border border-red-900/80 rounded-2xl shadow-2xl shadow-red-950/80 my-auto flex flex-col max-h-[calc(100vh-2rem)] sm:max-h-[90vh] overflow-hidden relative">
        {/* Header - Permanently visible at top */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-neutral-900 shrink-0 bg-neutral-950 z-10">
          <div>
            <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest bg-red-950/60 border border-red-900/60 px-2 py-0.5 rounded">
              {exercise.category} • {exercise.difficulty}
            </span>
            <h2 className="text-xl sm:text-2xl font-black font-mono text-white uppercase mt-1 leading-tight">
              {exercise.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-900 transition-all shrink-0 ml-2"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Exercise Diagram / Visual Guide */}
          <div>
            <ExerciseDiagram exerciseName={exercise.name} imageUrl={exercise.imageUrl} />
          </div>

          {/* Instructions / Form Cues */}
          <div className="bg-neutral-900/90 border border-neutral-800 p-4 rounded-xl">
            <h4 className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider mb-1">
              CRITICAL BIOMECHANICS & FORM CUES:
            </h4>
            <p className="text-xs font-sans text-neutral-300 leading-relaxed">
              {exercise.instructions}
            </p>
          </div>

          {/* Workout Timer & Rest Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Active Workout Timer */}
            <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                SESSION TIMER
              </span>
              <span className="text-3xl font-black font-mono text-white mb-2">
                {formatTime(seconds)}
              </span>
              <div className="flex items-center space-x-2">
                {!isTimerActive ? (
                  <button
                    onClick={handleStartTimer}
                    className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase flex items-center space-x-1"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>START</span>
                  </button>
                ) : (
                  <button
                    onClick={handlePauseTimer}
                    className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold uppercase flex items-center space-x-1"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    <span>PAUSE</span>
                  </button>
                )}
                <button
                  onClick={handleResetTimer}
                  className="p-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Rest Timer */}
            <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                REST INTERVAL
              </span>
              <span className={`text-3xl font-black font-mono ${isResting ? "text-amber-400 animate-pulse" : "text-neutral-500"}`}>
                {isResting ? `${restSeconds}s` : "READY"}
              </span>
              <span className="text-[10px] font-mono text-neutral-400 mt-1">
                {isResting ? "Resting before next set..." : "Log set to start 45s rest"}
              </span>
            </div>
          </div>

          {/* Set Tracker & Input */}
          <div className="bg-neutral-900/90 border border-neutral-800 p-5 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-white uppercase">
                SETS LOGGED: {setsCompleted} / {targetSets}
              </span>
              <span className="text-xs font-mono font-bold text-red-400">
                +{exercise.xpReward * Math.max(1, setsCompleted)} XP REWARD
              </span>
            </div>

            {/* Logged Sets Chips */}
            <div className="flex flex-wrap gap-2">
              {repsDone.map((r, i) => (
                <span
                  key={i}
                  className="text-xs font-mono font-bold bg-red-950 border border-red-700 text-red-200 px-3 py-1 rounded-lg flex items-center space-x-1"
                >
                  <Check className="w-3.5 h-3.5 text-red-400" />
                  <span>SET {i + 1}: {r} {exercise.unit}</span>
                </span>
              ))}
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <div className="flex-1">
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">
                  REPS FOR THIS SET
                </label>
                <input
                  type="number"
                  value={currentRepsInput}
                  onChange={(e) => setCurrentRepsInput(Number(e.target.value))}
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-red-600 rounded-xl px-3 py-2 text-sm text-white font-mono"
                />
              </div>

              <button
                onClick={handleLogSet}
                className="mt-5 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-red-600/30"
              >
                LOG SET #{setsCompleted + 1}
              </button>
            </div>
          </div>
        </div>

        {/* Complete Workout CTA Footer */}
        <div className="flex items-center justify-end space-x-3 p-4 sm:p-5 border-t border-neutral-900 shrink-0 bg-neutral-950 z-10">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-xs font-mono font-bold text-neutral-400 uppercase"
          >
            CANCEL
          </button>
          <button
            onClick={handleFinishWorkout}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-mono font-black uppercase tracking-wider shadow-lg shadow-red-600/40 flex items-center space-x-2"
          >
            <Dumbbell className="w-4 h-4" />
            <span>FINISH & LOG WORKOUT</span>
          </button>
        </div>
      </div>
    </div>
  );
};
