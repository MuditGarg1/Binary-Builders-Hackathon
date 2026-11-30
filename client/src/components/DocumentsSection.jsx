import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileImage, CheckCircle2, CircleDashed, X } from 'lucide-react';
import DocumentUploadCard from './DocumentUploadCard';
import { translateIssue } from '../services/validationService';

const DOC_SLOTS = [
  { key: 'panCard', required: true, allowPdf: false },
  { key: 'aadhaarFront', required: true, allowPdf: false },
  { key: 'aadhaarBack', required: true, allowPdf: false },
  { key: 'applicantPhoto', required: true, allowPdf: false },
  { key: 'signature', required: true, allowPdf: false },
  { key: 'addressProof', required: false, allowPdf: true },
];

export default function DocumentsSection({
  documents,
  onFileChange,
  onLoadSample,
  fieldErrors,
}) {
  const { t } = useTranslation();
  const [inspectTarget, setInspectTarget] = useState(null);

  return (
    <section
      aria-labelledby="section-documents-heading"
      className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      <div className="mb-5 flex items-start gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
          <FileImage className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id="section-documents-heading" className="text-lg font-bold text-slate-900">
            {t('sections.documents.title')}
          </h2>
          <p className="hc-muted mt-0.5 text-sm text-slate-600">
            {t('sections.documents.subtitle')}
          </p>
        </div>
      </div>

      {/* Document Readiness Checklist Strip */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
        <p className="mb-2.5 text-xs font-bold tracking-wide text-slate-600 uppercase">
          {t('sections.documents.checklistTitle')}
        </p>
        <div className="flex flex-wrap gap-2">
          {DOC_SLOTS.map((slot) => {
            const present = Boolean(documents[slot.key]);
            return (
              <span
                key={slot.key}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  present
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : slot.required
                      ? 'border-amber-200 bg-amber-50 text-amber-800'
                      : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                {present ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{t(`sections.documents.${slot.key}.label`)}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Document Upload Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DOC_SLOTS.map((slot) => (
          <DocumentUploadCard
            key={slot.key}
            docKey={slot.key}
            title={t(`sections.documents.${slot.key}.label`)}
            description={t(`sections.documents.${slot.key}.desc`)}
            required={slot.required}
            allowPdf={slot.allowPdf}
            fileData={documents[slot.key]}
            errorMessage={translateIssue(t, fieldErrors[`documents.${slot.key}`])}
            onFileChange={onFileChange}
            onLoadSample={onLoadSample}
            onInspect={(fileData, title) => setInspectTarget({ fileData, title })}
          />
        ))}
      </div>

      {/* Image Zoom Inspection Modal */}
      {inspectTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectTarget.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setInspectTarget(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {inspectTarget.title}
                </h3>
                <p className="text-xs text-slate-500">{inspectTarget.fileData.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setInspectTarget(null)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                {t('sections.documents.closePreview')}
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center overflow-auto bg-slate-100 p-6">
              <img
                src={inspectTarget.fileData.previewUrl}
                alt={inspectTarget.title}
                className="max-h-[68vh] w-auto rounded-lg object-contain shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
