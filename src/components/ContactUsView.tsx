import React, { useState } from "react";
import { saveFeedbackItem } from "../lib/storage";
import { useAuth } from "../context/AuthContext";
import { Mail, Globe, Send, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";

export const ContactUsView: React.FC = () => {
  const { user } = useAuth();

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const officialEmail = "business.xeron@gmail.com";
  const officialWebsite = "https://xeron-mauve.vercel.app/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    setSubmitError("");
    setIsSubmitting(true);
    try {
      await saveFeedbackItem({
        id: `fb_${Date.now()}`,
        userId: user?.id || "guest",
        playerName: user?.playerName || "Guest Athlete",
        userEmail: user?.email || "anonymous@xeron.fit",
        rating: 5,
        category: subject.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });

      setSubmitted(true);
      setSubject("");
      setMessage("");
    } catch (err: any) {
      setSubmitError(err?.message || "Failed to submit feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-1">
          <Mail className="w-4 h-4 text-red-500" />
          <span>XERON ATHLETIC SUPPORT & COMMUNICATIONS</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase">
          CONTACT US & FEEDBACK
        </h1>
        <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1">
          Get in touch with the official XERON platform development team or submit platform inquiries.
        </p>
      </div>

      {/* Official Links & Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Email Card */}
        <a
          href={`mailto:${officialEmail}`}
          className="bg-neutral-950 border border-neutral-800 hover:border-red-900/80 p-6 rounded-2xl shadow-xl transition-all group flex items-start space-x-4"
        >
          <div className="p-3 bg-red-950/80 border border-red-800/80 rounded-xl text-red-500 group-hover:scale-110 transition-transform">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
              OFFICIAL EMAIL ADDRESS
            </span>
            <h3 className="text-base font-black font-mono text-white group-hover:text-red-400 transition-colors mt-0.5">
              {officialEmail}
            </h3>
            <p className="text-xs font-mono text-neutral-500 mt-1">
              Click to open mail client for partnership or technical inquiries.
            </p>
          </div>
        </a>

        {/* Website Link */}
        <a
          href={officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-neutral-950 border border-neutral-800 hover:border-red-900/80 p-6 rounded-2xl shadow-xl transition-all group flex items-start space-x-4"
        >
          <div className="p-3 bg-red-950/80 border border-red-800/80 rounded-xl text-red-500 group-hover:scale-110 transition-transform">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
              OFFICIAL PLATFORM URL
            </span>
            <h3 className="text-xs font-black font-mono text-white group-hover:text-red-400 transition-colors mt-0.5 break-all">
              {officialWebsite}
            </h3>
            <p className="text-xs font-mono text-neutral-500 mt-1">
              Official deployed XERON web application running in production.
            </p>
          </div>
        </a>
      </div>

      {/* Interactive Feedback Form */}
      <div className="bg-neutral-950 border border-neutral-800 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
        <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider pb-3 border-b border-neutral-900">
          SUBMIT DIRECT FEEDBACK OR INQUIRY
        </h3>

        {submitted ? (
          <div className="p-6 bg-red-950/30 border border-red-800 rounded-xl text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-red-500 mx-auto" />
            <h4 className="text-base font-mono font-bold text-white uppercase">
              FEEDBACK SUBMITTED SUCCESSFULLY!
            </h4>
            <p className="text-xs font-mono text-neutral-400 max-w-md mx-auto">
              Thank you for contributing to XERON! Your message has been logged and sent to business.xeron@gmail.com.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-mono text-neutral-300 rounded-xl"
            >
              SEND ANOTHER MESSAGE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                INQUIRY SUBJECT *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Feature Suggestion, Bug Report, Partnership"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                MESSAGE / FEEDBACK *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Type your message details here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs font-mono text-white"
              />
            </div>

            {submitError && (
              <div className="p-3 rounded-xl bg-red-950/80 border border-red-700 text-red-200 text-xs font-mono flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white text-xs font-mono font-black uppercase tracking-wider shadow-lg shadow-red-600/30 flex items-center space-x-2"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{isSubmitting ? "SUBMITTING..." : "SUBMIT MESSAGE"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
