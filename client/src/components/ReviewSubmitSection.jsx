import { useTranslation } from 'react-i18next';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Send,
  Sparkles,
  ArrowRight,
  Edit3,
} from 'lucide-react';
import { translateIssue } from '../services/validationService';

export default function ReviewSubmitSection({
  application,
  validationResult,
  hasRunPreCheck,
  applicationStatus,
  referenceId,
  onRunPreCheck,
  onToggleConsent,
  onJumpToSection,
  onSubmit,
  onOpenEmployeePreview,
  onEnableEditing,
}) {
  const { t } = useTranslation();
  const isSubmitted =
    applicationStatus === 'SUBMITTED' ||
    applicationStatus === 'UNDER_REVIEW' ||
    applicationStatus === 'APPROVED' ||
    applicationStatus === 'REJECTED';

  return (
    <section
      aria-labelledby="section-review-heading"
      className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="section-review-heading" className="text-lg font-bold text-slate-900">
              {t('sections.review.title')}
            </h2>
            <p className="hc-muted mt-0.5 text-sm text-slate-600">
              {t('sections.review.subtitle')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRunPreCheck}
          className="inline-flex items-center gap-2 rounded-xl border border-indigo-600 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-900 transition hover:bg-indigo-100"
        >
          <Sparkles className="h-4 w-4 text-indigo-700" aria-hidden="true" />
          {t('sections.review.runPreCheck')}
        </button>
      </div>

      {/* Deterministic Validation Results */}
      {hasRunPreCheck && (
        <div
          aria-live="polite"
          className={`mb-6 rounded-xl border p-4 ${
            validationResult.issues.length === 0
              ? 'border-emerald-200 bg-emerald-50'
              : 'border-amber-300 bg-amber-50'
          }`}
        >
          <div className="flex items-start gap-3">
            {validationResult.issues.length === 0 ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            ) : (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            )}
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900">
                {validationResult.issues.length === 0
                  ? t('sections.review.noIssues')
                  : t('sections.review.issuesFound', {
                      count: validationResult.issues.length,
                    })}
              </p>

              {validationResult.issues.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {validationResult.issues.map((issue, idx) => (
                    <li
                      key={`${issue.code}-${issue.fieldKey || idx}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono font-semibold text-slate-700">
                          {issue.code}
                        </span>
                        <span className="font-medium text-slate-800">
                          {translateIssue(t, issue)}
                        </span>
                      </div>
                      {issue.section !== 'review' && (
                        <button
                          type="button"
                          onClick={() => onJumpToSection(issue.section)}
                          className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:underline"
                        >
                          <span>{t(`steps.${issue.section}`)}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Application Summary Grid */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <h3 className="mb-4 text-sm font-bold tracking-wide text-slate-700 uppercase">
          {t('sections.review.summaryTitle')}
        </h3>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-slate-500">
              {t('sections.personal.fullName')}
            </dt>
            <dd className="font-semibold text-slate-900">
              {application.personal.fullName || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">
              {t('sections.personal.dob')}
            </dt>
            <dd className="font-semibold text-slate-900">
              {application.personal.dob || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">
              {t('sections.personal.mobile')} / {t('sections.personal.email')}
            </dt>
            <dd className="font-semibold text-slate-900">
              {application.personal.mobile ? `+91 ${application.personal.mobile}` : '—'}
              {application.personal.email ? ` • ${application.personal.email}` : ''}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">
              {t('sections.identityAddress.panNumber')}
            </dt>
            <dd className="font-mono font-semibold text-slate-900">
              {application.identity.panNumber || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">
              {t('sections.identityAddress.aadhaarNumber')}
            </dt>
            <dd className="font-mono font-semibold text-slate-900">
              {application.identity.aadhaarNumber || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">
              {t('sections.accountNominee.accountType')}
            </dt>
            <dd className="font-semibold text-slate-900">
              {t(`options.accountType.${application.account.accountType}`)}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-xs font-medium text-slate-500">
              {t('sections.identityAddress.currentAddressTitle')}
            </dt>
            <dd className="font-semibold text-slate-900">
              {[
                application.address.line1,
                application.address.line2,
                application.address.city,
                application.address.district,
                application.address.state,
                application.address.pinCode,
              ]
                .filter(Boolean)
                .join(', ') || '—'}
            </dd>
          </div>
        </dl>
      </div>

      {/* Declarations & Submit */}
      {!isSubmitted ? (
        <>
          <div className="mb-6 space-y-3 rounded-xl border border-slate-200 p-4">
            <h3 className="text-sm font-bold text-slate-900">
              {t('sections.review.declarationsTitle')}
            </h3>

            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-800">
              <input
                type="checkbox"
                checked={application.consent.taxResident}
                onChange={(e) => onToggleConsent('taxResident', e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span>{t('sections.review.taxResident')}</span>
            </label>

            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-800">
              <input
                type="checkbox"
                checked={application.consent.termsAccepted}
                onChange={(e) => onToggleConsent('termsAccepted', e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
              />
              <span>{t('sections.review.termsAccepted')}</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-900 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-800"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {applicationStatus === 'CORRECTION_REQUIRED'
                ? t('sections.review.resubmitBtn')
                : t('sections.review.submitBtn')}
            </button>
          </div>
        </>
      ) : (
        <div
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-emerald-950">
                  {t('sections.review.submittedTitle')}
                </h3>
                <p className="mt-1 text-sm text-emerald-900">
                  {t('sections.review.submittedDesc', { refId: referenceId })}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onEnableEditing}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('sections.review.editApplication')}
              </button>
              <button
                type="button"
                onClick={onOpenEmployeePreview}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-900 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800"
              >
                <span>{t('sections.review.goToEmployee')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
