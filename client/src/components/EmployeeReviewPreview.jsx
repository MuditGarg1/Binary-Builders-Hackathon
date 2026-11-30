import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  UserCheck,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  FileImage,
} from 'lucide-react';
import { translateIssue } from '../services/validationService';

export default function EmployeeReviewPreview({
  application,
  applicationStatus,
  referenceId,
  validationResult,
  employeeNote,
  onEmployeeDecision,
  onBackToCustomer,
}) {
  const { t } = useTranslation();
  const [noteInput, setNoteInput] = useState(employeeNote || '');

  const hasBeenSubmitted =
    applicationStatus !== 'DRAFT' && applicationStatus !== 'INCOMPLETE';

  if (!hasBeenSubmitted) {
    return (
      <div className="hc-surface rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
          <UserCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">{t('employee.emptyTitle')}</h2>
        <p className="hc-muted mx-auto mt-1 max-w-lg text-sm text-slate-600">
          {t('employee.emptyDesc')}
        </p>
        <button
          type="button"
          onClick={onBackToCustomer}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('employee.backToForm')}
        </button>
      </div>
    );
  }

  const docEntries = [
    { key: 'panCard', label: t('sections.documents.panCard.label') },
    { key: 'aadhaarFront', label: t('sections.documents.aadhaarFront.label') },
    { key: 'aadhaarBack', label: t('sections.documents.aadhaarBack.label') },
    { key: 'applicantPhoto', label: t('sections.documents.applicantPhoto.label') },
    { key: 'signature', label: t('sections.documents.signature.label') },
    { key: 'addressProof', label: t('sections.documents.addressProof.label') },
  ].filter((d) => Boolean(application.documents[d.key]));

  return (
    <div className="space-y-6">
      <div className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{t('employee.title')}</h2>
            <p className="hc-muted mt-1 text-sm text-slate-600">{t('employee.subtitle')}</p>
          </div>
          <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-bold text-slate-700">
            REF: {referenceId}
          </span>
        </div>

        {/* Applicant Summary + Deterministic Checks */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="mb-3 text-xs font-bold tracking-wide text-slate-600 uppercase">
              {t('sections.review.summaryTitle')}
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">{t('sections.personal.fullName')}</dt>
                <dd className="font-semibold text-slate-900">{application.personal.fullName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">{t('sections.personal.dob')}</dt>
                <dd className="font-semibold text-slate-900">{application.personal.dob}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">{t('sections.identityAddress.panNumber')}</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {application.identity.panNumber}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">{t('sections.identityAddress.aadhaarNumber')}</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {application.identity.aadhaarNumber}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">{t('sections.identityAddress.pinCode')}</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {application.address.pinCode}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="mb-3 text-xs font-bold tracking-wide text-slate-600 uppercase">
              {t('employee.extractedPreview')}
            </h3>
            {validationResult.issues.length === 0 ? (
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {t('sections.review.noIssues')}
              </p>
            ) : (
              <ul className="space-y-1.5 text-xs">
                {validationResult.issues.map((issue, idx) => (
                  <li key={idx} className="rounded bg-white px-2.5 py-1.5 font-medium text-amber-900">
                    <span className="mr-2 font-mono font-bold">{issue.code}</span>
                    {translateIssue(t, issue)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Uploaded Images Preview */}
        <div className="mt-6">
          <h3 className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-slate-900">
            <FileImage className="h-4 w-4 text-indigo-700" aria-hidden="true" />
            {t('steps.documents')}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {docEntries.map((doc) => {
              const file = application.documents[doc.key];
              return (
                <div
                  key={doc.key}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                >
                  <div className="h-36 bg-slate-100 p-2">
                    {file.isPdf ? (
                      <div className="flex h-full items-center justify-center text-xs font-semibold text-slate-600">
                        {file.name}
                      </div>
                    ) : (
                      <img
                        src={file.previewUrl}
                        alt={doc.label}
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>
                  <div className="border-t border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800">
                    {doc.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Employee Human Decision Controls */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label
            htmlFor="employee-decision-notes"
            className="block text-sm font-bold text-slate-900"
          >
            {t('employee.decisionNotes')}
          </label>
          <textarea
            id="employee-decision-notes"
            rows={2}
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder={t('employee.decisionNotesPlaceholder')}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onEmployeeDecision('CORRECTION_REQUIRED', noteInput)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {t('employee.requestCorrection')}
            </button>

            <button
              type="button"
              onClick={() => onEmployeeDecision('APPROVED', noteInput)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {t('employee.approve')}
            </button>

            <button
              type="button"
              onClick={() => onEmployeeDecision('REJECTED', noteInput)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
            >
              <XCircle className="h-4 w-4" aria-hidden="true" />
              {t('employee.reject')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
