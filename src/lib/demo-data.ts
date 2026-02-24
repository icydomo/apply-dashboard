// Demo data for clinic management dashboard

export interface Worker {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: string;
  status: "active" | "inactive" | "on-leave";
  totalCalls: number;
  successRate: number;
  avgDuration: string;
  joinedDate: string;
}

export interface Call {
  id: string;
  dateTime: string;
  patientName: string;
  phone: string;
  workerId: string;
  workerName: string;
  callType: "appointment" | "follow-up" | "reminder" | "confirmation" | "cancellation";
  duration: string;
  outcome: "answered" | "voicemail" | "no-answer" | "busy" | "callback";
  status: "completed" | "pending" | "failed" | "in-progress";
  notes?: string;
}

export interface Clinic {
  id: string;
  name: string;
  email: string;
  password: string;
}

export const clinics: Clinic[] = [
  { id: "c1", name: "Sunrise Medical Center", email: "clinic1@demo.com", password: "password123" },
  { id: "c2", name: "Valley Health Clinic", email: "clinic2@demo.com", password: "password123" },
  { id: "c3", name: "Harbor Medical Group", email: "clinic3@demo.com", password: "password123" },
];

const firstNames = ["Sarah", "James", "Emily", "Michael", "Jessica", "David", "Amanda", "Robert", "Lisa", "Daniel"];
const lastNames = ["Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Wilson"];
const patientFirst = ["Alice", "Bob", "Carol", "Dennis", "Eva", "Frank", "Grace", "Henry", "Iris", "Jack", "Karen", "Leo", "Mia", "Nathan", "Olivia", "Paul", "Quinn", "Rachel", "Sam", "Tina", "Uma", "Victor", "Wendy", "Xavier", "Yara", "Zach"];
const patientLast = ["Adams", "Baker", "Clark", "Dixon", "Evans", "Foster", "Grant", "Harris", "Irving", "Jenkins"];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generatePhone(): string {
  return `(${Math.floor(Math.random() * 900 + 100)}) ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`;
}

function generateInitials(name: string): string {
  return name.split(" ").map(n => n[0]).join("").toUpperCase();
}

// Generate workers
export const workers: Worker[] = Array.from({ length: 8 }, (_, i) => {
  const name = `${firstNames[i]} ${lastNames[i]}`;
  const statuses: Worker["status"][] = ["active", "active", "active", "active", "active", "active", "inactive", "on-leave"];
  return {
    id: `w${i + 1}`,
    name,
    email: `${firstNames[i].toLowerCase()}.${lastNames[i].toLowerCase()}@clinic.com`,
    phone: generatePhone(),
    avatar: generateInitials(name),
    role: i < 3 ? "Senior Agent" : "Agent",
    status: statuses[i],
    totalCalls: Math.floor(Math.random() * 200 + 50),
    successRate: Math.floor(Math.random() * 25 + 70),
    avgDuration: `${Math.floor(Math.random() * 3 + 1)}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}`,
    joinedDate: `2024-${String(Math.floor(Math.random() * 12 + 1)).padStart(2, "0")}-${String(Math.floor(Math.random() * 28 + 1)).padStart(2, "0")}`,
  };
});

// Generate calls
const callTypes: Call["callType"][] = ["appointment", "follow-up", "reminder", "confirmation", "cancellation"];
const outcomes: Call["outcome"][] = ["answered", "voicemail", "no-answer", "busy", "callback"];
const statuses: Call["status"][] = ["completed", "completed", "completed", "pending", "failed", "in-progress"];

export const calls: Call[] = Array.from({ length: 60 }, (_, i) => {
  const worker = randomFrom(workers);
  const day = Math.floor(Math.random() * 7);
  const hour = Math.floor(Math.random() * 10 + 8);
  const min = Math.floor(Math.random() * 60);
  const date = new Date();
  date.setDate(date.getDate() - day);
  date.setHours(hour, min);

  return {
    id: `call-${i + 1}`,
    dateTime: date.toISOString(),
    patientName: `${randomFrom(patientFirst)} ${randomFrom(patientLast)}`,
    phone: generatePhone(),
    workerId: worker.id,
    workerName: worker.name,
    callType: randomFrom(callTypes),
    duration: `${Math.floor(Math.random() * 5 + 1)}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}`,
    outcome: randomFrom(outcomes),
    status: randomFrom(statuses),
  };
}).sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());

// Chart data
export const callsOverWeek = Array.from({ length: 7 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (6 - i));
  return {
    day: date.toLocaleDateString("en-US", { weekday: "short" }),
    calls: Math.floor(Math.random() * 30 + 15),
    successful: Math.floor(Math.random() * 20 + 10),
  };
});

export const callOutcomes = [
  { name: "Answered", value: 42, color: "hsl(142, 69%, 49%)" },
  { name: "Voicemail", value: 18, color: "hsl(211, 100%, 50%)" },
  { name: "No Answer", value: 12, color: "hsl(35, 100%, 50%)" },
  { name: "Busy", value: 5, color: "hsl(4, 100%, 59%)" },
  { name: "Callback", value: 8, color: "hsl(240, 1%, 53%)" },
];

export const recentActivity = [
  { id: 1, action: "Call completed", detail: "Sarah Johnson called Alice Adams — Appointment confirmed", time: "2 min ago", type: "success" as const },
  { id: 2, action: "New lead uploaded", detail: "Batch of 25 leads uploaded via CSV", time: "15 min ago", type: "info" as const },
  { id: 3, action: "Call failed", detail: "James Williams couldn't reach Bob Baker — No answer", time: "32 min ago", type: "error" as const },
  { id: 4, action: "Worker status changed", detail: "Amanda Davis set to On Leave", time: "1 hr ago", type: "warning" as const },
  { id: 5, action: "Call completed", detail: "Emily Brown called Carol Clark — Follow-up scheduled", time: "1.5 hrs ago", type: "success" as const },
  { id: 6, action: "Settings updated", detail: "Call hours updated to 8AM - 6PM", time: "2 hrs ago", type: "info" as const },
];
