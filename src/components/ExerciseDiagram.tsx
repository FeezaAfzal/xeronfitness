import React, { useState, useEffect } from "react";
import { getExerciseImageUrl } from "../lib/constants";
import { Dumbbell } from "lucide-react";

interface ExerciseDiagramProps {
  type?: string;
  exerciseName: string;
  imageUrl?: string;
}

export const ExerciseDiagram: React.FC<ExerciseDiagramProps> = ({ exerciseName, imageUrl }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const resolvedImageUrl = getExerciseImageUrl(exerciseName, imageUrl);

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [exerciseName, resolvedImageUrl]);

  if (resolvedImageUrl && !imgError) {
    return (
      <div className="relative w-full min-h-[10rem] max-h-[250px] bg-neutral-950 border border-red-900/40 rounded-xl p-3 flex flex-col items-center justify-center overflow-hidden shadow-inner group">
        <div className="absolute top-2 left-3 z-10 flex items-center space-x-2 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-neutral-800">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          <span className="text-[10px] font-mono text-neutral-300 font-bold uppercase tracking-wider">
            EXERCISE DEMO: {exerciseName}
          </span>
        </div>

        {/* Dark Skeleton Loader while image is loading */}
        {!imgLoaded && (
          <div className="absolute inset-0 bg-neutral-900/95 border border-neutral-800 rounded-xl animate-pulse flex flex-col items-center justify-center space-y-2 z-0">
            <div className="w-7 h-7 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
              LOADING DEMO IMAGE...
            </span>
          </div>
        )}

        <img
          src={resolvedImageUrl}
          alt={`${exerciseName} Demonstration`}
          onLoad={() => setImgLoaded(true)}
          onError={() => {
            setImgLoaded(false);
            setImgError(true);
          }}
          className={`max-h-[250px] w-full object-contain rounded-lg transition-all duration-300 ${
            imgLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Graceful Dark Skeleton / Subtle Placeholder
  return (
    <div className="relative w-full h-48 bg-neutral-900/90 border border-red-900/40 rounded-xl p-4 flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute top-2 left-3 text-[10px] font-mono text-red-500 font-bold uppercase tracking-widest bg-red-950/60 border border-red-900/60 px-2 py-0.5 rounded">
        FORM & BIOMECHANICS GUIDE
      </div>

      <div className="flex flex-col items-center justify-center my-2 space-y-2">
        <div className="w-14 h-14 rounded-xl border border-red-800/80 bg-red-950/40 flex items-center justify-center text-red-400 shadow-inner">
          <Dumbbell className="w-7 h-7 text-red-500 animate-pulse" />
        </div>
        <div>
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">{exerciseName}</h4>
          <p className="text-[10px] font-mono text-neutral-400 mt-0.5">
            Strict form & trajectory tracking • Focus on controlled repetition
          </p>
        </div>
      </div>
    </div>
  );
};
