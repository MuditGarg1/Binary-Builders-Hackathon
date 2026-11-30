import { useRef } from 'react';
import {
  UploadCloud,
  Trash2,
  Sparkles,
  CreditCard,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Eye,
} from 'lucide-react';

export default function DocumentUploadCard({
  title,
  docType, // 'panCard' | 'aadhaarCard'
  description,
  documentData,
  onUpload,
  onGenerateSample,
  onRemove,
  hasError = false,
  errorMessage = '',
  analysis = null, // { authenticityScore, matchPercentage, isFake, verdict, reasons }
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onUpload({
        fileName: file.name,
        fileType: file.type,
        dataUrl: reader.result,
        extractedNumber: '',
        extractedName: '',
        extractedDob: '',
      });
    };
    reader.readAsDataURL(file);
  };

  const hasDoc = Boolean(documentData && (documentData.dataUrl || documentData.fileName));
  const isFake = analysis?.isFake;
  const matchPct = analysis ? analysis.matchPercentage : null;

  return (
    <div
      className={`rounded-2xl border p-5 transition-all duration-200 ${
        isFake || hasError
          ? 'border-rose-400 bg-rose-50/50 shadow-xs'
          : hasDoc
            ? 'border-blue-200 bg-blue-50/20 shadow-xs'
            : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              isFake
                ? 'bg-rose-600 text-white shadow-sm'
                : hasDoc
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            {isFake ? <ShieldAlert className="h-5 w-5" /> : <CreditCard className="h-5 w-5" />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{description}</p>
          </div>
        </div>

        {hasDoc && (
          <div className="text-right">
            {isFake ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800">
                <AlertTriangle className="h-3 w-3" />
                FAKE / TAMPERED
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <ShieldCheck className="h-3 w-3" />
                Uploaded
              </span>
            )}
          </div>
        )}
      </div>

      {/* Upload Dropzone or Document Preview */}
      <div className="mt-4">
        {hasDoc ? (
          <div className="space-y-3">
            <div className="relative group overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
              <img
                src={documentData.dataUrl}
                alt={title}
                className={`w-full max-h-52 object-contain transition group-hover:opacity-95 ${
                  isFake ? 'border-2 border-rose-500 bg-rose-950/20' : 'bg-slate-950/20'
                }`}
              />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <a
                  href={documentData.dataUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-md hover:bg-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Full
                </a>
              </div>
            </div>

            {/* Authenticity Percentage Bar */}
            {matchPct !== null && (
              <div
                className={`p-2.5 rounded-xl border text-xs ${
                  isFake || matchPct < 40
                    ? 'bg-rose-100/70 border-rose-300 text-rose-950'
                    : matchPct < 70
                      ? 'bg-amber-100/70 border-amber-300 text-amber-950'
                      : 'bg-emerald-100/70 border-emerald-300 text-emerald-950'
                }`}
              >
                <div className="flex items-center justify-between font-bold mb-1">
                  <span>Authenticity & Match Score:</span>
                  <span className="text-sm font-extrabold">{matchPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isFake || matchPct < 40
                        ? 'bg-rose-600'
                        : matchPct < 70
                          ? 'bg-amber-500'
                          : 'bg-emerald-600'
                    }`}
                    style={{ width: `${matchPct}%` }}
                  />
                </div>
                {analysis?.reasons?.length > 0 && (
                  <p className="text-[11px] mt-1.5 opacity-90 leading-tight">
                    {analysis.reasons[0]}
                  </p>
                )}
              </div>
            )}

            {/* Extracted Information Chips */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                {documentData.extractedNumber && (
                  <span className="inline-flex items-center rounded-md bg-blue-100 px-2 py-0.5 font-mono font-bold text-blue-900">
                    ID: {documentData.extractedNumber}
                  </span>
                )}
                {documentData.extractedName && (
                  <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                    Name: {documentData.extractedName}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/50 p-6 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all"
          >
            <UploadCloud className="h-9 w-9 text-blue-600 mb-2" />
            <p className="text-xs font-bold text-slate-800">
              Click or drag image to upload
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Supports PNG, JPG, or SVG (Max 5MB)
            </p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/svg+xml"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Synthetic sample generation button */}
      {!hasDoc && (
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-[11px] text-slate-500">Need a test document?</span>
          <button
            type="button"
            onClick={onGenerateSample}
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Generate Synthetic {docType === 'panCard' ? 'PAN' : 'Aadhaar'}
          </button>
        </div>
      )}

      {hasError && errorMessage && (
        <p className="mt-2 text-xs font-medium text-rose-600">{errorMessage}</p>
      )}
    </div>
  );
}
