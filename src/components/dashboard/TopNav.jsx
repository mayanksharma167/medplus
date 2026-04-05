import { useApp } from "../../hooks/useAppContext";

const tabs = [
  { id: "overview", label: "Overview", icon: "◈" },
  { id: "medications", label: "Medications", icon: "⬡" },
  { id: "orders", label: "Orders", icon: "⬢" },
  { id: "safety", label: "Safety", icon: "◉" },
];

export default function TopNav() {
  const { activeTab, setActiveTab, notifications, activeAlert } = useApp();

  return (
    <header className="bg-slate-900 border-b border-slate-700/50 px-6 flex items-center justify-between h-14 flex-shrink-0">
      <div className="flex items-center gap-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              activeTab === tab.id
                ? "bg-slate-700 text-white"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
          >
            <span className="text-xs opacity-60">{tab.icon}</span>
            {tab.label}
            {tab.id === "safety" && activeAlert && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 animate-ping" />
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {notifications.map(n => (
          <div key={n.id} className="bg-red-500/20 border border-red-500/30 text-red-300 text-xs px-3 py-1 rounded-full animate-pulse">
            {n.message}
          </div>
        ))}
        <div className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs text-cyan-400 font-medium">Demo Mode</span>
        </div>
      </div>
    </header>
  );
}
