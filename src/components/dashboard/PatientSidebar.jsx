import { useApp } from "../../hooks/useAppContext";

const riskConfig = {
  low: { dot: "bg-emerald-400", badge: "text-emerald-400", label: "LOW" },
  moderate: { dot: "bg-amber-400", badge: "text-amber-400", label: "MOD" },
  high: { dot: "bg-red-400 animate-pulse", badge: "text-red-400", label: "HIGH" },
};

export default function PatientSidebar() {
  const { patients, selectedPatientId, setSelectedPatientId, activeAlert } = useApp();

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-700/50 flex flex-col h-full">
      <div className="p-4 border-b border-slate-700/50">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Patients</p>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {patients.map(patient => {
          const cfg = riskConfig[patient.risk];
          const isSelected = patient.id === selectedPatientId;
          const hasAlert = activeAlert?.patientId === patient.id;
          return (
            <button
              key={patient.id}
              onClick={() => setSelectedPatientId(patient.id)}
              className={`w-full text-left p-3 rounded-xl transition-all duration-200 group ${
                isSelected ? "bg-slate-700/80 ring-1 ring-slate-500" : "hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                  isSelected ? "bg-cyan-500/20 text-cyan-400 ring-2 ring-cyan-500/50" : "bg-slate-700 text-slate-300"
                } ${hasAlert ? "ring-2 ring-red-500 animate-pulse" : ""}`}>
                  {patient.avatar}
                  <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-900 ${cfg.dot}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold truncate ${isSelected ? "text-white" : "text-slate-300"}`}>
                    {patient.name}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-xs font-bold ${cfg.badge}`}>{cfg.label}</span>
                    <span className="text-xs text-slate-500">{patient.adherence}%</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-2 pl-13">{patient.lastActivity}</p>
            </button>
          );
        })}
      </div>
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          System Operational
        </div>
      </div>
    </aside>
  );
}
