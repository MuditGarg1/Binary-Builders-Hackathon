import { useTranslation } from 'react-i18next';
import { Briefcase, Users } from 'lucide-react';
import FormField from './FormField';
import { getInputClassName } from '../utils/inputStyles';
import { translateIssue } from '../services/validationService';

export default function AccountNomineeSection({
  account,
  nominee,
  onChange,
  fieldErrors,
  disabled = false,
}) {
  const { t } = useTranslation();

  const updateAcc = (field, value) => onChange('account', field, value);
  const updateNom = (field, value) => onChange('nominee', field, value);
  const err = (key) => translateIssue(t, fieldErrors[key]);

  return (
    <section
      aria-labelledby="section-account-heading"
      className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
          <Briefcase className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id="section-account-heading" className="text-lg font-bold text-slate-900">
            {t('sections.accountNominee.title')}
          </h2>
          <p className="hc-muted mt-0.5 text-sm text-slate-600">
            {t('sections.accountNominee.subtitle')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormField
          id="account-accountType"
          label={t('sections.accountNominee.accountType')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={account.accountType}
              onChange={(e) => updateAcc('accountType', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="regular">{t('options.accountType.regular')}</option>
              <option value="bsbda">{t('options.accountType.bsbda')}</option>
              <option value="senior">{t('options.accountType.senior')}</option>
              <option value="youth">{t('options.accountType.youth')}</option>
            </select>
          )}
        </FormField>

        <FormField
          id="account-modeOfOperation"
          label={t('sections.accountNominee.modeOfOperation')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={account.modeOfOperation}
              onChange={(e) => updateAcc('modeOfOperation', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="self">{t('options.modeOfOperation.self')}</option>
              <option value="either">{t('options.modeOfOperation.either')}</option>
            </select>
          )}
        </FormField>

        <FormField
          id="account-preferredBranch"
          label={t('sections.accountNominee.preferredBranch')}
          error={err('account.preferredBranch')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="text"
              value={account.preferredBranch}
              onChange={(e) => updateAcc('preferredBranch', e.target.value)}
              placeholder={t('sections.accountNominee.preferredBranchPlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            />
          )}
        </FormField>

        <FormField
          id="account-occupation"
          label={t('sections.accountNominee.occupation')}
          error={err('account.occupation')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={account.occupation}
              onChange={(e) => updateAcc('occupation', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="">{t('options.select')}</option>
              <option value="salaried">{t('options.occupation.salaried')}</option>
              <option value="selfEmployed">{t('options.occupation.selfEmployed')}</option>
              <option value="student">{t('options.occupation.student')}</option>
              <option value="homemaker">{t('options.occupation.homemaker')}</option>
              <option value="retired">{t('options.occupation.retired')}</option>
              <option value="agriculture">{t('options.occupation.agriculture')}</option>
              <option value="other">{t('options.occupation.other')}</option>
            </select>
          )}
        </FormField>

        <FormField
          id="account-employerOrBusiness"
          label={t('sections.accountNominee.employerOrBusiness')}
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="text"
              value={account.employerOrBusiness}
              onChange={(e) => updateAcc('employerOrBusiness', e.target.value)}
              placeholder={t('sections.accountNominee.employerPlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            />
          )}
        </FormField>

        <FormField
          id="account-annualIncome"
          label={t('sections.accountNominee.annualIncome')}
          error={err('account.annualIncome')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={account.annualIncome}
              onChange={(e) => updateAcc('annualIncome', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="">{t('options.select')}</option>
              <option value="below250k">{t('options.income.below250k')}</option>
              <option value="250kTo500k">{t('options.income.250kTo500k')}</option>
              <option value="500kTo1m">{t('options.income.500kTo1m')}</option>
              <option value="1mTo25m">{t('options.income.1mTo25m')}</option>
              <option value="above25m">{t('options.income.above25m')}</option>
            </select>
          )}
        </FormField>

        <FormField
          id="account-sourceOfFunds"
          label={t('sections.accountNominee.sourceOfFunds')}
          error={err('account.sourceOfFunds')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <select
              id={id}
              value={account.sourceOfFunds}
              onChange={(e) => updateAcc('sourceOfFunds', e.target.value)}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError)}
            >
              <option value="">{t('options.select')}</option>
              <option value="salary">{t('options.sourceOfFunds.salary')}</option>
              <option value="business">{t('options.sourceOfFunds.business')}</option>
              <option value="savings">{t('options.sourceOfFunds.savings')}</option>
              <option value="family">{t('options.sourceOfFunds.family')}</option>
              <option value="pension">{t('options.sourceOfFunds.pension')}</option>
              <option value="other">{t('options.sourceOfFunds.other')}</option>
            </select>
          )}
        </FormField>

        {/* Banking Services Checkboxes */}
        <div className="flex flex-col justify-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={account.debitCard}
              onChange={(e) => updateAcc('debitCard', e.target.checked)}
              disabled={disabled}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
            />
            <span>{t('sections.accountNominee.debitCard')}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={account.netBanking}
              onChange={(e) => updateAcc('netBanking', e.target.checked)}
              disabled={disabled}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
            />
            <span>{t('sections.accountNominee.netBanking')}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={account.smsAlerts}
              onChange={(e) => updateAcc('smsAlerts', e.target.checked)}
              disabled={disabled}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
            />
            <span>{t('sections.accountNominee.smsAlerts')}</span>
          </label>
        </div>
      </div>

      {/* Nominee Details */}
      <div className="mt-7 border-t border-slate-100 pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-indigo-700" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900">
              {t('sections.accountNominee.nomineeSection')}
            </h3>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-indigo-800">
            <input
              type="checkbox"
              checked={nominee.enabled}
              onChange={(e) => updateNom('enabled', e.target.checked)}
              disabled={disabled}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
            />
            <span>{t('sections.accountNominee.addNominee')}</span>
          </label>
        </div>

        {nominee.enabled && (
          <div className="grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-2">
            <FormField
              id="nominee-name"
              label={t('sections.accountNominee.nomineeName')}
              error={err('nominee.name')}
              required
            >
              {({ id, describedBy, hasError }) => (
                <input
                  id={id}
                  type="text"
                  value={nominee.name}
                  onChange={(e) => updateNom('name', e.target.value)}
                  placeholder={t('sections.accountNominee.nomineeNamePlaceholder')}
                  aria-describedby={describedBy}
                  aria-invalid={hasError}
                  disabled={disabled}
                  className={getInputClassName(hasError)}
                />
              )}
            </FormField>

            <FormField
              id="nominee-relation"
              label={t('sections.accountNominee.nomineeRelation')}
              error={err('nominee.relation')}
              required
            >
              {({ id, describedBy, hasError }) => (
                <select
                  id={id}
                  value={nominee.relation}
                  onChange={(e) => updateNom('relation', e.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={hasError}
                  disabled={disabled}
                  className={getInputClassName(hasError)}
                >
                  <option value="">{t('options.select')}</option>
                  <option value="spouse">{t('options.relation.spouse')}</option>
                  <option value="parent">{t('options.relation.parent')}</option>
                  <option value="child">{t('options.relation.child')}</option>
                  <option value="sibling">{t('options.relation.sibling')}</option>
                  <option value="other">{t('options.relation.other')}</option>
                </select>
              )}
            </FormField>

            <FormField
              id="nominee-dob"
              label={t('sections.accountNominee.nomineeDob')}
              error={err('nominee.dob')}
              required
            >
              {({ id, describedBy, hasError }) => (
                <input
                  id={id}
                  type="date"
                  value={nominee.dob}
                  onChange={(e) => updateNom('dob', e.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={hasError}
                  disabled={disabled}
                  max={new Date().toISOString().split('T')[0]}
                  className={getInputClassName(hasError)}
                />
              )}
            </FormField>

            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-800">
                <input
                  type="checkbox"
                  checked={nominee.sameAddress}
                  onChange={(e) => updateNom('sameAddress', e.target.checked)}
                  disabled={disabled}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                />
                <span>{t('sections.accountNominee.nomineeSameAddress')}</span>
              </label>
            </div>

            {!nominee.sameAddress && (
              <FormField
                id="nominee-address"
                label={t('sections.accountNominee.nomineeAddress')}
                error={err('nominee.address')}
                className="md:col-span-2"
                required
              >
                {({ id, describedBy, hasError }) => (
                  <textarea
                    id={id}
                    rows={2}
                    value={nominee.address}
                    onChange={(e) => updateNom('address', e.target.value)}
                    placeholder={t('sections.accountNominee.nomineeAddressPlaceholder')}
                    aria-describedby={describedBy}
                    aria-invalid={hasError}
                    disabled={disabled}
                    className={getInputClassName(hasError)}
                  />
                )}
              </FormField>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
