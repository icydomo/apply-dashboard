import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, TrendingUp, Clock, Mail, Calendar } from "lucide-react";
import { workers, calls } from "@/lib/demo-data";

const statusColor: Record<string, string> = {
  active: "status-success",
  inactive: "status-error",
  "on-leave": "status-warning",
};

const statusStyles: Record<string, string> = {
  completed: "status-success",
  pending: "status-warning",
  failed: "status-error",
  "in-progress": "status-info",
};

export default function WorkerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const worker = workers.find(w => w.id === id);

  if (!worker) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Worker not found</p>
      </div>
    );
  }

  const workerCalls = calls.filter(c => c.workerId === worker.id).slice(0, 15);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }} className="space-y-6">
      <button
        onClick={() => navigate("/workers")}
        className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Workers
      </button>

      {/* Header card */}
      <div className="apple-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/8 flex items-center justify-center text-primary font-bold text-xl">
            {worker.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-semibold text-foreground">{worker.name}</h1>
              <span className={`status-pill ${statusColor[worker.status]}`}>{worker.status}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{worker.role}</p>
            <div className="flex flex-wrap gap-4 mt-3 text-[12px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />{worker.email}</span>
              <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{worker.phone}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />Joined {worker.joinedDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Calls", value: worker.totalCalls, icon: Phone, color: "bg-primary/10 text-primary" },
          { label: "Success Rate", value: `${worker.successRate}%`, icon: TrendingUp, color: "bg-[hsl(142_69%_49%/0.1)] text-success" },
          { label: "Avg Duration", value: worker.avgDuration, icon: Clock, color: "bg-[hsl(35_100%_50%/0.1)] text-warning" },
        ].map(s => (
          <div key={s.label} className="apple-card p-5 flex items-center gap-4">
            <div className={`stat-icon ${s.color}`}><s.icon className="w-5 h-5" /></div>
            <div>
              <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{s.label}</p>
              <p className="text-xl font-semibold text-foreground">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Call history */}
      <div className="apple-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border/40">
          <h3 className="text-sm font-semibold text-foreground">Call History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/40">
                {["Date/Time", "Patient", "Phone", "Type", "Duration", "Outcome", "Status"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {workerCalls.map(call => (
                <tr key={call.id} className="border-b border-border/20 last:border-0 hover:bg-secondary/20 transition-colors duration-150">
                  <td className="px-4 py-3.5 text-[13px] text-foreground whitespace-nowrap">{formatDate(call.dateTime)}</td>
                  <td className="px-4 py-3.5 text-[13px] font-medium text-foreground">{call.patientName}</td>
                  <td className="px-4 py-3.5 text-[13px] text-muted-foreground">{call.phone}</td>
                  <td className="px-4 py-3.5"><span className="status-pill status-info">{call.callType}</span></td>
                  <td className="px-4 py-3.5 text-[13px] text-muted-foreground tabular-nums">{call.duration}</td>
                  <td className="px-4 py-3.5"><span className={`status-pill ${statusStyles[call.outcome] || "status-info"}`}>{call.outcome}</span></td>
                  <td className="px-4 py-3.5"><span className={`status-pill ${statusStyles[call.status]}`}>{call.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
