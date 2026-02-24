import { motion } from "framer-motion";
import { Phone, TrendingUp, Clock, Loader2, CheckCircle2, XCircle, Voicemail, PhoneOff } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { calls, callsOverWeek, callOutcomes, recentActivity } from "@/lib/demo-data";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] } },
};

const todayCalls = calls.filter(c => {
  const d = new Date(c.dateTime);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}).length || 24;

const successRate = Math.round(calls.filter(c => c.outcome === "answered").length / calls.length * 100);
const pendingCalls = calls.filter(c => c.status === "pending").length;

const stats = [
  { label: "Total Calls Today", value: todayCalls, icon: Phone, color: "bg-primary/10 text-primary" },
  { label: "Success Rate", value: `${successRate}%`, icon: TrendingUp, color: "bg-[hsl(142_69%_49%/0.1)] text-success" },
  { label: "Avg Duration", value: "2:34", icon: Clock, color: "bg-[hsl(35_100%_50%/0.1)] text-warning" },
  { label: "Pending Calls", value: pendingCalls, icon: Loader2, color: "bg-secondary text-muted-foreground" },
];

const activityIcons = {
  success: <CheckCircle2 className="w-4 h-4 text-success" />,
  error: <XCircle className="w-4 h-4 text-destructive" />,
  warning: <PhoneOff className="w-4 h-4 text-warning" />,
  info: <Voicemail className="w-4 h-4 text-primary" />,
};

export default function Dashboard() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 page-transition">
      <motion.div variants={item}>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of your AI voice calling system</p>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={item} className="apple-card apple-card-lift p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-[28px] font-semibold text-foreground mt-1.5 leading-none">{stat.value}</p>
              </div>
              <div className={`stat-icon ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div variants={item} className="apple-card p-6 lg:col-span-2">
          <h3 className="text-sm font-semibold text-foreground mb-5">Calls Over Last 7 Days</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={callsOverWeek}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 92%)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(240, 1%, 60%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(240, 1%, 60%)" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(240, 6%, 92%)",
                  borderRadius: 14,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                  fontSize: 12,
                  padding: '8px 14px',
                }}
              />
              <Line type="monotone" dataKey="calls" stroke="hsl(211, 100%, 50%)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="successful" stroke="hsl(142, 69%, 49%)" strokeWidth={2} dot={false} strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={item} className="apple-card p-6">
          <h3 className="text-sm font-semibold text-foreground mb-5">Call Outcomes</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={callOutcomes} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value" strokeWidth={0}>
                {callOutcomes.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(240, 6%, 92%)",
                  borderRadius: 14,
                  fontSize: 12,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
            {callOutcomes.map((o) => (
              <div key={o.name} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <div className="w-2 h-2 rounded-full" style={{ background: o.color }} />
                {o.name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div variants={item} className="apple-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Recent Activity</h3>
        <div className="space-y-0">
          {recentActivity.map((a) => (
            <div key={a.id} className="flex items-start gap-3 py-3.5 border-b border-border/30 last:border-0 hover:bg-secondary/20 -mx-3 px-3 rounded-xl transition-all duration-200">
              <div className="mt-0.5">{activityIcons[a.type]}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{a.action}</p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">{a.detail}</p>
              </div>
              <span className="text-[11px] text-muted-foreground/70 whitespace-nowrap">{a.time}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
