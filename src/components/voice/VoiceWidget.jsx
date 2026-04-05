import { useState, useEffect } from "react";
import { useApp } from "../../hooks/useAppContext";

export default function VoiceWidget() {
  const { isListening, setIsListening, voiceMode, setVoiceMode } = useApp();
  const [bars, setBars] = useState(Array(20).fill(4));

  useEffect(() => {
    if (!isListening) { setBars(Array(20).fill(4)); return; }
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => isListening ? Math.floor(Math.random() * 40) + 4 : 4));
    }, 80);
    return () => clearInterval(interval);
  }, [isListening]);

  return (
    <div className="fixed bottom-6 right-6 z-30">
      <div className={`bg-slate-900 border rounded-3xl p-5 shadow-2xl transition-all duration-300 ${
        isListening
          ? "border-cyan-500/60 shadow-cyan-500/20 w-72"
          : "border-slate-700/50 w-auto"
      }`}>
        {isListening && (
          <div className="mb-4">
            <p className="text-xs text-cyan-400 font-semibold uppercase tracking-widest mb-2">
              {voiceMode === "medication" ? "Medication Check-In" : voiceMode === "ordering" ? "Ordering Agent" : "Listening..."}
            </p>
            <div className="flex items-end gap-1 h-10">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 bg-cyan-400 rounded-full transition-all duration-75" style={{ height: `${h}px` }} />
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">Speak naturally...</p>
          </div>
        )}

        <div className="flex items-center gap-3">
          {!isListening && (
            <div className="flex gap-2">
              <button
                onClick={() => { setIsListening(true); setVoiceMode("medication"); }}
                className="px-3 py-2 bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-xs font-semibold rounded-xl hover:bg-cyan-500/25 transition-colors"
              >
                💊 Med Check
              </button>
              <button
                onClick={() => { setIsListening(true); setVoiceMode("ordering"); }}
                className="px-3 py-2 bg-slate-700 border border-slate-600 text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-600 transition-colors"
              >
                🛒 Order
              </button>
            </div>
          )}

          <button
            onClick={() => { setIsListening(!isListening); if (isListening) setVoiceMode(null); }}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
              isListening
                ? "bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30 scale-110"
                : "bg-cyan-500 hover:bg-cyan-600 shadow-lg shadow-cyan-500/30"
            }`}
          >
            <span className="text-white text-xl">{isListening ? "■" : "🎤"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
