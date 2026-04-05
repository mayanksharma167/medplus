import { useEffect, useState } from "react";
import { useApp } from "../../hooks/useAppContext";

export default function AlertOverlay() {
  const { activeAlert, resolveAlert, setActiveTab } = useApp();
  const [elapsed, setElapsed] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!activeAlert) { setElapsed(0); setDismissed(false); return; }
    const interval = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(interval);
  }, [activeAlert]);

  if (!activeAlert || dismissed) return null;

  const isCritical = activeAlert.severity === "critical";

  return (
    <>
      {/* Red top banner */}
      <div className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 ${
        isCritical ? "bg-red-600" : "bg-amber-500"
      }`}>
        <div className="flex items-center gap-3">
          <span className="text-2xl animate-bounce">{isCritical ? "🚨" : "⚠️"}</span>
          <div>
            <p className="font-black text-white text-lg">{activeAlert.label}</p>
            <p className="text-white/80 text-sm">{activeAlert.patientName} · {activeAlert.message}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-white font-black text-3xl tabular-nums">{String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")}</p>
            <p className="text-white/60 text-xs">elapsed</p>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-white/60 hover:text-white text-xl"
          >✕</button>
        </div>
      </div>

      {/* Modal */}
      <div className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none" style={{top: "52px"}}>
        <div className={`pointer-events-auto w-full max-w-md mx-4 rounded-3xl p-8 border-2 shadow-2xl ${
          isCritical
            ? "bg-slate-900 border-red-500/60 shadow-red-500/20"
            : "bg-slate-900 border-amber-500/60 shadow-amber-500/20"
        }`}>
          <div className="text-center mb-6">
            <p className="text-6xl mb-3">{isCritical ? "🚨" : "⚠️"}</p>
            <h2 className={`text-2xl font-black mb-2 ${isCritical ? "text-red-400" : "text-amber-400"}`}>
              {activeAlert.label}
            </h2>
            <p className="text-slate-300 font-semibold">{activeAlert.patientName}</p>
            <p className="text-slate-500 text-sm mt-1">{activeAlert.message}</p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => { setActiveTab("safety"); setDismissed(true); }}
              className="w-full py-3 bg-red-500/20 border border-red-500/40 text-red-300 font-semibold rounded-2xl hover:bg-red-500/30 transition-colors"
            >
              📞 Call Patient Now
            </button>
            <button className="w-full py-3 bg-red-600/30 border border-red-500/50 text-red-200 font-semibold rounded-2xl hover:bg-red-600/40 transition-colors">
              🚑 Contact Emergency Services
            </button>
            <button
              onClick={() => { resolveAlert(); setDismissed(false); }}
              className="w-full py-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold rounded-2xl hover:bg-emerald-500/30 transition-colors"
            >
              ✓ Mark as Resolved
            </button>
          </div>

          <p className="text-center text-xs text-slate-600 mt-4">
            Alert active for {elapsed} seconds
          </p>
        </div>
      </div>
    </>
  );
}
