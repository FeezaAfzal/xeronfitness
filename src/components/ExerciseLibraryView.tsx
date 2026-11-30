import React, { useState } from "react";
import { INITIAL_EXERCISES as EXERCISES_CATALOG } from "../lib/constants";
import { Exercise, WorkoutSession } from "../types";
import { ExerciseSessionModal } from "./ExerciseSessionModal";
import { Dumbbell, Search, Filter, Play, Award, Zap } from "lucide-react";

interface ExerciseLibraryViewProps {
  onSessionFinished: (session: WorkoutSession, levelUp: boolean, rankUp: boolean) => void;
}

export const ExerciseLibraryView: React.FC<ExerciseLibraryViewProps> = ({ onSessionFinished }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const categories = [
    "ALL",
    "Chest",
    "Back",
    "Shoulders",
    "Arms",
    "Legs",
    "Core",
    "Cardio",
    "Mobility/Stretching",
  ];

  const filteredExercises = EXERCISES_CATALOG.filter((ex) => {
    const matchesCategory =
      selectedCategory === "ALL" ||
      ex.category === selectedCategory ||
      (selectedCategory === "Mobility/Stretching" &&
        (ex.category === "Mobility" || ex.category === "Stretching" || ex.category === "Mobility/Stretching"));
    const matchesSearch =
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.primaryMuscles.some((m) => m.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ex.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex items-center space-x-3 text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-1">
          <Dumbbell className="w-4 h-4 text-red-500" />
          <span>XERON ATHLETIC EXERCISE DIRECTORY</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase">
          WORKOUT & BIOMECHANICS LIBRARY
        </h1>
        <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1 max-w-2xl">
          Select an exercise to inspect exercise-specific visual posture guides, starting positions, movement trajectories, and log active workout sets for XP.
        </p>

        {/* Search Bar */}
        <div className="mt-6 relative max-w-md">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search exercises by name, muscle, or equipment..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-red-500 shrink-0 mr-1" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold uppercase whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? "bg-red-600 text-white border border-red-500 shadow-md shadow-red-600/40"
                : "bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Exercise Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map((ex) => (
          <div
            key={ex.id}
            className="bg-neutral-950 border border-neutral-800 hover:border-red-900/80 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xl hover:shadow-2xl hover:shadow-red-950/30 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold text-red-400 bg-red-950/60 border border-red-900/60 px-2 py-0.5 rounded">
                  {ex.category}
                </span>
                <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded">
                  {ex.difficulty}
                </span>
              </div>

              <h3 className="text-lg font-black font-mono text-white uppercase group-hover:text-red-400 transition-colors">
                {ex.name}
              </h3>

              <div className="mt-2 space-y-1 text-xs font-mono text-neutral-400">
                <p>
                  <span className="text-neutral-500">Target Muscles:</span>{" "}
                  <span className="text-neutral-300 font-semibold">{ex.primaryMuscles.join(", ")}</span>
                </p>
                <p>
                  <span className="text-neutral-500">Equipment:</span>{" "}
                  <span className="text-neutral-300 font-semibold">{ex.equipmentRequired}</span>
                </p>
                <p>
                  <span className="text-neutral-500">Standard Target:</span>{" "}
                  <span className="text-neutral-300 font-semibold">
                    {ex.targetSets} sets × {ex.targetRepsOrDuration}
                  </span>
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-900 flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-red-500 bg-red-950/40 border border-red-900/40 px-2.5 py-1 rounded-lg">
                +{ex.xpReward} XP / SET
              </span>

              <button
                onClick={() => setSelectedExercise(ex)}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-md shadow-red-600/30 transition-all transform group-hover:scale-105"
              >
                <Play className="w-3.5 h-3.5" />
                <span>START WORKOUT</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Exercise Session Modal */}
      {selectedExercise && (
        <ExerciseSessionModal
          exercise={selectedExercise}
          onClose={() => setSelectedExercise(null)}
          onSessionFinished={(session, levelUp, rankUp) => {
            setSelectedExercise(null);
            onSessionFinished(session, levelUp, rankUp);
          }}
        />
      )}
    </div>
  );
};
