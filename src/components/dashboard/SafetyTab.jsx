import { useEffect, useRef, useState } from "react";
import { useApp } from "../../hooks/useAppContext";

const alertTypes = [
  { key: "fall", label: "SIMULATE FALL", icon: "⚠", color: "red", desc: "Impact + silence signature" },
  { key: "distress", label: "SIMULATE DISTRESS", icon: "◉", color: "amber", desc: "Sustained distress vocalisation" },
  { key: "intrusion", label: "SIMULATE INTRUSION", icon: "⬡", color: "red", desc: "Glass break / forced entry pattern" },
];

const eventStyles = {
  normal: "text-emerald-400 bg-emerald-500/10",
  tv: "text-slate-400 bg-slate-700/40",
  resolved: "text-cyan-400 bg-cyan-500/10",
  alert: "text-red-400 bg-red-500/10 animate-pulse",
};

export default function SafetyTab() {
  const { events, triggerAlert, activeAlert, resolveAlert, selectedPatient } = useApp();
  const [soundLevel, setSoundLevel] = useState(12);
  const animFrameRef = useRef();
  const [elapsed, setElapsed] = useState(0);

  // Simulate ambient sound meter
  useEffect(() => {
    const interval = setInterval(() => {
      setSoundLevel(prev => Math.max(5, Math.min(95, prev + (Math.random() - 0.5) * 15)));
    }, 200);
    return () => clearInterval(interval);
  }, []);

  // Alert timer
  useEffect(() => {
    if (!activeAlert) { setElapsed(0); return; }
    const interval = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(interval);
  }, [activeAlert]);

  const patientEvents = events.filter(e => e.patientId === selectedPatient?.id);

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Sound Level Meter */}
      <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">Ambient Sound Monitor</h3>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400">Live</span>
          </div>
        </div>
        <div className="flex items-end gap-1 h-16">
          {Array.from({ length: 40 }).map((_, i) => {
            const height = Math.max(8, Math.min(100, soundLevel + (Math.random() - 0.5) * 20));
            const isActive = (i / 40) * 100 < soundLevel;
            return (
              <div key={i} className={`flex-1 rounded-t transition-all duration-100 ${
                isActive
                  ? soundLevel > 70 ? "bg-red-400" : soundLevel > 40 ? "bg-amber-400" : "bg-emerald-400"
                  : "bg-slate-700"
              }`} style={{ height: `${isActive ? height : 20}%` }} />
            );
          })}
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-slate-500">0 dB</span>
          <span className="text-xs text-slate-400">Level: {Math.round(soundLevel)}%</span>
          <span className="text-xs text-slate-500">100 dB</span>
        </div>
      </div>

      {/* Simulation Buttons */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">Demo Simulation Controls</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/25 text-cyan-400">DEMO MODE</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {alertTypes.map(alert => (
            <button
              key={alert.key}
              onClick={() => triggerAlert(alert.key)}
              className={`p-4 rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95 text-left ${
                alert.color === "red"
                  ? "bg-red-500/10 border-red-500/30 hover:bg-red-500/20"
                  : "bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20"
              }`}
            >
              <span className={`text-2xl block mb-2 ${alert.color === "red" ? "text-red-400" : "text-amber-400"}`}>{alert.icon}</span>
              <p className={`text-xs font-bold ${alert.color === "red" ? "text-red-400" : "text-amber-400"}`}>{alert.label}</p>
              <p className="text-xs text-slate-500 mt-1">{alert.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Event Log */}
      <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">24-Hour Event Log</h3>
        <div className="space-y-2">
          {patientEvents.slice(0, 8).map(event => (
            <div key={event.id} className={`flex items-center gap-3 p-3 rounded-xl ${eventStyles[event.type] || eventStyles.normal}`}>
              <div className="flex-shrink-0">
                {event.type === "alert" && <span className="text-red-400">⚠</span>}
                {event.type === "normal" && <span className="text-emerald-400">●</span>}
                {event.type === "tv" && <span className="text-slate-400">▶</span>}
                {event.type === "resolved" && <span className="text-cyan-400">✓</span>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold">{event.label}</p>
                <p className="text-xs opacity-70 truncate">{event.description}</p>
              </div>
              <span className="text-xs opacity-50 flex-shrink-0">{event.time}</span>
            </div>
          ))}
          {patientEvents.length === 0 && (
            <p className="text-center text-slate-500 text-sm py-8">No events recorded yet</p>
          )}
        </div>
      </div>

      {/* Active Alert Inline Card */}
      {activeAlert && activeAlert.patientId === selectedPatient?.id && (
        <div className="bg-red-500/10 border-2 border-red-500/50 rounded-2xl p-5 animate-pulse">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🚨</span>
              <div>
                <p className="text-red-400 font-black text-lg">{activeAlert.label}</p>
                <p className="text-red-300 text-sm">{activeAlert.message}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-red-400 text-3xl font-black">{elapsed}s</p>
              <p className="text-red-500 text-xs">elapsed</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 py-2 bg-red-500/20 border border-red-500/40 text-red-300 text-sm rounded-xl hover:bg-red-500/30 transition-colors">
              📞 Call Patient
            </button>
            <button className="flex-1 py-2 bg-red-600/30 border border-red-500/50 text-red-200 text-sm rounded-xl hover:bg-red-600/40 transition-colors">
              🚑 Call Emergency
            </button>
            <button
              onClick={resolveAlert}
              className="flex-1 py-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm rounded-xl hover:bg-emerald-500/30 transition-colors"
            >
              ✓ Mark Resolved
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
