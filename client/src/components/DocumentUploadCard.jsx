import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  ZoomIn,
  Trash2,
  RefreshCw,
  FileText,
  Sparkles,
} from 'lucide-react';
import { formatBytes, validateUploadedFile } from '../services/validationService';

export default function DocumentUploadCard({
  docKey,
  title,
  description,
  required = true,
  allowPdf = false,
  fileData,
  errorMessage,
  onFileChange,
  onLoadSample,
  onInspect,
}) {
  const { t } = useTranslation();
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [localError, setLocalError] = useState(null);

  const acceptAttr = allowPdf
    ? 'image/png,image/jpeg,image/webp,application/pdf'
    : 'image/png,image/jpeg,image/webp';

  const processFile = (file) => {
    setLocalError(null);
    const check = validateUploadedFile(file, allowPdf);
    if (!check.valid) {
      setLocalError(t(`validation.${check.code}`));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      if (file.type === 'application/pdf') {
        onFileChange(docKey, {
          name: file.name,
          type: file.type,
          size: file.size,
          width: null,
          height: null,
          previewUrl: dataUrl,
          isPdf: true,
          uploadedAt: new Date().toISOString(),
        });
      } else {
        const img = new Image();
        img.onload = () => {
          onFileChange(docKey, {
            name: file.name,
            type: file.type,
            size: file.size,
            width: img.naturalWidth,
            height: img.naturalHeight,
            previewUrl: dataUrl,
            isPdf: false,
            uploadedAt: new Date().toISOString(),
          });
        };
        img.onerror = () => {
          setLocalError(t('validation.UNSUPPORTED_FORMAT'));
        };
        img.src = dataUrl;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const activeError = localError || errorMessage;

  return (
    <div
      className={`hc-surface flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs transition ${
        activeError
          ? 'border-rose-300 ring-1 ring-rose-200'
          : fileData
            ? 'border-emerald-300 bg-emerald-50/20'
            : 'border-slate-200'
      }`}
    >
      <div>
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {title}
              {required && (
                <span className="ml-1 text-rose-600" aria-hidden="true">
                  *
                </span>
              )}
            </h3>
            <p className="hc-muted mt-0.5 text-xs leading-relaxed text-slate-600">
              {description}
            </p>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              fileData
                ? 'bg-emerald-100 text-emerald-800'
                : required
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            {fileData ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('sections.documents.uploaded')}
              </>
            ) : required ? (
              t('sections.documents.missing')
            ) : (
              t('sections.documents.optional')
            )}
          </span>
        </div>

        <input
          ref={inputRef}
          id={`upload-${docKey}`}
          type="file"
          accept={acceptAttr}
          onChange={handleInputChange}
          className="sr-only"
          aria-label={title}
        />

        {!fileData ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`mt-3 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition ${
              dragActive
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-slate-300 bg-slate-50/80 hover:border-indigo-400 hover:bg-indigo-50/40'
            }`}
          >
            <UploadCloud className="mb-2 h-8 w-8 text-indigo-600" aria-hidden="true" />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="text-sm font-semibold text-indigo-700 underline-offset-2 hover:underline"
            >
              {t('sections.documents.uploadPrompt')}
            </button>
            <p className="mt-1 text-xs text-slate-500">
              {allowPdf
                ? t('sections.documents.acceptedFormatsWithPdf')
                : t('sections.documents.acceptedFormats')}
            </p>
          </div>
        ) : (
          <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            {fileData.isPdf ? (
              <div className="flex h-40 flex-col items-center justify-center gap-2 bg-slate-100 p-4 text-center">
                <FileText className="h-10 w-10 text-indigo-700" aria-hidden="true" />
                <span className="max-w-full truncate text-xs font-semibold text-slate-800">
                  {fileData.name}
                </span>
                <span className="text-xs text-slate-500">{formatBytes(fileData.size)}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onInspect(fileData, title)}
                className="group relative block h-44 w-full overflow-hidden bg-slate-100 text-left"
                title={t('sections.documents.zoom')}
              >
                <img
                  src={fileData.previewUrl}
                  alt={title}
                  className="h-full w-full object-contain p-2 transition duration-200 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2 py-1 text-xs font-medium text-white shadow-xs">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('sections.documents.zoom')}
                </span>
              </button>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-3 py-2 text-xs">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-800">{fileData.name}</p>
                <p className="text-slate-500">
                  {fileData.width && fileData.height
                    ? t('sections.documents.fileInfo', {
                        size: formatBytes(fileData.size),
                        dims: `${fileData.width}×${fileData.height}px`,
                      })
                    : formatBytes(fileData.size)}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('sections.documents.replace')}
                </button>
                <button
                  type="button"
                  onClick={() => onFileChange(docKey, null)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('sections.documents.remove')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {!fileData && onLoadSample && (
          <button
            type="button"
            onClick={() => {
              setLocalError(null);
              onLoadSample(docKey);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t('sections.documents.loadSample')}
          </button>
        )}

        {activeError && (
          <p role="alert" className="inline-flex items-start gap-1.5 text-xs font-medium text-rose-700">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{activeError}</span>
          </p>
        )}
      </div>
    </div>
  );
}
