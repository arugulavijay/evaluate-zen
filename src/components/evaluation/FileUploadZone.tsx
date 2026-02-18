import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, X, FileCode, FileText, Archive, Eye, CheckCircle, AlertCircle } from "lucide-react";

interface UploadedFile {
  file: File;
  id: string;
  preview?: string;
}

const ACCEPTED_TYPES = [".py", ".cpp", ".ino", ".zip", ".pdf", ".docx"];
const MAX_SIZE = 20 * 1024 * 1024; // 20MB

const getFileIcon = (name: string) => {
  if (name.endsWith(".py") || name.endsWith(".cpp") || name.endsWith(".ino")) return <FileCode className="w-5 h-5 text-neon-cyan" />;
  if (name.endsWith(".pdf") || name.endsWith(".docx")) return <FileText className="w-5 h-5 text-neon-purple" />;
  return <Archive className="w-5 h-5 text-neon-green" />;
};

const getFileType = (name: string) => {
  if (name.endsWith(".py")) return "Python";
  if (name.endsWith(".cpp")) return "C++";
  if (name.endsWith(".ino")) return "Arduino";
  if (name.endsWith(".zip")) return "Archive";
  if (name.endsWith(".pdf")) return "PDF";
  if (name.endsWith(".docx")) return "Word";
  return "File";
};

interface FileUploadZoneProps {
  onFilesReady: (files: UploadedFile[]) => void;
}

const FileUploadZone = ({ onFilesReady }: FileUploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const processFiles = useCallback((fileList: FileList | File[]) => {
    const newErrors: string[] = [];
    const newFiles: UploadedFile[] = [];

    Array.from(fileList).forEach((file) => {
      const ext = "." + file.name.split(".").pop()?.toLowerCase();
      if (!ACCEPTED_TYPES.includes(ext)) {
        newErrors.push(`${file.name}: Unsupported file type`);
        return;
      }
      if (file.size > MAX_SIZE) {
        newErrors.push(`${file.name}: File too large (max 20MB)`);
        return;
      }
      newFiles.push({ file, id: Math.random().toString(36).slice(2) });
    });

    setErrors(newErrors);
    const updated = [...files, ...newFiles];
    setFiles(updated);
    onFilesReady(updated);
  }, [files, onFilesReady]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  }, [processFiles]);

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const removeFile = (id: string) => {
    const updated = files.filter(f => f.id !== id);
    setFiles(updated);
    onFilesReady(updated);
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative rounded-xl border-2 border-dashed p-10 text-center transition-all duration-300 cursor-pointer group ${
          isDragging
            ? "border-neon-cyan bg-neon-cyan/10 shadow-neon-cyan scale-[1.02]"
            : "border-border hover:border-neon-cyan/50 hover:bg-neon-cyan/5"
        }`}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        <input
          id="file-input"
          type="file"
          multiple
          accept={ACCEPTED_TYPES.join(",")}
          className="hidden"
          onChange={(e) => e.target.files && processFiles(e.target.files)}
        />

        <div className={`mx-auto mb-4 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
          isDragging ? "bg-neon-cyan/20 scale-110" : "bg-muted group-hover:bg-neon-cyan/10"
        }`}>
          <Upload className={`w-7 h-7 transition-colors ${isDragging ? "text-neon-cyan" : "text-muted-foreground group-hover:text-neon-cyan"}`} />
        </div>

        <h3 className="font-display font-semibold text-foreground mb-1">
          {isDragging ? "Drop files here" : "Drag & drop your project files"}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">or click to browse files</p>
        <div className="flex flex-wrap justify-center gap-1.5">
          {ACCEPTED_TYPES.map(ext => (
            <span key={ext} className="badge-cyan text-xs">{ext}</span>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-2">Max 20MB per file</p>

        {isDragging && (
          <div className="absolute inset-0 rounded-xl border-2 border-neon-cyan animate-pulse-neon pointer-events-none" />
        )}
      </div>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="space-y-2">
          {errors.map((err, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-destructive">
              <AlertCircle className="w-4 h-4 shrink-0" /> {err}
            </div>
          ))}
        </div>
      )}

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
            {files.length} file{files.length > 1 ? "s" : ""} ready for upload
          </p>
          {files.map(({ file, id }) => (
            <div key={id} className="glass-card p-3 flex items-center gap-3 animate-fade-in-up">
              <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
                {getFileIcon(file.name)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="badge-cyan">{getFileType(file.name)}</span>
                  <span className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-neon-green" />
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(id); }}
                  className="w-6 h-6 rounded flex items-center justify-center hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUploadZone;
