import { useState } from "react";
import { useApp } from "../../hooks/useAppContext";
import { orderHistory } from "../../data/mockData";

const steps = ["UNDERSTAND", "PLAN", "CONFIRM", "EXECUTE", "FOLLOW-UP"];
const stepDescriptions = [
  "Classifying ordering intent and identifying patient needs",
  "Cross-referencing medication schedule & dietary restrictions",
  "Reading back complete order for patient verification",
  "Submitting to delivery service — order confirmed",
  "Linking order to medication schedule, notifying caregiver",
];

export default function OrdersTab() {
  const { selectedPatient, setVoiceMode, setOrderingStep } = useApp();
  const [simulatingOrder, setSimulatingOrder] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  const patientOrders = orderHistory.filter(o => o.patientId === selectedPatient?.id);

  const simulateOrder = async () => {
    setSimulatingOrder(true);
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      await new Promise(r => setTimeout(r, 1200));
    }
    setTimeout(() => { setSimulatingOrder(false); setCurrentStep(-1); }, 2000);
  };

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Demo Trigger */}
      <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">5-Step Ordering Agent</h3>
            <p className="text-xs text-slate-500 mt-1">Watch the AI's reasoning process in real time</p>
          </div>
          <button
            onClick={simulateOrder}
            disabled={simulatingOrder}
            className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-sm font-semibold rounded-xl hover:bg-cyan-500/30 transition-colors disabled:opacity-50"
          >
            {simulatingOrder ? "Processing..." : "▶ Simulate Order"}
          </button>
        </div>

        <div className="flex gap-0">
          {steps.map((step, i) => (
            <div key={i} className="flex-1 relative">
              <div className={`p-3 rounded-xl border transition-all duration-500 ${
                currentStep === i
                  ? "bg-cyan-500/20 border-cyan-500/40 scale-105"
                  : currentStep > i
                  ? "bg-emerald-500/10 border-emerald-500/30"
                  : "bg-slate-700/30 border-slate-600/20"
              } ${i < steps.length - 1 ? "mr-2" : ""}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold ${
                    currentStep === i ? "text-cyan-400 animate-pulse" : currentStep > i ? "text-emerald-400" : "text-slate-500"
                  }`}>{i + 1}.</span>
                  <span className={`text-xs font-bold ${
                    currentStep === i ? "text-cyan-400" : currentStep > i ? "text-emerald-400" : "text-slate-500"
                  }`}>{step}</span>
                  {currentStep > i && <span className="text-emerald-400 text-xs ml-auto">✓</span>}
                </div>
                <p className="text-xs text-slate-500 leading-tight">{stepDescriptions[i]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cross-Agent Intelligence Banner */}
      <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 flex items-start gap-3">
        <span className="text-amber-400 text-xl flex-shrink-0">⬡</span>
        <div>
          <p className="text-sm font-semibold text-amber-400">Cross-Agent Intelligence Active</p>
          <p className="text-xs text-slate-400 mt-1">
            {selectedPatient?.medications.some(m => m.dietaryFlags)
              ? `Patient is on Warfarin — high Vitamin K foods (spinach, kale, broccoli) are automatically flagged in all orders for caregiver review.`
              : "No dietary conflicts detected with current medication schedule. Ordering agent is operating normally."}
          </p>
        </div>
      </div>

      {/* Order History */}
      <div>
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Order History</h3>
        <div className="space-y-4">
          {patientOrders.map(order => (
            <div key={order.id} className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/40">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    order.status === "delivered" ? "bg-emerald-500/20 text-emerald-400" : "bg-cyan-500/20 text-cyan-400"
                  }`}>{order.status.toUpperCase()}</span>
                  <span className="text-xs text-slate-500">{order.date}</span>
                </div>
                <span className="text-sm font-bold text-white">{order.total}</span>
              </div>
              <div className="grid grid-cols-2 gap-1 mb-3">
                {order.items.map((item, i) => (
                  <p key={i} className="text-xs text-slate-400">• {item}</p>
                ))}
              </div>
              {order.dietaryFlag && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl mb-2">
                  <p className="text-xs text-amber-400">{order.dietaryFlag}</p>
                </div>
              )}
              {order.medicationLink && (
                <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl">
                  <p className="text-xs text-cyan-400">💊 {order.medicationLink}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
