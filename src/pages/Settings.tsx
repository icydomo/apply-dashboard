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
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your clinic and calling preferences</p>
      </div>

      {/* Clinic Info */}
      <section className="apple-card p-6 space-y-4">
        <h2 className="text-base font-semibold text-foreground">Clinic Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Clinic Name</label>
            <input value={clinicName} onChange={e => setClinicName(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Phone</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} className="input-apple w-full" />
          </div>
        </div>
      </section>

      {/* Calling Preferences */}
      <section className="apple-card p-6 space-y-4">
        <h2 className="text-base font-semibold text-foreground">Calling Preferences</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Call Hours Start</label>
            <input type="time" value={callHoursStart} onChange={e => setCallHoursStart(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Call Hours End</label>
            <input type="time" value={callHoursEnd} onChange={e => setCallHoursEnd(e.target.value)} className="input-apple w-full" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Max Retries</label>
            <input value={maxRetries} onChange={e => setMaxRetries(e.target.value)} className="input-apple w-full" />
          </div>
        </div>

        {/* Toggle switches */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Auto-retry failed calls</p>
              <p className="text-xs text-muted-foreground">Automatically retry calls that fail</p>
            </div>
            <button
              onClick={() => setAutoRetry(!autoRetry)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${autoRetry ? "bg-primary" : "bg-secondary"}`}
            >
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-card shadow-sm transition-transform duration-200 ${autoRetry ? "translate-x-5" : ""}`} />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Voicemail drop</p>
              <p className="text-xs text-muted-foreground">Leave pre-recorded voicemail on no answer</p>
            </div>
            <button
              onClick={() => setVoicemailDrop(!voicemailDrop)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${voicemailDrop ? "bg-primary" : "bg-secondary"}`}
            >
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-card shadow-sm transition-transform duration-200 ${voicemailDrop ? "translate-x-5" : ""}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Save */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50"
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
