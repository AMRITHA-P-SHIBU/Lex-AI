import { useRef, useState } from 'react';
import { FileText, UploadCloud, X } from 'lucide-react';

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Drag-and-drop file upload zone with a floating upload icon illustration
 * that displays selected file names and formatted sizes.
 */
export default function FileDropzone({
  accept = '.pdf,.png,.jpg,.jpeg,.mp3,.wav,.docx',
  multiple = false,
  label = 'Drop legal documents or audio recordings here',
  hint = 'Supports PDF, DOCX, PNG/JPG scans, or MP3/WAV audio',
  onFilesSelected,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);

  const handleFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;
    const next = multiple ? [...files, ...incoming] : [incoming[0]];
    setFiles(next);
    onFilesSelected?.(next);
  };

  const removeFile = (index) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    onFilesSelected?.(next);
  };

  return (
    <div className="space-y-3">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
        className={`glass-card rounded-2xl p-8 text-center border-2 border-dashed transition-all cursor-pointer ${
          isDragging
            ? 'border-accent bg-accent/10 shadow-[0_0_28px_rgba(201,162,39,0.2)]'
            : 'border-white/20 hover:border-accent/55'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />

        <div className="animate-float-gentle w-14 h-14 mx-auto mb-4 rounded-2xl bg-accent/15 border border-accent/35 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(201,162,39,0.18)]">
          <UploadCloud className="w-7 h-7" />
        </div>

        <p className="text-sm sm:text-base font-semibold text-white">{label}</p>
        <p className="text-xs text-slate-400 mt-1">{hint}</p>
        <span className="mt-4 inline-block px-4 py-1.5 rounded-xl text-xs font-semibold bg-accent/15 text-accent border border-accent/35">
          Browse Files
        </span>
      </div>

      {/* Selected file list showing name & formatted size */}
      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="glass-card rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-4 h-4 text-accent shrink-0" />
                <span className="text-white font-medium truncate">
                  {file.name}
                </span>
                <span className="text-xs text-slate-400 shrink-0">
                  ({formatBytes(file.size)})
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(idx)}
                aria-label={`Remove ${file.name}`}
                className="p-1 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

