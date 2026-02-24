import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Phone, TrendingUp, Clock } from "lucide-react";
import { workers } from "@/lib/demo-data";

const statusColor: Record<string, string> = {
  active: "status-success",
  inactive: "status-error",
  "on-leave": "status-warning",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] } },
};

export default function Workers() {
  const [tab, setTab] = useState<string>("all");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    if (tab === "all") return workers;
    return workers.filter(w => w.status === tab);
  }, [tab]);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Workers</h1>
        <p className="text-sm text-muted-foreground mt-1">{workers.length} team members</p>
      </div>

      <div className="flex gap-1.5">
        {["all", "active", "inactive", "on-leave"].map(s => (
          <button
            key={s}
            onClick={() => setTab(s)}
            className={`px-3.5 py-2 rounded-full text-[12px] font-medium transition-all duration-200 ${
              tab === s ? "bg-primary text-primary-foreground shadow-sm" : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {s === "all" ? "All" : s === "on-leave" ? "On Leave" : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(worker => (
          <motion.div
            key={worker.id}
            variants={item}
            onClick={() => navigate(`/workers/${worker.id}`)}
            className="apple-card apple-card-lift p-5 cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-primary/8 flex items-center justify-center text-primary font-semibold text-sm">
                {worker.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-foreground truncate">{worker.name}</p>
                <p className="text-[11px] text-muted-foreground">{worker.role}</p>
              </div>
              <span className={`status-pill ${statusColor[worker.status]}`}>
                {worker.status === "on-leave" ? "On Leave" : worker.status.charAt(0).toUpperCase() + worker.status.slice(1)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border/30">
              <div className="text-center">
                <Phone className="w-3.5 h-3.5 text-muted-foreground/60 mx-auto mb-1" />
                <p className="text-sm font-semibold text-foreground tabular-nums">{worker.totalCalls}</p>
                <p className="text-[10px] text-muted-foreground">Calls</p>
              </div>
              <div className="text-center">
                <TrendingUp className="w-3.5 h-3.5 text-muted-foreground/60 mx-auto mb-1" />
                <p className="text-sm font-semibold text-foreground tabular-nums">{worker.successRate}%</p>
                <p className="text-[10px] text-muted-foreground">Success</p>
              </div>
              <div className="text-center">
                <Clock className="w-3.5 h-3.5 text-muted-foreground/60 mx-auto mb-1" />
                <p className="text-sm font-semibold text-foreground tabular-nums">{worker.avgDuration}</p>
                <p className="text-[10px] text-muted-foreground">Avg Time</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
