import { useTranslation } from 'react-i18next';
import { MapPin, CreditCard } from 'lucide-react';
import FormField from './FormField';
import { getInputClassName } from '../utils/inputStyles';
import { INDIAN_STATES } from '../constants/formOptions';
import {
  formatAadhaarInput,
  translateIssue,
} from '../services/validationService';

export default function IdentityAddressSection({
  identity,
  address,
  onChange,
  fieldErrors,
  disabled = false,
}) {
  const { t } = useTranslation();

  const updateId = (field, value) => onChange('identity', field, value);
  const updateAddr = (field, value) => onChange('address', field, value);
  const err = (key) => translateIssue(t, fieldErrors[key]);

  const showExpiry =
    identity.secondaryIdType === 'passport' ||
    identity.secondaryIdType === 'drivingLicence';

  return (
    <section
      aria-labelledby="section-identity-heading"
      className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
          <CreditCard className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id="section-identity-heading" className="text-lg font-bold text-slate-900">
            {t('sections.identityAddress.title')}
          </h2>
          <p className="hc-muted mt-0.5 text-sm text-slate-600">
            {t('sections.identityAddress.subtitle')}
          </p>
        </div>
      </div>

      {/* PAN & Aadhaar inputs */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormField
          id="identity-panNumber"
          label={t('sections.identityAddress.panNumber')}
          hint={t('sections.identityAddress.panHint')}
          error={err('identity.panNumber')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="text"
              maxLength={10}
              value={identity.panNumber}
              onChange={(e) =>
                updateId('panNumber', e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))
              }
              placeholder={t('sections.identityAddress.panPlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError, 'font-mono uppercase tracking-wider')}
            />
          )}
        </FormField>

        <FormField
          id="identity-aadhaarNumber"
          label={t('sections.identityAddress.aadhaarNumber')}
          hint={t('sections.identityAddress.aadhaarHint')}
          error={err('identity.aadhaarNumber')}
          required
        >
          {({ id, describedBy, hasError }) => (
            <input
              id={id}
              type="text"
              inputMode="numeric"
              maxLength={14}
              value={identity.aadhaarNumber}
              onChange={(e) =>
                updateId('aadhaarNumber', formatAadhaarInput(e.target.value))
              }
              placeholder={t('sections.identityAddress.aadhaarPlaceholder')}
              aria-describedby={describedBy}
              aria-invalid={hasError}
              disabled={disabled}
              className={getInputClassName(hasError, 'font-mono tracking-wider')}
            />
          )}
        </FormField>
      </div>

      {/* Optional Supporting ID */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <h3 className="mb-3 text-sm font-bold text-slate-800">
          {t('sections.identityAddress.secondaryIdTitle')}
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField
            id="identity-secondaryIdType"
            label={t('sections.identityAddress.secondaryIdType')}
          >
            {({ id, describedBy, hasError }) => (
              <select
                id={id}
                value={identity.secondaryIdType}
                onChange={(e) => updateId('secondaryIdType', e.target.value)}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                className={getInputClassName(hasError)}
              >
                <option value="none">{t('options.secondaryIdType.none')}</option>
                <option value="passport">{t('options.secondaryIdType.passport')}</option>
                <option value="drivingLicence">
                  {t('options.secondaryIdType.drivingLicence')}
                </option>
                <option value="voterId">{t('options.secondaryIdType.voterId')}</option>
                <option value="utilityBill">{t('options.secondaryIdType.utilityBill')}</option>
              </select>
            )}
          </FormField>

          {identity.secondaryIdType !== 'none' && (
            <FormField
              id="identity-secondaryIdNumber"
              label={t('sections.identityAddress.secondaryIdNumber')}
            >
              {({ id, describedBy, hasError }) => (
                <input
                  id={id}
                  type="text"
                  value={identity.secondaryIdNumber}
                  onChange={(e) => updateId('secondaryIdNumber', e.target.value)}
                  placeholder={t('sections.identityAddress.secondaryIdNumberPlaceholder')}
                  aria-describedby={describedBy}
                  aria-invalid={hasError}
                  disabled={disabled}
                  className={getInputClassName(hasError)}
                />
              )}
            </FormField>
          )}

          {showExpiry && (
            <FormField
              id="identity-secondaryIdExpiry"
              label={t('sections.identityAddress.secondaryIdExpiry')}
              hint={t('sections.identityAddress.secondaryIdExpiryHint')}
              error={err('identity.secondaryIdExpiry')}
            >
              {({ id, describedBy, hasError }) => (
                <input
                  id={id}
                  type="date"
                  value={identity.secondaryIdExpiry}
                  onChange={(e) => updateId('secondaryIdExpiry', e.target.value)}
                  aria-describedby={describedBy}
                  aria-invalid={hasError}
                  disabled={disabled}
                  className={getInputClassName(hasError)}
                />
              )}
            </FormField>
          )}
        </div>
      </div>

      {/* Current Residential Address */}
      <div className="mt-7 border-t border-slate-100 pt-6">
        <div className="mb-4 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-indigo-700" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900">
            {t('sections.identityAddress.currentAddressTitle')}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormField
            id="address-line1"
            label={t('sections.identityAddress.addressLine1')}
            error={err('address.line1')}
            required
          >
            {({ id, describedBy, hasError }) => (
              <input
                id={id}
                type="text"
                value={address.line1}
                onChange={(e) => updateAddr('line1', e.target.value)}
                placeholder={t('sections.identityAddress.addressLine1Placeholder')}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                autoComplete="address-line1"
                className={getInputClassName(hasError)}
              />
            )}
          </FormField>

          <FormField
            id="address-line2"
            label={t('sections.identityAddress.addressLine2')}
          >
            {({ id, describedBy, hasError }) => (
              <input
                id={id}
                type="text"
                value={address.line2}
                onChange={(e) => updateAddr('line2', e.target.value)}
                placeholder={t('sections.identityAddress.addressLine2Placeholder')}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                autoComplete="address-line2"
                className={getInputClassName(hasError)}
              />
            )}
          </FormField>

          <FormField
            id="address-city"
            label={t('sections.identityAddress.city')}
            error={err('address.city')}
            required
          >
            {({ id, describedBy, hasError }) => (
              <input
                id={id}
                type="text"
                value={address.city}
                onChange={(e) => updateAddr('city', e.target.value)}
                placeholder={t('sections.identityAddress.cityPlaceholder')}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                autoComplete="address-level2"
                className={getInputClassName(hasError)}
              />
            )}
          </FormField>

          <FormField
            id="address-district"
            label={t('sections.identityAddress.district')}
            error={err('address.district')}
            required
          >
            {({ id, describedBy, hasError }) => (
              <input
                id={id}
                type="text"
                value={address.district}
                onChange={(e) => updateAddr('district', e.target.value)}
                placeholder={t('sections.identityAddress.districtPlaceholder')}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                className={getInputClassName(hasError)}
              />
            )}
          </FormField>

          <FormField
            id="address-state"
            label={t('sections.identityAddress.state')}
            error={err('address.state')}
            required
          >
            {({ id, describedBy, hasError }) => (
              <select
                id={id}
                value={address.state}
                onChange={(e) => updateAddr('state', e.target.value)}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                autoComplete="address-level1"
                className={getInputClassName(hasError)}
              >
                <option value="">{t('options.select')}</option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <FormField
            id="address-pinCode"
            label={t('sections.identityAddress.pinCode')}
            error={err('address.pinCode')}
            required
          >
            {({ id, describedBy, hasError }) => (
              <input
                id={id}
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={address.pinCode}
                onChange={(e) =>
                  updateAddr('pinCode', e.target.value.replace(/\D/g, '').slice(0, 6))
                }
                placeholder={t('sections.identityAddress.pinCodePlaceholder')}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                autoComplete="postal-code"
                className={getInputClassName(hasError, 'font-mono tracking-wider')}
              />
            )}
          </FormField>

          <FormField
            id="address-residenceType"
            label={t('sections.identityAddress.residenceType')}
          >
            {({ id, describedBy, hasError }) => (
              <select
                id={id}
                value={address.residenceType}
                onChange={(e) => updateAddr('residenceType', e.target.value)}
                aria-describedby={describedBy}
                aria-invalid={hasError}
                disabled={disabled}
                className={getInputClassName(hasError)}
              >
                <option value="owned">{t('options.residenceType.owned')}</option>
                <option value="rented">{t('options.residenceType.rented')}</option>
                <option value="company">{t('options.residenceType.company')}</option>
                <option value="hostel">{t('options.residenceType.hostel')}</option>
              </select>
            )}
          </FormField>
        </div>

        {/* Same as current checkbox */}
        <div className="mt-5">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={address.sameAsCurrent}
              onChange={(e) => updateAddr('sameAsCurrent', e.target.checked)}
              disabled={disabled}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
            />
            <span>{t('sections.identityAddress.sameAsCurrent')}</span>
          </label>
        </div>

        {/* Permanent address block when unchecked */}
        {!address.sameAsCurrent && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="mb-4 text-sm font-bold text-slate-900">
              {t('sections.identityAddress.permanentAddressTitle')}
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                id="address-permanentLine1"
                label={t('sections.identityAddress.addressLine1')}
                error={err('address.permanentLine1')}
                required
              >
                {({ id, describedBy, hasError }) => (
                  <input
                    id={id}
                    type="text"
                    value={address.permanentLine1}
                    onChange={(e) => updateAddr('permanentLine1', e.target.value)}
                    placeholder={t('sections.identityAddress.addressLine1Placeholder')}
                    aria-describedby={describedBy}
                    aria-invalid={hasError}
                    disabled={disabled}
                    className={getInputClassName(hasError)}
                  />
                )}
              </FormField>

              <FormField
                id="address-permanentLine2"
                label={t('sections.identityAddress.addressLine2')}
              >
                {({ id, describedBy, hasError }) => (
                  <input
                    id={id}
                    type="text"
                    value={address.permanentLine2}
                    onChange={(e) => updateAddr('permanentLine2', e.target.value)}
                    placeholder={t('sections.identityAddress.addressLine2Placeholder')}
                    aria-describedby={describedBy}
                    aria-invalid={hasError}
                    disabled={disabled}
                    className={getInputClassName(hasError)}
                  />
                )}
              </FormField>

              <FormField
                id="address-permanentCity"
                label={t('sections.identityAddress.city')}
                error={err('address.permanentCity')}
                required
              >
                {({ id, describedBy, hasError }) => (
                  <input
                    id={id}
                    type="text"
                    value={address.permanentCity}
                    onChange={(e) => updateAddr('permanentCity', e.target.value)}
                    placeholder={t('sections.identityAddress.cityPlaceholder')}
                    aria-describedby={describedBy}
                    aria-invalid={hasError}
                    disabled={disabled}
                    className={getInputClassName(hasError)}
                  />
                )}
              </FormField>

              <FormField
                id="address-permanentDistrict"
                label={t('sections.identityAddress.district')}
              >
                {({ id, describedBy, hasError }) => (
                  <input
                    id={id}
                    type="text"
                    value={address.permanentDistrict}
                    onChange={(e) => updateAddr('permanentDistrict', e.target.value)}
                    placeholder={t('sections.identityAddress.districtPlaceholder')}
                    aria-describedby={describedBy}
                    aria-invalid={hasError}
                    disabled={disabled}
                    className={getInputClassName(hasError)}
                  />
                )}
              </FormField>

              <FormField
                id="address-permanentState"
                label={t('sections.identityAddress.state')}
                error={err('address.permanentState')}
                required
              >
                {({ id, describedBy, hasError }) => (
                  <select
                    id={id}
                    value={address.permanentState}
                    onChange={(e) => updateAddr('permanentState', e.target.value)}
                    aria-describedby={describedBy}
                    aria-invalid={hasError}
                    disabled={disabled}
                    className={getInputClassName(hasError)}
                  >
                    <option value="">{t('options.select')}</option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                )}
              </FormField>

              <FormField
                id="address-permanentPinCode"
                label={t('sections.identityAddress.pinCode')}
                error={err('address.permanentPinCode')}
                required
              >
                {({ id, describedBy, hasError }) => (
                  <input
                    id={id}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={address.permanentPinCode}
                    onChange={(e) =>
                      updateAddr(
                        'permanentPinCode',
                        e.target.value.replace(/\D/g, '').slice(0, 6)
                      )
                    }
                    placeholder={t('sections.identityAddress.pinCodePlaceholder')}
                    aria-describedby={describedBy}
                    aria-invalid={hasError}
                    disabled={disabled}
                    className={getInputClassName(hasError, 'font-mono tracking-wider')}
                  />
                )}
              </FormField>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
