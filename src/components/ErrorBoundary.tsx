import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RotateCw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: "",
  };

  public static getDerivedStateFromError(error: Error): State {
    let message = error.message || "An unexpected application error occurred.";
    try {
      const parsed = JSON.parse(message);
      if (parsed && parsed.error) {
        message = `Database sync error (${parsed.operationType || "operation"} on ${parsed.path || "unknown"}): ${parsed.error}`;
      }
    } catch {
      // Standard non-JSON error
    }
    return { hasError: true, errorMessage: message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("XERON ErrorBoundary caught error:", error, errorInfo);
  }

  private handleReload = () => {
    (this as any).setState({ hasError: false, errorMessage: "" });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 font-mono">
          <div className="max-w-md w-full bg-neutral-950 border border-red-900/80 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-2xl shadow-red-950/50">
            <div className="w-12 h-12 rounded-full bg-red-950 border border-red-700 flex items-center justify-center mx-auto text-red-500">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black uppercase tracking-wider text-white">
              XERON SYSTEM RECOVERY
            </h2>
            <p className="text-xs text-neutral-300 leading-relaxed break-words">
              {this.state.errorMessage}
            </p>
            <button
              onClick={this.handleReload}
              className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer transition-all"
            >
              <RotateCw className="w-4 h-4" />
              <span>RELOAD XERON CORE</span>
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
