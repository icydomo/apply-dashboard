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
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Upload Leads</h1>
        <p className="text-sm text-muted-foreground mt-1">Import patient contacts via CSV file</p>
      </div>

      {/* Download template */}
      <button className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
        <Download className="w-4 h-4" />
        Download CSV Template
      </button>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`
          apple-card border-2 border-dashed p-12 text-center transition-all duration-200 cursor-pointer
          ${dragOver ? "border-primary bg-accent" : "border-border"}
        `}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        <input id="file-input" type="file" accept=".csv,.xlsx" className="hidden" onChange={handleFileInput} />
        <motion.div animate={{ scale: dragOver ? 1.05 : 1 }} transition={{ duration: 0.2 }}>
          <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-medium text-foreground">Drop your CSV file here</p>
          <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
        </motion.div>
      </div>

      {/* File preview */}
      {file && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="apple-card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
              <p className="text-xs text-muted-foreground">{file.size} · {file.rows} rows</p>
            </div>
            <button onClick={() => { setFile(null); setUploaded(false); }} className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>

          {!uploaded && (
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="mt-4 w-full h-10 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Leads"}
            </button>
          )}

          {uploaded && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-3 rounded-xl bg-[hsl(142_69%_49%/0.08)] text-center">
              <p className="text-sm font-medium text-success">✓ {file.rows} leads uploaded successfully</p>
            </motion.div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
