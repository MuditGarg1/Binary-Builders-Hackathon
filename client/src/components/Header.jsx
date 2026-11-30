import { useTranslation } from 'react-i18next';
import {
  Landmark,
  Languages,
  UserCheck,
  FileText,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function Header({
  activeTab,
  onTabChange,
  applicationStatus,
  apiConnected = true,
}) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language === 'hi' ? 'hi' : 'en';

  const handleLanguageChange = (lng) => {
    if (lng !== currentLang) {
      i18n.changeLanguage(lng);
    }
  };

  const statusColors = {
    APPROVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    CORRECTION_REQUIRED: 'bg-amber-50 text-amber-700 border-amber-200',
    REJECTED: 'bg-rose-50 text-rose-700 border-rose-200',
    SUBMITTED: 'bg-blue-50 text-blue-700 border-blue-200',
    UNDER_REVIEW: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    DRAFT: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-900 text-white shadow-md shadow-blue-900/10">
            <Landmark className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                {t('brand.name') || 'NavBharat Bank'}
              </span>
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800 tracking-wide uppercase">
                AI Onboarding
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Individual Savings Account Assistant • PAN & Aadhaar Verification
            </p>
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Live API status */}
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            <span
              className={`h-2 w-2 rounded-full ${
                apiConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
              }`}
            />
            {apiConnected ? 'API Connected' : 'Connecting API...'}
          </div>

          {/* Current Application Status Pill */}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              statusColors[applicationStatus] || statusColors.DRAFT
            }`}
          >
            {applicationStatus === 'APPROVED' ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            ) : applicationStatus === 'CORRECTION_REQUIRED' ? (
              <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
            ) : null}
            Status: {applicationStatus}
          </span>

          {/* Language Switch */}
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs">
            <Languages className="mx-1.5 h-3.5 w-3.5 text-slate-500" />
            <button
              type="button"
              onClick={() => handleLanguageChange('en')}
              className={`rounded-md px-2 py-1 font-semibold transition ${
                currentLang === 'en'
                  ? 'bg-white text-blue-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLanguageChange('hi')}
              className={`rounded-md px-2 py-1 font-semibold transition ${
                currentLang === 'hi'
                  ? 'bg-white text-blue-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिन्दी
            </button>
          </div>

          {/* Mode Switch Tabs */}
          <nav className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => onTabChange('customer')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                activeTab === 'customer'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Customer Onboarding</span>
            </button>
            <button
              type="button"
              onClick={() => onTabChange('employee')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                activeTab === 'employee'
                  ? 'bg-indigo-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="h-4 w-4" />
              <span>Bank Employee Portal</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
