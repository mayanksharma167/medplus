export const patients = [
  {
    id: 1,
    name: "Margaret Chen",
    age: 78,
    risk: "moderate",
    adherence: 87,
    lastActivity: "2 mins ago",
    conditions: ["Type 2 Diabetes", "Hypertension", "Atrial Fibrillation"],
    medications: [
      { id: "m1", name: "Metformin", dose: "500mg", times: ["8:00 AM", "6:00 PM"], withFood: true },
      { id: "m2", name: "Lisinopril", dose: "10mg", times: ["8:00 AM"], withFood: false },
      { id: "m3", name: "Warfarin", dose: "5mg", times: ["6:00 PM"], withFood: false, dietaryFlags: ["Vitamin K"] },
      { id: "m4", name: "Aspirin", dose: "81mg", times: ["8:00 AM"], withFood: true },
    ],
    avatar: "MC",
    phone: "+1 (415) 555-0182",
    caregiver: "David Chen (Son)",
    address: "42 Maple Street, San Francisco, CA",
  },
  {
    id: 2,
    name: "Robert Williams",
    age: 82,
    risk: "high",
    adherence: 61,
    lastActivity: "18 mins ago",
    conditions: ["COPD", "Heart Failure", "Depression"],
    medications: [
      { id: "m5", name: "Furosemide", dose: "40mg", times: ["8:00 AM"], withFood: false },
      { id: "m6", name: "Carvedilol", dose: "12.5mg", times: ["8:00 AM", "8:00 PM"], withFood: true },
      { id: "m7", name: "Sertraline", dose: "50mg", times: ["8:00 AM"], withFood: true },
    ],
    avatar: "RW",
    phone: "+1 (415) 555-0231",
    caregiver: "Patricia Williams (Daughter)",
    address: "17 Oak Lane, Berkeley, CA",
  },
  {
    id: 3,
    name: "Dorothy Patel",
    age: 74,
    risk: "low",
    adherence: 96,
    lastActivity: "5 mins ago",
    conditions: ["Osteoporosis", "Hypothyroidism"],
    medications: [
      { id: "m8", name: "Levothyroxine", dose: "75mcg", times: ["7:00 AM"], withFood: false },
      { id: "m9", name: "Calcium + D3", dose: "1000mg", times: ["12:00 PM", "6:00 PM"], withFood: true },
    ],
    avatar: "DP",
    phone: "+1 (415) 555-0347",
    caregiver: "Amir Patel (Husband)",
    address: "89 Birch Avenue, Oakland, CA",
  },
];

export const generateAdherenceCalendar = (patientId) => {
  const today = new Date();
  const data = [];
  for (let i = 13; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dayLabel = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    const statuses = patientId === 2
      ? ["missed", "missed", "taken", "uncertain", "missed", "taken", "taken", "missed", "taken", "uncertain", "missed", "taken", "taken", "taken"]
      : patientId === 1
      ? ["taken", "taken", "taken", "uncertain", "taken", "taken", "missed", "taken", "taken", "taken", "taken", "uncertain", "taken", "taken"]
      : ["taken", "taken", "taken", "taken", "taken", "taken", "taken", "taken", "taken", "taken", "taken", "taken", "taken", "taken"];
    data.push({ date: dayLabel, status: statuses[13 - i], isoDate: date.toISOString() });
  }
  return data;
};

export const orderHistory = [
  {
    id: "ord-001", patientId: 1, date: "Today, 11:32 AM", status: "delivered",
    items: ["Whole grain bread (1 loaf)", "Greek yogurt (6 pack)", "Bananas (bunch)", "Low-sodium soup (4 cans)"],
    medicationLink: "Metformin — take with evening meal",
    dietaryFlag: null, total: "$34.50",
  },
  {
    id: "ord-002", patientId: 1, date: "Yesterday, 2:15 PM", status: "delivered",
    items: ["Spinach (1 bag)", "Chicken breast (2 lbs)", "Brown rice (1 bag)"],
    medicationLink: null,
    dietaryFlag: "⚠️ Spinach is high in Vitamin K — flagged for Warfarin review",
    total: "$28.20",
  },
  {
    id: "ord-003", patientId: 1, date: "Dec 18, 10:00 AM", status: "delivered",
    items: ["Oatmeal (1 box)", "Blueberries (1 pint)", "Almond milk (1/2 gallon)"],
    medicationLink: "Metformin — take with breakfast", dietaryFlag: null, total: "$21.75",
  },
];

export const safetyEvents = [
  { id: "s1", patientId: 1, time: "Today, 9:14 AM", type: "normal", label: "Normal Activity", description: "Ambient audio within normal range" },
  { id: "s2", patientId: 1, time: "Today, 7:55 AM", type: "tv", label: "TV Detected", description: "Background audio identified as television" },
  { id: "s3", patientId: 1, time: "Yesterday, 11:30 PM", type: "resolved", label: "Alert Resolved", description: "Distress alert — patient confirmed she was watching a movie" },
  { id: "s4", patientId: 2, time: "Today, 8:42 AM", type: "alert", label: "FALL ALERT", description: "Impact sound detected. Caregiver notified. Patient confirmed safe." },
];

export const conversationLogs = [
  {
    id: "c1", patientId: 1, time: "Today, 8:03 AM", type: "medication",
    summary: "Patient initially uncertain about morning Metformin dose. After structured follow-up, confirmed intake at 7:50 AM with breakfast. Mentioned mild stomach discomfort — flagged for review.",
    sideEffects: ["Mild stomach discomfort (Metformin)"],
    transcript: [
      { role: "agent", text: "Good morning Margaret! It's time for your morning medications. Have you taken your Metformin yet?" },
      { role: "patient", text: "I think I did... maybe before breakfast? Or was that yesterday?" },
      { role: "agent", text: "No worries, let's figure this out together. Did you eat breakfast this morning?" },
      { role: "patient", text: "Yes, I had oatmeal around 7:45." },
      { role: "agent", text: "And do you remember taking a small white pill with your oatmeal?" },
      { role: "patient", text: "Oh yes! I did take it with breakfast. My stomach felt a little off after though." },
      { role: "agent", text: "Thank you Margaret. I've noted you took your Metformin at 7:50 AM. I've also flagged the stomach discomfort for your care team. Is there anything else?" },
    ]
  }
];
