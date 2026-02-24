import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, FileSpreadsheet, X, Download } from "lucide-react";

interface FilePreview {
  name: string;
  size: string;
  rows: number;
}

export default function UploadLeads() {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<FilePreview | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) simulateFile(f.name);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) simulateFile(f.name);
  }, []);

  const simulateFile = (name: string) => {
    setFile({ name, size: "24 KB", rows: 25 });
    setUploaded(false);
  };

  const handleUpload = async () => {
    setUploading(true);
    await new Promise(r => setTimeout(r, 1500));
    setUploading(false);
    setUploaded(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }} className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Upload Leads</h1>
        <p className="text-sm text-muted-foreground mt-1">Import patient contacts via CSV file</p>
      </div>

      <button className="inline-flex items-center gap-1.5 text-[13px] text-primary hover:underline transition-colors">
        <Download className="w-4 h-4" />
        Download CSV Template
      </button>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`
          apple-card border-2 border-dashed p-14 text-center transition-all duration-300 cursor-pointer
          ${dragOver ? "border-primary bg-accent/50 scale-[1.01]" : "border-border/60 hover:border-border"}
        `}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        <input id="file-input" type="file" accept=".csv,.xlsx" className="hidden" onChange={handleFileInput} />
        <motion.div animate={{ scale: dragOver ? 1.08 : 1 }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}>
          <div className="w-14 h-14 rounded-2xl bg-secondary/60 flex items-center justify-center mx-auto mb-4">
            <Upload className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-[14px] font-medium text-foreground">Drop your CSV file here</p>
          <p className="text-[12px] text-muted-foreground mt-1">or click to browse</p>
        </motion.div>
      </div>

      {/* File preview */}
      {file && (
        <motion.div initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }} className="apple-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-foreground truncate">{file.name}</p>
              <p className="text-[11px] text-muted-foreground">{file.size} · {file.rows} rows</p>
            </div>
            <button onClick={() => { setFile(null); setUploaded(false); }} className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {!uploaded && (
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="mt-4 w-full btn-primary"
            >
              {uploading ? "Uploading..." : "Upload Leads"}
            </button>
          )}

          {uploaded && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 p-3.5 rounded-xl bg-[hsl(142_69%_49%/0.06)] text-center">
              <p className="text-[13px] font-medium text-success">✓ {file.rows} leads uploaded successfully</p>
            </motion.div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
