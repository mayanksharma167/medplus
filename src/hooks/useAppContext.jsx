import { createContext, useContext, useState, useCallback } from "react";
import { patients, safetyEvents } from "../data/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [selectedPatientId, setSelectedPatientId] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeAlert, setActiveAlert] = useState(null);
  const [alertTimer, setAlertTimer] = useState(0);
  const [events, setEvents] = useState(safetyEvents);
  const [isListening, setIsListening] = useState(false);
  const [voiceMode, setVoiceMode] = useState(null); // 'medication' | 'ordering' | null
  const [orderingStep, setOrderingStep] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  const triggerAlert = useCallback((type) => {
    const alertMap = {
      fall: { type: "fall", label: "FALL ALERT", severity: "critical", message: "Impact detected — checking on patient", color: "red" },
      distress: { type: "distress", label: "DISTRESS ALERT", severity: "high", message: "Distress audio detected", color: "amber" },
      intrusion: { type: "intrusion", label: "INTRUSION ALERT", severity: "critical", message: "Unusual audio pattern detected — silent alert sent", color: "red" },
    };
    const alert = { ...alertMap[type], patientId: selectedPatientId, patientName: selectedPatient.name, timestamp: new Date() };
    setActiveAlert(alert);
    setAlertTimer(0);
    setActiveTab("safety");
    setEvents(prev => [{
      id: `s-${Date.now()}`, patientId: selectedPatientId,
      time: "Just now", type: "alert", label: alert.label, description: alert.message,
    }, ...prev]);
    addNotification({ type: "alert", message: `${alert.label}: ${selectedPatient.name}` });
  }, [selectedPatientId, selectedPatient]);

  const resolveAlert = useCallback(() => {
    if (activeAlert) {
      setEvents(prev => prev.map((e, i) => i === 0 ? { ...e, type: "resolved", label: "Alert Resolved" } : e));
    }
    setActiveAlert(null);
    setAlertTimer(0);
  }, [activeAlert]);

  const addNotification = useCallback((notif) => {
    const id = Date.now();
    setNotifications(prev => [{ ...notif, id }, ...prev.slice(0, 4)]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 5000);
  }, []);

  return (
    <AppContext.Provider value={{
      patients, selectedPatientId, setSelectedPatientId, selectedPatient,
      activeTab, setActiveTab, activeAlert, alertTimer, setAlertTimer,
      events, triggerAlert, resolveAlert, isListening, setIsListening,
      voiceMode, setVoiceMode, orderingStep, setOrderingStep,
      notifications, addNotification,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
