import { useApp } from "../../hooks/useAppContext";
import { generateAdherenceCalendar, orderHistory, conversationLogs } from "../../data/mockData";

const statusColors = {
  taken: "bg-emerald-500",
  missed: "bg-red-500",
  uncertain: "bg-amber-400",
};

const riskConfig = {
  low: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30", label: "LOW RISK" },
  moderate: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30", label: "MODERATE RISK" },
  high: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/30", label: "HIGH RISK" },
};

export default function OverviewTab() {
  const { selectedPatient } = useApp();
  if (!selectedPatient) return null;

  const calendar = generateAdherenceCalendar(selectedPatient.id);
  const recentOrder = orderHistory.find(o => o.patientId === selectedPatient.id);
  const recentLog = conversationLogs.find(c => c.patientId === selectedPatient.id);
  const risk = riskConfig[selectedPatient.risk];

  return (
    <div className="p-6 grid grid-cols-3 gap-6 h-full overflow-y-auto">
      {/* Patient Header */}
      <div className="col-span-3 flex items-center gap-5 bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-2xl font-bold ring-2 ring-cyan-500/30">
          {selectedPatient.avatar}
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white">{selectedPatient.name}</h2>
          <p className="text-slate-400 text-sm mt-0.5">{selectedPatient.age} years old • {selectedPatient.conditions.join(" • ")}</p>
          <p className="text-slate-500 text-xs mt-1">Caregiver: {selectedPatient.caregiver}</p>
        </div>
        <div className={`px-4 py-2 rounded-xl border ${risk.bg} ${risk.border}`}>
          <p className={`text-sm font-bold ${risk.text}`}>{risk.label}</p>
        </div>
        <div className="text-center">
          <p className="text-5xl font-black text-white">{selectedPatient.adherence}<span className="text-2xl text-slate-400">%</span></p>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Adherence</p>
        </div>
      </div>

      {/* Mini Adherence Calendar */}
      <div className="col-span-2 bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">2-Week Adherence</h3>
        <div className="grid grid-cols-7 gap-2">
          {calendar.map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div className={`w-8 h-8 rounded-lg ${statusColors[day.status] || "bg-slate-700"} opacity-${day.status === "taken" ? "100" : day.status === "missed" ? "80" : "60"}`} />
              <span className="text-xs text-slate-600 text-center leading-tight" style={{fontSize: "9px"}}>
                {day.date.split(",")[0]}
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-4 pt-4 border-t border-slate-700/40">
          {[["taken", "Taken", "bg-emerald-500"], ["uncertain", "Uncertain", "bg-amber-400"], ["missed", "Missed", "bg-red-500"]].map(([key, label, color]) => (
            <div key={key} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded ${color}`} />
              <span className="text-xs text-slate-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Medications Quick View */}
      <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Active Medications</h3>
        <div className="space-y-3">
          {selectedPatient.medications.map(med => (
            <div key={med.id} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-slate-200">{med.name} <span className="text-slate-500 text-xs">{med.dose}</span></p>
                <p className="text-xs text-slate-500">{med.times.join(", ")}{med.withFood ? " · with food" : ""}</p>
                {med.dietaryFlags && <p className="text-xs text-amber-400 mt-0.5">⚠ Flag: {med.dietaryFlags.join(", ")}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Latest AI Conversation Summary */}
      {recentLog && (
        <div className="col-span-2 bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">AI Clinical Note</h3>
            <span className="text-xs text-slate-500">{recentLog.time}</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{recentLog.summary}</p>
          {recentLog.sideEffects.length > 0 && (
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
              <p className="text-xs font-semibold text-amber-400 mb-1">⚠ Side Effects Reported</p>
              {recentLog.sideEffects.map((se, i) => (
                <p key={i} className="text-xs text-amber-300">{se}</p>
              ))}
            </div>
          )}
          <p className="text-xs text-slate-600 mt-3 italic">AI-generated summary — requires human review before clinical action</p>
        </div>
      )}

      {/* Latest Order */}
      {recentOrder && (
        <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-3">Latest Order</h3>
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              recentOrder.status === "delivered" ? "bg-emerald-500/20 text-emerald-400" : "bg-cyan-500/20 text-cyan-400"
            }`}>{recentOrder.status.toUpperCase()}</span>
            <span className="text-xs text-slate-500">{recentOrder.date}</span>
          </div>
          <div className="space-y-1.5">
            {recentOrder.items.slice(0, 3).map((item, i) => (
              <p key={i} className="text-xs text-slate-400">• {item}</p>
            ))}
            {recentOrder.items.length > 3 && <p className="text-xs text-slate-600">+{recentOrder.items.length - 3} more</p>}
          </div>
          {recentOrder.dietaryFlag && (
            <div className="mt-3 p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <p className="text-xs text-amber-400">{recentOrder.dietaryFlag}</p>
            </div>
          )}
          {recentOrder.medicationLink && (
            <div className="mt-2 p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
              <p className="text-xs text-cyan-400">💊 {recentOrder.medicationLink}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
