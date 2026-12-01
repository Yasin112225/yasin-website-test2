import { useState } from 'react'
import { AlertCircle, ArrowRight, Check, Loader2 } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { contactApi, USE_MOCK } from '../../services/api'
import { cn } from '../../lib/utils'

const inquiryKeys = ['project', 'partnership', 'platform', 'press', 'other']

function Field({ id, label, error, optionalLabel, children, className }) {
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={id} className="field-label flex items-baseline justify-between gap-2">
        <span>{label}</span>
        {optionalLabel ? <span className="text-[0.6875rem] text-muted">{optionalLabel}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 font-body text-[0.75rem] text-accent-soft">
          <AlertCircle size={11} /> {error}
        </p>
      ) : null}
    </div>
  )
}

export default function ContactForm({ defaultInquiry = 'project', compact = false }) {
  const { t, lang } = useLang()
  const [values, setValues] = useState({
    name: '',
    email: '',
    company: '',
    inquiry: defaultInquiry,
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (values.name.trim().length < 2) next.name = t('form.requiredField')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = t('form.emailInvalid')
    if (values.message.trim().length < 10) next.message = t('form.requiredField')
    return next
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setStatus('loading')
    setServerError('')
    try {
      await contactApi.submit({ ...values, locale: lang })
      setStatus('success')
    } catch {
      setStatus('error')
      setServerError(t('state.error'))
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-card border border-line bg-ink-raised p-7 sm:p-9" role="status" aria-live="polite">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper">
          <Check size={18} strokeWidth={1.7} />
        </span>
        <h3 className="mt-5 font-display text-[1.25rem] font-semibold text-paper">{t('form.successTitle')}</h3>
        <p className="mt-2 max-w-md font-body text-[0.9375rem] leading-relaxed text-mist">{t('form.successText')}</p>
        {USE_MOCK ? (
          <p className="mt-5 border-s-2 border-line ps-4 font-body text-[0.75rem] leading-relaxed text-muted">
            {t('form.prototypeNote')}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            setValues({ name: '', email: '', company: '', inquiry: defaultInquiry, message: '' })
          }}
          className="link-arrow mt-8 text-paper"
        >
          {t('form.sendAnother')}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="name" label={t('form.name')} error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="field"
          />
        </Field>

        <Field id="email" label={t('form.email')} error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="field text-start"
          />
        </Field>

        <Field id="company" label={t('form.company')} optionalLabel={t('form.optional')}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={update('company')}
            className="field"
          />
        </Field>

        <Field id="inquiry" label={t('label.inquiryType')}>
          <select id="inquiry" name="inquiry" value={values.inquiry} onChange={update('inquiry')} className="field bg-ink">
            {inquiryKeys.map((key) => (
              <option key={key} value={key} className="bg-ink text-paper">
                {t(`form.inquiry.${key}`)}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label={t('form.message')} error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={compact ? 4 : 6}
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="field resize-none"
        />
      </Field>

      {serverError ? (
        <p className="border-s-2 border-accent-soft ps-4 font-body text-[0.875rem] text-accent-soft">{serverError}</p>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <button type="submit" disabled={status === 'loading'} className="btn btn-primary group disabled:opacity-70">
          <span>{status === 'loading' ? t('action.sending') : t('action.submit')}</span>
          {status === 'loading' ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <span className="inline-flex rtl:-scale-x-100" aria-hidden="true">
              <ArrowRight size={15} strokeWidth={1.7} />
            </span>
          )}
        </button>
        <p className="max-w-xs font-body text-[0.75rem] leading-relaxed text-muted">{t('form.prototypeNote')}</p>
      </div>
    </form>
  )
}
