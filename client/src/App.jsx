import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Layers,
  ListChecks,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import Header from './components/Header';
import PersonalDetailsSection from './components/PersonalDetailsSection';
import IdentityAddressSection from './components/IdentityAddressSection';
import AccountNomineeSection from './components/AccountNomineeSection';
import DocumentsSection from './components/DocumentsSection';
import ReviewSubmitSection from './components/ReviewSubmitSection';
import EmployeeReviewPreview from './components/EmployeeReviewPreview';
import {
  INITIAL_APPLICATION_STATE,
  SYNTHETIC_DEMO_DATA,
} from './constants/formOptions';
import {
  computeCompleteness,
  validateApplication,
} from './services/validationService';
import { generateSyntheticSampleDoc } from './services/sampleImageGenerator';

const STEP_IDS = [
  'personal',
  'identityAddress',
  'accountNominee',
  'documents',
  'review',
];

export default function App() {
  const { t, i18n } = useTranslation();

  const [activeTab, setActiveTab] = useState('customer');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [viewAllSections, setViewAllSections] = useState(true);
  const [textScale, setTextScale] = useState('base');
  const [highContrast, setHighContrast] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [application, setApplication] = useState(INITIAL_APPLICATION_STATE);
  const [applicationStatus, setApplicationStatus] = useState('DRAFT');
  const [referenceId, setReferenceId] = useState('NB-SB-2026-0148');
  const [employeeNote, setEmployeeNote] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [hasRunPreCheck, setHasRunPreCheck] = useState(false);

  // Sync accessibility classes onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-scale-lg', 'text-scale-xl', 'high-contrast');
    if (textScale === 'lg') root.classList.add('text-scale-lg');
    if (textScale === 'xl') root.classList.add('text-scale-xl');
    if (highContrast) root.classList.add('high-contrast');
  }, [textScale, highContrast]);

  // Clean up speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const validationResult = useMemo(
    () => validateApplication(application),
    [application]
  );

  const completeness = useMemo(
    () => computeCompleteness(application),
    [application]
  );

  const visibleFieldErrors = showErrors ? validationResult.fieldErrors : {};

  const handleNestedChange = (group, field, value) => {
    setApplication((prev) => ({
      ...prev,
      [group]: {
        ...prev[group],
        [field]: value,
      },
    }));
  };

  const handleDocumentChange = (docKey, fileData) => {
    setApplication((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docKey]: fileData,
      },
    }));
  };

  const handleLoadSampleDoc = (docKey) => {
    const sample = generateSyntheticSampleDoc(docKey, application);
    if (sample) {
      handleDocumentChange(docKey, sample);
    }
  };

  const handleFillSyntheticDemo = () => {
    const merged = {
      ...SYNTHETIC_DEMO_DATA,
      documents: {
        panCard: generateSyntheticSampleDoc('panCard', SYNTHETIC_DEMO_DATA),
        aadhaarFront: generateSyntheticSampleDoc('aadhaarFront', SYNTHETIC_DEMO_DATA),
        aadhaarBack: generateSyntheticSampleDoc('aadhaarBack', SYNTHETIC_DEMO_DATA),
        applicantPhoto: generateSyntheticSampleDoc('applicantPhoto', SYNTHETIC_DEMO_DATA),
        signature: generateSyntheticSampleDoc('signature', SYNTHETIC_DEMO_DATA),
        addressProof: null,
      },
    };
    setApplication(merged);
    setShowErrors(false);
    setHasRunPreCheck(false);
    if (applicationStatus !== 'CORRECTION_REQUIRED') {
      setApplicationStatus('DRAFT');
    }
  };

  const handleResetForm = () => {
    setApplication(INITIAL_APPLICATION_STATE);
    setApplicationStatus('DRAFT');
    setEmployeeNote('');
    setShowErrors(false);
    setHasRunPreCheck(false);
    setActiveStepIndex(0);
  };

  const handleRunPreCheck = () => {
    setShowErrors(true);
    setHasRunPreCheck(true);
  };

  const handleSubmitApplication = () => {
    setShowErrors(true);
    setHasRunPreCheck(true);
    if (!validationResult.isReadyToSubmit) {
      setApplicationStatus('INCOMPLETE');
      return;
    }
    const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
    setReferenceId(`NB-SB-2026-${randomSuffix}`);
    setApplicationStatus('SUBMITTED');
  };

  const handleJumpToSection = (sectionId) => {
    const idx = STEP_IDS.indexOf(sectionId);
    if (idx !== -1) {
      setActiveStepIndex(idx);
    }
  };

  const handleToggleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const textToRead = `${t('brand.name')}. ${t('banner.title')}. ${t('banner.description')}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = i18n.language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleEmployeeDecision = (decision, notes) => {
    setEmployeeNote(notes);
    setApplicationStatus(decision);
    if (decision === 'CORRECTION_REQUIRED') {
      setActiveTab('customer');
      setShowErrors(true);
    }
  };

  const isLocked =
    applicationStatus === 'SUBMITTED' ||
    applicationStatus === 'UNDER_REVIEW' ||
    applicationStatus === 'APPROVED' ||
    applicationStatus === 'REJECTED';

  const currentStepId = STEP_IDS[activeStepIndex];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a href="#main-content" className="skip-link">
        {t('nav.skipToMain')}
      </a>

      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        textScale={textScale}
        onTextScaleChange={setTextScale}
        highContrast={highContrast}
        onToggleContrast={() => setHighContrast((v) => !v)}
        isSpeaking={isSpeaking}
        onToggleSpeak={handleToggleSpeak}
        applicationStatus={applicationStatus}
      />

      <main id="main-content" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Synthetic Data Banner + Quick Demo Controls */}
        <div className="hc-surface mb-6 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 p-4 text-white shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-sm font-bold text-amber-300">{t('banner.title')}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                {t('banner.description')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleFillSyntheticDemo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t('banner.fillDemo')}
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-500 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {t('banner.clearForm')}
              </button>
            </div>
          </div>
        </div>

        {/* Employee Correction Request Notice */}
        {applicationStatus === 'CORRECTION_REQUIRED' && activeTab === 'customer' && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-4 text-rose-950"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold">{t('employee.employeeCorrectionAlert')}</p>
              <p className="mt-0.5 text-sm">
                {employeeNote || t('sections.review.subtitle')}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'employee' ? (
          <EmployeeReviewPreview
            application={application}
            applicationStatus={applicationStatus}
            referenceId={referenceId}
            validationResult={validationResult}
            employeeNote={employeeNote}
            onEmployeeDecision={handleEmployeeDecision}
            onBackToCustomer={() => setActiveTab('customer')}
          />
        ) : (
          <div className="space-y-6">
            {/* Progress, Stepper & View-All Mode Bar */}
            <div className="hc-surface rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold tracking-wide text-slate-600 uppercase">
                    {t('steps.completeness')}:
                  </span>
                  <div className="h-2.5 w-36 overflow-hidden rounded-full bg-slate-200 sm:w-48">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${completeness}%` }}
                    />
                  </div>
                  <span className="text-sm font-extrabold text-slate-900">
                    {completeness}%
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setViewAllSections((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {viewAllSections ? (
                    <>
                      <ListChecks className="h-4 w-4 text-indigo-700" aria-hidden="true" />
                      {t('steps.viewSteps')}
                    </>
                  ) : (
                    <>
                      <Layers className="h-4 w-4 text-indigo-700" aria-hidden="true" />
                      {t('steps.viewAll')}
                    </>
                  )}
                </button>
              </div>

              {/* Step pills */}
              <nav aria-label="Application sections" className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {STEP_IDS.map((stepId, index) => {
                  const isActive = !viewAllSections && activeStepIndex === index;
                  return (
                    <button
                      key={stepId}
                      type="button"
                      onClick={() => {
                        setViewAllSections(false);
                        setActiveStepIndex(index);
                      }}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                        isActive
                          ? 'border-indigo-700 bg-indigo-900 text-white shadow-xs'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                          isActive
                            ? 'bg-white text-indigo-900'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="truncate">{t(`steps.${stepId}`)}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Form Sections (All Sections Mode or Step-by-Step Mode) */}
            {(viewAllSections || currentStepId === 'personal') && (
              <PersonalDetailsSection
                data={application.personal}
                onChange={handleNestedChange}
                fieldErrors={visibleFieldErrors}
                disabled={isLocked}
              />
            )}

            {(viewAllSections || currentStepId === 'identityAddress') && (
              <IdentityAddressSection
                identity={application.identity}
                address={application.address}
                onChange={handleNestedChange}
                fieldErrors={visibleFieldErrors}
                disabled={isLocked}
              />
            )}

            {(viewAllSections || currentStepId === 'accountNominee') && (
              <AccountNomineeSection
                account={application.account}
                nominee={application.nominee}
                onChange={handleNestedChange}
                fieldErrors={visibleFieldErrors}
                disabled={isLocked}
              />
            )}

            {(viewAllSections || currentStepId === 'documents') && (
              <DocumentsSection
                documents={application.documents}
                onFileChange={handleDocumentChange}
                onLoadSample={handleLoadSampleDoc}
                fieldErrors={visibleFieldErrors}
              />
            )}

            {(viewAllSections || currentStepId === 'review') && (
              <ReviewSubmitSection
                application={application}
                validationResult={validationResult}
                hasRunPreCheck={hasRunPreCheck}
                applicationStatus={applicationStatus}
                referenceId={referenceId}
                onRunPreCheck={handleRunPreCheck}
                onToggleConsent={(field, val) =>
                  handleNestedChange('consent', field, val)
                }
                onJumpToSection={(sec) => {
                  setViewAllSections(false);
                  handleJumpToSection(sec);
                }}
                onSubmit={handleSubmitApplication}
                onOpenEmployeePreview={() => setActiveTab('employee')}
                onEnableEditing={() => setApplicationStatus('DRAFT')}
              />
            )}

            {/* Step-by-step pagination buttons */}
            {!viewAllSections && (
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  {t('steps.previous')}
                </button>

                <span className="text-xs font-semibold text-slate-500">
                  {t('steps.stepOf', {
                    current: activeStepIndex + 1,
                    total: STEP_IDS.length,
                  })}
                </span>

                <button
                  type="button"
                  disabled={activeStepIndex === STEP_IDS.length - 1}
                  onClick={() =>
                    setActiveStepIndex((i) => Math.min(STEP_IDS.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {t('steps.next')}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
