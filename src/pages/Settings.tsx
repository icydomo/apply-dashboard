import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

export default function SettingsPage() {
  const { clinic } = useAuth();
  const [clinicName, setClinicName] = useState(clinic?.name || "");
  const [email, setEmail] = useState(clinic?.email || "");
  const [phone, setPhone] = useState("(555) 123-4567");
  const [callHoursStart, setCallHoursStart] = useState("08:00");
  const [callHoursEnd, setCallHoursEnd] = useState("18:00");
  const [autoRetry, setAutoRetry] = useState(true);
  const [voicemailDrop, setVoicemailDrop] = useState(true);
  const [maxRetries, setMaxRetries] = useState("3");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }} className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your clinic and calling preferences</p>
      </div>

      {/* Clinic Info */}
      <section className="apple-card p-6 space-y-5">
        <h2 className="text-[15px] font-semibold text-foreground">Clinic Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Clinic Name</label>
            <input value={clinicName} onChange={e => setClinicName(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Phone</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} className="input-apple w-full" />
          </div>
        </div>
      </section>

      {/* Calling Preferences */}
      <section className="apple-card p-6 space-y-5">
        <h2 className="text-[15px] font-semibold text-foreground">Calling Preferences</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Call Hours Start</label>
            <input type="time" value={callHoursStart} onChange={e => setCallHoursStart(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Call Hours End</label>
            <input type="time" value={callHoursEnd} onChange={e => setCallHoursEnd(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Max Retries</label>
            <input value={maxRetries} onChange={e => setMaxRetries(e.target.value)} className="input-apple w-full" />
          </div>
        </div>

        {/* Toggle switches */}
        <div className="space-y-4 pt-2">
          {[
            { label: "Auto-retry failed calls", desc: "Automatically retry calls that fail", state: autoRetry, toggle: () => setAutoRetry(!autoRetry) },
            { label: "Voicemail drop", desc: "Leave pre-recorded voicemail on no answer", state: voicemailDrop, toggle: () => setVoicemailDrop(!voicemailDrop) },
          ].map(t => (
            <div key={t.label} className="flex items-center justify-between py-1">
              <div>
                <p className="text-[13px] font-medium text-foreground">{t.label}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{t.desc}</p>
              </div>
              <button
                onClick={t.toggle}
                className={`relative w-[46px] h-7 rounded-full transition-all duration-300 ${t.state ? "bg-primary" : "bg-secondary"}`}
                style={t.state ? { boxShadow: '0 2px 8px hsl(211 100% 50% / 0.25)' } : {}}
              >
                <div className={`absolute top-[3px] left-[3px] w-[22px] h-[22px] rounded-full bg-card transition-transform duration-300 ${t.state ? "translate-x-[18px]" : ""}`} style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Save */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
        {saved && (
          <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-sm text-success font-medium">
            ✓ Saved
          </motion.span>
        )}
      </div>
    </motion.div>
  );
}
