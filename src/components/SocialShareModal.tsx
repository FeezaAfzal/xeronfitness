import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { BRAND_NAME, BRAND_LOGO_URL, getRankFromLevel } from "../lib/constants";
import { X, Share2, Copy, Check, Shield, Award, Flame, Sparkles } from "lucide-react";

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({ isOpen, onClose }) => {
  const { user, stats } = useAuth();
  const [copied, setCopied] = useState(false);

  if (!isOpen || !user || !stats) return null;

  const calculatedRank = getRankFromLevel(stats.level);
  const rankLabel = calculatedRank === "XERON TITAN" ? "XERON TITAN" : calculatedRank === "S-RANK" ? "S-RANK" : `${calculatedRank} RANK`;
  const appUrl = "https://xeron-mauve.vercel.app/";
  const shareText = `I am Level ${stats.level} (${rankLabel}) on XERON — AI Fitness Progression Platform! Join me and compete without limits: ${appUrl}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${BRAND_NAME} Player Card — ${user.playerName}`,
        text: shareText,
        url: appUrl,
      }).catch(() => {});
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-neutral-950 border border-red-900/80 rounded-2xl shadow-2xl p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <Sparkles className="w-6 h-6 text-red-500 mx-auto mb-2" />
          <h3 className="text-xl font-black font-mono text-white uppercase">
            SHARE YOUR XERON PRESTIGE
          </h3>
          <p className="text-xs font-mono text-neutral-400 mt-1">
            Showcase your level, rank, and active streak across social networks
          </p>
        </div>

        {/* XERON Branded Player Card Preview */}
        <div className="bg-gradient-to-b from-neutral-900 to-red-950/80 border border-red-600/60 rounded-2xl p-6 shadow-2xl space-y-4 mb-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src={BRAND_LOGO_URL}
                alt="XERON Logo"
                className="h-8 w-auto rounded object-contain border border-red-600/50"
              />
              <span className="text-sm font-black font-mono text-white uppercase tracking-wider">
                {BRAND_NAME}
              </span>
            </div>
            <span className="text-[10px] font-mono text-red-400 font-bold bg-red-950 border border-red-800 px-2 py-0.5 rounded">
              OFFICIAL PLAYER CARD
            </span>
          </div>

          <div className="text-center pt-2">
            <h2 className="text-2xl font-black font-mono text-white uppercase">
              {user.playerName}
            </h2>
            <p className="text-xs font-mono text-neutral-400">
              {user.fitnessGoals.join(" • ")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 text-center">
            <div className="bg-neutral-950/80 border border-neutral-800 p-2.5 rounded-xl">
              <span className="text-[9px] font-mono text-neutral-400 block uppercase">LEVEL</span>
              <span className="text-lg font-black font-mono text-white">LVL {stats.level}</span>
            </div>

            <div className="bg-neutral-950/80 border border-neutral-800 p-2.5 rounded-xl">
              <span className="text-[9px] font-mono text-neutral-400 block uppercase">RANK</span>
              <span className="text-lg font-black font-mono text-red-500">{calculatedRank} RANK</span>
            </div>

            <div className="bg-neutral-950/80 border border-neutral-800 p-2.5 rounded-xl">
              <span className="text-[9px] font-mono text-neutral-400 block uppercase">STREAK</span>
              <span className="text-lg font-black font-mono text-amber-400">{stats.streakDays} {stats.streakDays === 1 ? "DAY" : "DAYS"}</span>
            </div>
          </div>
        </div>

        {/* Share Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleNativeShare}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-mono font-black uppercase tracking-wider shadow-lg shadow-red-600/30 flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>SHARE TO SOCIAL MEDIA</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="w-full py-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-200 hover:text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center space-x-2"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? "COPIED TO CLIPBOARD!" : "COPY PLAYER CARD TEXT"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
