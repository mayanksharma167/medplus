import { AppProvider, useApp } from "./hooks/useAppContext";
import AppHeader from "./components/shared/AppHeader";
import PatientSidebar from "./components/dashboard/PatientSidebar";
import TopNav from "./components/dashboard/TopNav";
import OverviewTab from "./components/dashboard/OverviewTab";
import MedicationsTab from "./components/dashboard/MedicationsTab";
import OrdersTab from "./components/dashboard/OrdersTab";
import SafetyTab from "./components/dashboard/SafetyTab";
import AlertOverlay from "./components/alerts/AlertOverlay";
import VoiceWidget from "./components/voice/VoiceWidget";

function Dashboard() {
  const { activeTab, activeAlert } = useApp();

  return (
    <div className="h-screen bg-slate-950 flex flex-col overflow-hidden font-sans">
      <AppHeader />

      {/* Alert top banner sits here if active */}
      {activeAlert && <div style={{height: "52px"}} />}

      <div className="flex flex-1 overflow-hidden">
        <PatientSidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <TopNav />
          <div className="flex-1 overflow-hidden">
            {activeTab === "overview" && <OverviewTab />}
            {activeTab === "medications" && <MedicationsTab />}
            {activeTab === "orders" && <OrdersTab />}
            {activeTab === "safety" && <SafetyTab />}
          </div>
        </main>
      </div>

      <AlertOverlay />
      <VoiceWidget />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}
