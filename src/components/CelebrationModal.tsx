import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { Award, Shield, Trophy, Flame, Sparkles, X } from "lucide-react";

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: "level" | "rank" | "quest" | "general";
  xpEarned?: number;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  type = "general",
  xpEarned,
}) => {
  useEffect(() => {
    if (isOpen) {
      // Fire confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#ef4444", "#dc2626", "#b91c1c", "#f59e0b", "#ffffff"],
        });
      } catch (e) {
        // Fallback
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-neutral-950 border border-red-600/80 rounded-2xl shadow-2xl p-6 text-center relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-2xl bg-red-950 border-2 border-red-500 flex items-center justify-center mx-auto mb-4 text-red-500 shadow-xl shadow-red-600/40 animate-bounce">
          {type === "rank" ? (
            <Shield className="w-8 h-8" />
          ) : type === "level" ? (
            <Award className="w-8 h-8" />
          ) : (
            <Sparkles className="w-8 h-8" />
          )}
        </div>

        <h3 className="text-xl font-black font-mono text-white uppercase tracking-wider">
          {title}
        </h3>

        <p className="text-xs font-mono text-neutral-300 mt-2 leading-relaxed">
          {message}
        </p>

        {xpEarned && (
          <div className="mt-4 py-2 px-4 rounded-xl bg-red-950/80 border border-red-800 text-red-300 font-mono font-black text-sm uppercase tracking-wider inline-block">
            +{xpEarned} XP AWARDED!
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full mt-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-red-600/30"
        >
          CLAIM & CONTINUE
        </button>
      </div>
    </div>
  );
};
