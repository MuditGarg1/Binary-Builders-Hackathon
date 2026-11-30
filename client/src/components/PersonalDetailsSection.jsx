import { useTranslation } from 'react-i18next';
import { User } from 'lucide-react';
import FormField from './FormField';
import { getInputClassName } from '../utils/inputStyles';
import { translateIssue } from '../services/validationService';

export default function PersonalDetailsSection({
  data,
  onChange,
  fieldErrors,
  disabled = false,
}) {
  const { t } = useTranslation();

  const update = (field, value) => onChange('personal', field, value);
  const err = (field) => translateIssue(t, fieldErrors[`personal.${field}`]);

  return (
    <section
      aria-labelledby="section-personal-heading"
      className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
          <User className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id="section-personal-heading" className="text-lg font-bold text-slate-900">
            {t('sections.personal.title')}
          </h2>
          <p className="hc-muted mt-0.5 text-sm text-slate-600">
            {t('sections.personal.subtitle')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormField
          id="personal-fullName"
          label={t('sections.personal.fullName')}
          hint={t('sections.personal.fullNameHint')}
          error={err('fullName')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="text"
              value={data.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              placeholder={t('sections.personal.fullNamePlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              autoComplete="name"
              className={getInputClassName(hasError)}
            />
          )}
        </FormField>

        <FormField
          id="personal-guardianName"
          label={t('sections.personal.guardianName')}
          error={err('guardianName')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="text"
              value={data.guardianName}
              onChange={(e) => update('guardianName', e.target.value)}
              placeholder={t('sections.personal.guardianNamePlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            />
          )}
        </FormField>

        <FormField
          id="personal-dob"
          label={t('sections.personal.dob')}
          hint={t('sections.personal.dobHint')}
          error={err('dob')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="date"
              value={data.dob}
              onChange={(e) => update('dob', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              max={new Date().toISOString().split('T')[0]}
              className={getInputClassName(hasError)}
            />
          )}
        </FormField>

        <FormField
          id="personal-gender"
          label={t('sections.personal.gender')}
          error={err('gender')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={data.gender}
              onChange={(e) => update('gender', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="">{t('options.select')}</option>
              <option value="male">{t('options.gender.male')}</option>
              <option value="female">{t('options.gender.female')}</option>
              <option value="other">{t('options.gender.other')}</option>
              <option value="preferNot">{t('options.gender.preferNot')}</option>
            </select>
          )}
        </FormField>

        <FormField
          id="personal-maritalStatus"
          label={t('sections.personal.maritalStatus')}
          error={err('maritalStatus')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={data.maritalStatus}
              onChange={(e) => update('maritalStatus', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="">{t('options.select')}</option>
              <option value="single">{t('options.maritalStatus.single')}</option>
              <option value="married">{t('options.maritalStatus.married')}</option>
              <option value="widowed">{t('options.maritalStatus.widowed')}</option>
              <option value="divorced">{t('options.maritalStatus.divorced')}</option>
            </select>
          )}
        </FormField>

        <FormField
          id="personal-nationality"
          label={t('sections.personal.nationality')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={data.nationality}
              onChange={(e) => update('nationality', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="indian">{t('options.nationality.indian')}</option>
              <option value="other">{t('options.nationality.other')}</option>
            </select>
          )}
        </FormField>

        <FormField
          id="personal-email"
          label={t('sections.personal.email')}
          error={err('email')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="email"
              value={data.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder={t('sections.personal.emailPlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              autoComplete="email"
              className={getInputClassName(hasError)}
            />
          )}
        </FormField>

        <FormField
          id="personal-mobile"
          label={t('sections.personal.mobile')}
          error={err('mobile')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <div className="flex">
              <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-100 px-3 text-sm font-semibold text-slate-600">
                +91
              </span>
              <input
                id={id}
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={data.mobile}
                onChange={(e) =>
                  update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
                }
                placeholder={t('sections.personal.mobilePlaceholder')}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                autoComplete="tel-national"
                className={getInputClassName(hasError, 'rounded-l-none')}
              />
            </div>
          )}
        </FormField>

        <FormField
          id="personal-alternatePhone"
          label={t('sections.personal.alternatePhone')}
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={data.alternatePhone}
              onChange={(e) =>
                update('alternatePhone', e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              placeholder={t('sections.personal.alternatePhonePlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            />
          )}
        </FormField>
      </div>
    </section>
  );
}
