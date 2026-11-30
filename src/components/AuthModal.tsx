import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { BRAND_LOGO_URL } from "../lib/constants";
import {
  X,
  Lock,
  Mail,
  User,
  Loader2,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  RotateCw,
  UserCheck,
  AlertTriangle,
  FolderSearch,
} from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "signin" | "signup" | "verify";
  onSuccessfulAuth: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = "signup",
  onSuccessfulAuth,
}) => {
  const {
    signup,
    signin,
    signInWithGoogle,
    continueAsGuest,
    isSubmittingAuth,
    authLoadingMessage,
    sendResetPasswordEmail,
    resendVerificationLink,
    checkEmailVerifiedStatus,
  } = useAuth();

  const [mode, setMode] = useState<"signin" | "signup" | "forgot" | "verify">(initialMode);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMessage("");
    }
  }, [isOpen, initialMode]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Verification Screen state
  const [verificationEmail, setVerificationEmail] = useState("");
  const [verificationPassword, setVerificationPassword] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState("");
  const [verificationError, setVerificationError] = useState("");
  const [verificationSuccess, setVerificationSuccess] = useState("");
  const [isCheckingVerification, setIsCheckingVerification] = useState(false);
  const [isVerifiedSuccess, setIsVerifiedSuccess] = useState(false);

  // Password reset state
  const [resetComplete, setResetComplete] = useState(false);
  const [resetMessage, setResetMessage] = useState("");
  const [isSendingReset, setIsSendingReset] = useState(false);

  // Cooldown countdown timer for resending verification email
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  if (!isOpen) return null;

  const resetAllStates = () => {
    setErrorMessage("");
    setResetComplete(false);
    setResetMessage("");
    setResendSuccess("");
    setVerificationError("");
    setVerificationSuccess("");
    setIsVerifiedSuccess(false);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    resetAllStates();

    const trimmedEmail = email.trim().toLowerCase();
    const res = await signin(trimmedEmail, password);

    if (res.success) {
      onSuccessfulAuth();
    } else if (res.isUnverified) {
      setVerificationEmail(res.email || trimmedEmail);
      setVerificationPassword(password);
      setMode("verify");
      setVerificationError("Your email address is not verified yet. Please check your inbox (and Spam/Junk folder) or click resend.");
    } else {
      setErrorMessage(res.error || "Sign in failed.");
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    resetAllStates();

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = playerName.trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your player name / callsign.");
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    const res = await signup(trimmedEmail, password, trimmedName);
    if (res.success) {
      setVerificationEmail(trimmedEmail);
      setVerificationPassword(password);
      setResendCooldown(60);
      setMode("verify");
      setResendSuccess(
        res.message || "A verification link has been dispatched to your email address! Please check your inbox and Spam/Junk folder."
      );
    } else {
      setErrorMessage(res.error || "Signup failed. Please try again.");
    }
  };

  const handleResendVerification = async () => {
    if (resendCooldown > 0 || isResending) return;

    setIsResending(true);
    setVerificationError("");
    setResendSuccess("");

    const targetEmail = verificationEmail || email.trim().toLowerCase();
    const targetPassword = verificationPassword || password;

    const res = await resendVerificationLink(targetEmail, targetPassword);
    setIsResending(false);

    if (res.success) {
      setResendCooldown(60);
      setResendSuccess("VERIFICATION EMAIL SENT. Please check your inbox and Spam/Junk folder.");
    } else {
      setVerificationError(res.error || "Failed to resend verification email. Please try again in a moment.");
    }
  };

  const handleCheckVerification = async () => {
    setIsCheckingVerification(true);
    setVerificationError("");
    setVerificationSuccess("");

    const targetEmail = verificationEmail || email.trim().toLowerCase();
    const targetPassword = verificationPassword || password;

    const res = await checkEmailVerifiedStatus(targetEmail, targetPassword);
    setIsCheckingVerification(false);

    if (res.success && res.verified) {
      setIsVerifiedSuccess(true);
      setVerificationSuccess("EMAIL VERIFIED ✓");
      setTimeout(() => {
        onSuccessfulAuth();
      }, 1200);
    } else {
      setVerificationError(
        res.message || "EMAIL NOT VERIFIED YET. Please click the verification link in the email and try again."
      );
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    resetAllStates();

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setIsSendingReset(true);
    const res = await sendResetPasswordEmail(trimmedEmail);
    setIsSendingReset(false);

    if (res.success) {
      setResetComplete(true);
      setResetMessage(
        res.message || "A password reset link has been sent to your email address! Please check your inbox (and spam folder) and follow the instructions."
      );
    } else {
      setErrorMessage(res.error || "Failed to send password reset email.");
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-neutral-950 border border-red-900/60 rounded-2xl shadow-2xl shadow-red-950/50 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto custom-modal-scroll">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isSubmittingAuth || isSendingReset || isCheckingVerification}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-900 transition-all disabled:opacity-50 z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo & Header */}
        <div className="text-center mb-6">
          <img
            src={BRAND_LOGO_URL}
            alt="XERON Logo"
            className="h-14 w-auto mx-auto mb-3 rounded-lg object-contain border border-red-600/60 shadow-md shadow-red-600/30"
          />
          <h2 className="text-2xl font-black font-mono tracking-wider text-white uppercase">
            {mode === "verify"
              ? "VERIFY YOUR EMAIL"
              : mode === "signup"
              ? "INITIALIZE XERON PROFILE"
              : mode === "forgot"
              ? resetComplete
                ? "RESET LINK DISPATCHED"
                : "RESET XERON MATRIX ACCESS"
              : "ENTER XERON MATRIX"}
          </h2>
          <p className="text-xs font-mono text-red-500 font-bold uppercase tracking-widest mt-1">
            {mode === "verify"
              ? "CHECK YOUR INBOX & SPAM/JUNK"
              : mode === "signup"
              ? "START YOUR JOURNEY"
              : mode === "forgot"
              ? resetComplete
                ? "PASSWORD RECOVERY DISPATCHED"
                : "RECOVER ATHLETE ACCOUNT"
              : "AUTHENTICATE ACCESS"}
          </p>
        </div>

        {/* Global Error Alert (for standard errors) */}
        {errorMessage && mode !== "verify" && (
          <div className="mb-4 p-3 rounded-lg bg-red-950/80 border border-red-600/80 text-red-200 text-xs font-mono leading-relaxed">
            {errorMessage}
          </div>
        )}

        {/* --- MODE: VERIFY EMAIL SCREEN --- */}
        {mode === "verify" ? (
          <div className="space-y-5">
            {isVerifiedSuccess ? (
              /* Verified Success Transition */
              <div className="p-6 rounded-xl bg-green-950/90 border border-green-500/80 text-center space-y-3 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-green-900 border border-green-400 flex items-center justify-center mx-auto text-green-300">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black font-mono tracking-wider text-green-300 uppercase">
                  EMAIL VERIFIED ✓
                </h3>
                <p className="text-xs font-mono text-green-200 leading-relaxed">
                  Welcome to the XERON Matrix, Athlete. Loading your training console...
                </p>
              </div>
            ) : (
              <>
                {/* Notice & Recipient Email */}
                <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 space-y-2.5">
                  <div className="flex items-center space-x-2 text-red-500 font-mono font-bold text-xs uppercase tracking-wider">
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>We've sent a verification email to:</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/70 border border-neutral-800 font-mono text-xs font-bold text-white break-all flex items-center justify-between">
                    <span>{verificationEmail || email || "athlete@xeron.fit"}</span>
                    <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/80 shrink-0 ml-2">
                      Pending
                    </span>
                  </div>
                  <p className="text-xs font-mono text-neutral-300 leading-relaxed">
                    Please check your inbox and verify your email address to continue.
                  </p>
                </div>

                {/* Folder & Deliverability Guidance Card */}
                <div className="p-4 rounded-xl bg-neutral-900/60 border border-red-900/30 space-y-2.5 text-xs font-mono">
                  <div className="text-neutral-200 font-bold text-[11px] uppercase tracking-wider flex items-center space-x-1.5">
                    <FolderSearch className="w-3.5 h-3.5 text-red-500" />
                    <span>Where to check for your activation email:</span>
                  </div>
                  <div className="space-y-2 text-[11px] text-neutral-300 leading-relaxed">
                    <div className="flex items-start space-x-2">
                      <span className="text-red-500 font-bold shrink-0">•</span>
                      <div>
                        <strong className="text-white">Inbox:</strong> Look for subject line <span className="text-red-400">"Verify your XERON account"</span>.
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-amber-400 font-bold shrink-0">•</span>
                      <div>
                        <strong className="text-amber-300">Spam / Junk:</strong> If located in Spam, mark as <span className="text-amber-200 font-bold">"Report not spam"</span> or move to Inbox so all future workout matrix alerts arrive smoothly.
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-neutral-400 font-bold shrink-0">•</span>
                      <div>
                        <strong className="text-neutral-200">Promotions / Updates tabs:</strong> For Gmail & Outlook users, check secondary category tabs.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Resend Success Message */}
                {resendSuccess && (
                  <div className="p-3 rounded-xl bg-green-950/80 border border-green-600/80 text-green-200 text-xs font-mono flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <div className="leading-relaxed">
                      <span className="font-bold">VERIFICATION EMAIL SENT.</span>
                      <p className="text-[11px] text-green-300/90 mt-0.5">Please check your inbox and Spam/Junk folder.</p>
                    </div>
                  </div>
                )}

                {/* Verification Error / Feedback Message */}
                {verificationError && (
                  <div className="p-3 rounded-xl bg-amber-950/90 border border-amber-600/80 text-amber-200 text-xs font-mono flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div className="leading-relaxed font-bold">
                      {verificationError}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-3 pt-1">
                  {/* Primary CTA: I've Verified My Email */}
                  <button
                    type="button"
                    onClick={handleCheckVerification}
                    disabled={isCheckingVerification || isSubmittingAuth}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-black text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-60"
                  >
                    {isCheckingVerification || isSubmittingAuth ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>{authLoadingMessage || "CHECKING VERIFICATION STATUS..."}</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4 text-white" />
                        <span>I'VE VERIFIED MY EMAIL</span>
                      </>
                    )}
                  </button>

                  {/* Resend Action with Cooldown Timer */}
                  <div className="pt-2 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <span className="text-xs font-mono text-neutral-400">
                      Didn't receive it?
                    </span>
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      disabled={resendCooldown > 0 || isResending || isSubmittingAuth || isCheckingVerification}
                      className="w-full sm:w-auto py-2 px-3.5 rounded-lg border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RotateCw className={`w-3.5 h-3.5 ${isResending ? "animate-spin" : ""}`} />
                      <span>
                        {isResending
                          ? "RESENDING..."
                          : resendCooldown > 0
                          ? `RESEND EMAIL (${resendCooldown}s)`
                          : "RESEND EMAIL"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Return / Change Account Footer */}
                <div className="text-center pt-3 border-t border-neutral-900/80">
                  <button
                    type="button"
                    onClick={() => {
                      resetAllStates();
                      setMode("signin");
                    }}
                    className="text-xs font-mono text-neutral-400 hover:text-red-500 font-bold cursor-pointer transition-colors"
                  >
                    ← SIGN IN WITH A DIFFERENT ACCOUNT
                  </button>
                </div>
              </>
            )}
          </div>
        ) : mode === "signup" ? (
          /* --- SIGNUP FORM --- */
          <form onSubmit={handleSignUp} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider mb-1">
                PLAYER NAME / CALLSIGN *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Phoenix, Shadow, Titan"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  disabled={isSubmittingAuth}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider mb-1">
                EMAIL ADDRESS *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                <input
                  type="email"
                  required
                  placeholder="athlete@xeron.fit"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmittingAuth}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider mb-1">
                PASSWORD *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmittingAuth}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full mt-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-black text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-75 cursor-pointer"
            >
              {isSubmittingAuth ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  <span>{authLoadingMessage || "INITIALIZING..."}</span>
                </>
              ) : (
                <>
                  <span>START YOUR JOURNEY</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : mode === "forgot" ? (
          /* --- FORGOT PASSWORD VIEW --- */
          resetComplete ? (
            <div className="space-y-5 text-center">
              <div className="p-4 rounded-xl bg-neutral-900/90 border border-green-600/60 space-y-2">
                <div className="w-10 h-10 rounded-full bg-green-950 border border-green-500/80 flex items-center justify-center mx-auto text-green-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-xs font-mono text-green-400 font-bold uppercase tracking-wider">
                  RESET LINK DISPATCHED
                </p>
                <p className="text-xs font-mono text-neutral-300 leading-relaxed">
                  {resetMessage || "A password reset link has been sent to your email address! Please check your inbox (and spam folder) and follow the instructions."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  resetAllStates();
                  setMode("signin");
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-black text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all cursor-pointer"
              >
                RETURN TO SIGN IN
              </button>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider mb-1">
                  EMAIL ADDRESS *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                  <input
                    type="email"
                    required
                    placeholder="athlete@xeron.fit"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSendingReset}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSendingReset}
                className="w-full mt-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-black text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-75 cursor-pointer"
              >
                {isSendingReset ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                    <span>SENDING RESET LINK...</span>
                  </>
                ) : (
                  <>
                    <span>SEND RESET LINK</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllStates();
                    setMode("signin");
                  }}
                  className="text-xs font-mono text-neutral-400 hover:text-red-500 cursor-pointer font-bold transition-all"
                >
                  ← BACK TO SIGN IN
                </button>
              </div>
            </form>
          )
        ) : (
          /* --- SIGN IN FORM --- */
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider mb-1">
                EMAIL ADDRESS *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                <input
                  type="email"
                  required
                  placeholder="athlete@xeron.fit"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmittingAuth}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider mb-1">
                PASSWORD *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmittingAuth}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none transition-all"
                />
              </div>
              <div className="flex justify-end mt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    resetAllStates();
                    setMode("forgot");
                  }}
                  className="text-xs text-neutral-400 hover:text-red-500 cursor-pointer font-mono transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {/* Submit Button with Loading State */}
            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full mt-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-black text-sm uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmittingAuth ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  <span>{authLoadingMessage || "AUTHENTICATING..."}</span>
                </>
              ) : (
                <>
                  <span>SIGN IN</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Toggle Mode Footer */}
        {mode !== "forgot" && mode !== "verify" && (
          <div className="mt-6 pt-4 border-t border-neutral-900 text-center space-y-3">
            {mode === "signup" ? (
              <p className="text-xs font-mono text-neutral-400">
                Already have a XERON account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    resetAllStates();
                    setMode("signin");
                  }}
                  className="text-red-500 font-bold hover:underline cursor-pointer"
                >
                  SIGN IN
                </button>
              </p>
            ) : (
              <p className="text-xs font-mono text-neutral-400">
                New athlete to XERON?{" "}
                <button
                  type="button"
                  onClick={() => {
                    resetAllStates();
                    setMode("signup");
                  }}
                  className="text-red-500 font-bold hover:underline cursor-pointer"
                >
                  CREATE AN ACCOUNT
                </button>
              </p>
            )}

            <div className="pt-2 border-t border-neutral-900/80 space-y-2.5">
              <button
                type="button"
                onClick={async () => {
                  resetAllStates();
                  const res = await signInWithGoogle();
                  if (res.success) {
                    onSuccessfulAuth();
                  } else if (res.error) {
                    setErrorMessage(res.error);
                  }
                }}
                disabled={isSubmittingAuth || isSendingReset}
                className="w-full py-3 px-4 rounded-xl border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2.5 cursor-pointer disabled:opacity-50"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.26 2.69 1.29 6.61l3.66 2.84C5.81 6.89 8.65 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68l3.71 2.88c2.17-2 3.71-4.94 3.71-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M4.95 14.55A7.01 7.01 0 0 1 4.58 12c0-.89.16-1.74.37-2.55L1.29 6.61A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.66-2.84z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.35 0-6.19-1.89-7.05-4.45l-3.66 2.84C3.26 21.31 7.31 24 12 24z"
                  />
                </svg>
                <span>CONTINUE WITH GOOGLE</span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  resetAllStates();
                  const res = await continueAsGuest();
                  if (res.success) {
                    onSuccessfulAuth();
                  } else {
                    setErrorMessage(res.error || "Failed to initialize guest session.");
                  }
                }}
                disabled={isSubmittingAuth || isSendingReset}
                className="w-full py-3 px-4 rounded-xl border border-gray-300 dark:border-neutral-700/80 bg-gray-50 dark:bg-neutral-900/80 hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-700 dark:text-neutral-200 hover:text-gray-900 dark:hover:text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                <UserCheck className="w-4 h-4 text-amber-600 dark:text-amber-500 shrink-0" />
                <span>CONTINUE AS GUEST (TRY DEMO)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
