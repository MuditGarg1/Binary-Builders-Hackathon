import { useTranslation } from 'react-i18next';
import {
  Landmark,
  Languages,
  Contrast,
  Volume2,
  VolumeX,
  UserCheck,
  FileSpreadsheet,
} from 'lucide-react';

export default function Header({
  activeTab,
  onTabChange,
  textScale,
  onTextScaleChange,
  highContrast,
  onToggleContrast,
  isSpeaking,
  onToggleSpeak,
  applicationStatus,
}) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language === 'hi' ? 'hi' : 'en';

  const handleLanguageChange = (lng) => {
    if (lng !== currentLang) {
      i18n.changeLanguage(lng);
    }
  };

  return (
    <header className="hc-surface sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      {/* Top accessibility & language utility strip */}
      <div className="border-b border-slate-100 bg-slate-900 text-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6">
          <span className="inline-flex items-center gap-1.5 font-medium text-amber-300">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
            {t('brand.prototypeBadge')}
          </span>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Text size selector */}
            <div
              className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-0.5"
              role="group"
              aria-label={t('nav.textSize')}
            >
              <span className="mr-1 text-slate-300">{t('nav.textSize')}:</span>
              {[
                { id: 'base', label: 'A' },
                { id: 'lg', label: 'A+' },
                { id: 'xl', label: 'A++' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onTextScaleChange(opt.id)}
                  aria-pressed={textScale === opt.id}
                  className={`rounded px-1.5 py-0.5 font-semibold transition ${
                    textScale === opt.id
                      ? 'bg-indigo-500 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* High contrast toggle */}
            <button
              type="button"
              onClick={onToggleContrast}
              aria-pressed={highContrast}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium transition ${
                highContrast
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('nav.highContrast')}</span>
            </button>

            {/* Audio guidance button */}
            <button
              type="button"
              onClick={onToggleSpeak}
              aria-pressed={isSpeaking}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium transition ${
                isSpeaking
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isSpeaking ? t('nav.stopReading') : t('nav.readAloud')}</span>
            </button>

            {/* Language switch */}
            <div
              className="inline-flex items-center rounded-md bg-slate-800 p-0.5"
              role="group"
              aria-label={t('nav.language')}
            >
              <Languages className="mx-1.5 h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                aria-pressed={currentLang === 'en'}
                className={`rounded px-2 py-0.5 font-semibold transition ${
                  currentLang === 'en'
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('hi')}
                aria-pressed={currentLang === 'hi'}
                className={`rounded px-2 py-0.5 font-semibold transition ${
                  currentLang === 'hi'
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main brand & navigation bar */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-900 text-white shadow-sm">
            <Landmark className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {t('brand.name')}
            </h1>
            <p className="hc-muted text-xs font-medium text-slate-600 sm:text-sm">
              {t('brand.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              applicationStatus === 'APPROVED'
                ? 'bg-emerald-100 text-emerald-800'
                : applicationStatus === 'CORRECTION_REQUIRED' ||
                    applicationStatus === 'REJECTED'
                  ? 'bg-rose-100 text-rose-800'
                  : applicationStatus === 'SUBMITTED' ||
                      applicationStatus === 'UNDER_REVIEW'
                    ? 'bg-indigo-100 text-indigo-800'
                    : 'bg-slate-100 text-slate-700'
            }`}
          >
            {t(`statuses.${applicationStatus}`)}
          </span>

          <nav className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1" aria-label="Workspace switch">
            <button
              type="button"
              onClick={() => onTabChange('customer')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                activeTab === 'customer'
                  ? 'bg-white text-indigo-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>{t('nav.customerPortal')}</span>
            </button>
            <button
              type="button"
              onClick={() => onTabChange('employee')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                activeTab === 'employee'
                  ? 'bg-white text-indigo-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t('nav.employeePreview')}</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
