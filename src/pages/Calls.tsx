import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Download } from "lucide-react";
import { calls } from "@/lib/demo-data";

const statusStyles: Record<string, string> = {
  completed: "status-success",
  pending: "status-warning",
  failed: "status-error",
  "in-progress": "status-info",
};

const outcomeStyles: Record<string, string> = {
  answered: "status-success",
  voicemail: "status-info",
  "no-answer": "status-warning",
  busy: "status-error",
  callback: "status-info",
};

const callTypeLabels: Record<string, string> = {
  appointment: "Appointment",
  "follow-up": "Follow-up",
  reminder: "Reminder",
  confirmation: "Confirmation",
  cancellation: "Cancellation",
};

const PAGE_SIZE = 10;

export default function Calls() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    return calls.filter(c => {
      const matchesSearch = !search ||
        c.patientName.toLowerCase().includes(search.toLowerCase()) ||
        c.workerName.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search);
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const paged = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Calls</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} total calls</p>
        </div>
        <button className="btn-primary inline-flex items-center gap-2 h-9 px-4 text-[13px]">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search patients, workers, phone..."
            className="input-apple w-full pl-10"
          />
        </div>
        <div className="flex gap-1.5">
          {["all", "completed", "pending", "in-progress", "failed"].map(s => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(0); }}
              className={`px-3.5 py-2 rounded-full text-[12px] font-medium transition-all duration-200 ${
                statusFilter === s
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1).replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="apple-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/40">
                {["Date/Time", "Patient", "Phone", "Worker", "Type", "Duration", "Outcome", "Status"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((call) => (
                <tr key={call.id} className="border-b border-border/20 last:border-0 hover:bg-secondary/20 transition-colors duration-150">
                  <td className="px-4 py-3.5 text-[13px] text-foreground whitespace-nowrap">{formatDate(call.dateTime)}</td>
                  <td className="px-4 py-3.5 text-[13px] font-medium text-foreground">{call.patientName}</td>
                  <td className="px-4 py-3.5 text-[13px] text-muted-foreground">{call.phone}</td>
                  <td className="px-4 py-3.5 text-[13px] text-foreground">{call.workerName}</td>
                  <td className="px-4 py-3.5"><span className="status-pill status-info">{callTypeLabels[call.callType]}</span></td>
                  <td className="px-4 py-3.5 text-[13px] text-muted-foreground tabular-nums">{call.duration}</td>
                  <td className="px-4 py-3.5"><span className={`status-pill ${outcomeStyles[call.outcome]}`}>{call.outcome}</span></td>
                  <td className="px-4 py-3.5"><span className={`status-pill ${statusStyles[call.status]}`}>{call.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border/30">
            <p className="text-[11px] text-muted-foreground">
              Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`w-8 h-8 rounded-lg text-[12px] font-medium transition-all duration-200 ${
                    page === i ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
