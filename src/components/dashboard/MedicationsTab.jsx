import { useState } from "react";
import { useApp } from "../../hooks/useAppContext";
import { generateAdherenceCalendar, conversationLogs } from "../../data/mockData";

const statusConfig = {
  taken: { bg: "bg-emerald-500", label: "Taken" },
  missed: { bg: "bg-red-500", label: "Missed" },
  uncertain: { bg: "bg-amber-400", label: "Uncertain" },
};

export default function MedicationsTab() {
  const { selectedPatient } = useApp();
  const [expandedLog, setExpandedLog] = useState(null);
  if (!selectedPatient) return null;

  const calendar = generateAdherenceCalendar(selectedPatient.id);
  const log = conversationLogs.filter(c => c.patientId === selectedPatient.id);
  const missedCount = calendar.filter(d => d.status === "missed").length;
  const risk = missedCount >= 4 ? "HIGH" : missedCount >= 2 ? "MODERATE" : "LOW";
  const riskColors = { HIGH: "text-red-400 bg-red-500/10 border-red-500/30", MODERATE: "text-amber-400 bg-amber-500/10 border-amber-500/30", LOW: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" };

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Adherence Rate", value: `${selectedPatient.adherence}%`, sub: "Last 14 days" },
          { label: "Doses Taken", value: calendar.filter(d => d.status === "taken").length, sub: "of 14 days" },
          { label: "Doses Missed", value: missedCount, sub: "flagged for review", alert: missedCount > 2 },
          { label: "Risk Level", value: risk, sub: "Current classification", isRisk: true },
        ].map((stat, i) => (
          <div key={i} className={`rounded-2xl p-4 border ${stat.isRisk ? `${riskColors[stat.value]} border` : "bg-slate-800/40 border-slate-700/40"}`}>
            <p className="text-xs text-slate-500 uppercase tracking-widest">{stat.label}</p>
            <p className={`text-3xl font-black mt-1 ${stat.alert ? "text-red-400" : stat.isRisk ? "" : "text-white"}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Adherence Calendar */}
      <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-5">14-Day Adherence Heatmap</h3>
        <div className="grid grid-cols-7 gap-3">
          {calendar.map((day, i) => {
            const cfg = statusConfig[day.status] || { bg: "bg-slate-700", label: "Unknown" };
            return (
              <div key={i} className="group flex flex-col items-center gap-2 cursor-pointer">
                <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                  {day.status === "taken" && <span className="text-white text-xs">✓</span>}
                  {day.status === "missed" && <span className="text-white text-xs">✗</span>}
                  {day.status === "uncertain" && <span className="text-white text-xs">?</span>}
                </div>
                <span className="text-slate-500 text-center" style={{fontSize: "9px"}}>{day.date.split(",")[0]}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 p-3 bg-slate-700/30 rounded-xl border border-slate-600/30">
          <p className="text-xs text-slate-400">
            <span className="text-amber-400 font-semibold">AI Pattern Insight:</span>{" "}
            {selectedPatient.id === 2
              ? "Patient consistently misses Monday and Wednesday doses. Pattern correlates with reduced morning activity detected on those days."
              : selectedPatient.id === 1
              ? "Patient occasionally uncertain about evening Metformin dose. Recommend linking to dinner routine."
              : "Excellent adherence pattern. No concerning trends detected over the last 14 days."}
          </p>
        </div>
      </div>

      {/* Medication Schedule */}
      <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Medication Schedule</h3>
        <div className="space-y-3">
          {selectedPatient.medications.map(med => (
            <div key={med.id} className="flex items-center gap-4 p-3 bg-slate-700/30 rounded-xl border border-slate-600/20">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-400 text-lg">💊</div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{med.name} <span className="text-slate-400 font-normal">{med.dose}</span></p>
                <p className="text-xs text-slate-500 mt-0.5">{med.times.join(" · ")}{med.withFood ? " · Take with food" : ""}</p>
              </div>
              {med.dietaryFlags && (
                <div className="px-2 py-1 bg-amber-500/15 rounded-lg border border-amber-500/25">
                  <p className="text-xs text-amber-400">⚠ Diet Flag</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Conversation Logs */}
      {log.length > 0 && (
        <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Conversation Logs</h3>
          {log.map(entry => (
            <div key={entry.id} className="border border-slate-700/40 rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedLog(expandedLog === entry.id ? null : entry.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-slate-700/30 transition-colors"
              >
                <div className="text-left">
                  <p className="text-sm font-medium text-slate-200">{entry.time}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{entry.summary.substring(0, 80)}...</p>
                </div>
                <span className="text-slate-500 ml-4">{expandedLog === entry.id ? "▲" : "▼"}</span>
              </button>
              {expandedLog === entry.id && (
                <div className="border-t border-slate-700/40 p-4 space-y-3">
                  {entry.transcript.map((turn, i) => (
                    <div key={i} className={`flex gap-3 ${turn.role === "patient" ? "justify-end" : ""}`}>
                      {turn.role === "agent" && <div className="w-7 h-7 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center justify-center flex-shrink-0">AI</div>}
                      <div className={`max-w-xs px-3 py-2 rounded-xl text-xs leading-relaxed ${
                        turn.role === "agent" ? "bg-slate-700 text-slate-200" : "bg-cyan-500/20 text-cyan-100"
                      }`}>{turn.text}</div>
                      {turn.role === "patient" && <div className="w-7 h-7 rounded-full bg-slate-600 text-slate-300 text-xs flex items-center justify-center flex-shrink-0">{selectedPatient.avatar[0]}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
