export default function AppHeader() {
  return (
    <div className="h-14 bg-slate-950 border-b border-slate-800 flex items-center px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-cyan-500 flex items-center justify-center text-slate-950 font-black text-sm">M+</div>
        <div>
          <span className="text-white font-black tracking-tight text-lg">MedVoice<span className="text-cyan-400">+</span></span>
          <span className="text-slate-500 text-xs ml-3">Comprehensive Elderly Care Platform</span>
        </div>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <span className="text-xs text-slate-500">College Expo Edition · Demo Build 2024</span>
        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 text-xs font-bold">DR</div>
      </div>
    </div>
  );
}
