import { useLang } from '../../i18n/LanguageContext'

/** Shared interface frame used by every platform preview. */
function Frame({ title, children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-card border border-line bg-ink-surface ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2e2e2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#2e2e2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#2e2e2e]" />
        <span className="ms-2 truncate font-body text-[0.6875rem] text-muted" dir="ltr">
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}

function Metric({ label, value, accent = false }) {
  return (
    <div className="rounded-[4px] border border-line bg-ink p-3">
      <p className="font-body text-[0.6875rem] text-muted">{label}</p>
      <p
        className={`mt-1 font-display text-[1.0625rem] font-semibold tabular-nums leading-none ${
          accent ? 'text-accent-soft' : 'text-paper'
        }`}
        dir="ltr"
      >
        {value}
      </p>
    </div>
  )
}

function Spark({ points = '0,54 24,44 48,48 72,32 96,36 120,22 144,26 168,12 192,16' }) {
  return (
    <svg viewBox="0 0 192 60" className="h-16 w-full" preserveAspectRatio="none" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke="#C32626"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function Row({ label, value, muted = false }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line/70 py-2 font-body text-[0.6875rem] last:border-0">
      <span className="text-mist">{label}</span>
      <span className={muted ? 'text-muted' : 'text-paper'} dir="ltr">
        {value}
      </span>
    </div>
  )
}

const screens = {
  atlas: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <Frame title="atlas / semantic layer" className="sm:col-span-3">
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-3 gap-2">
            <Metric label={loc({ en: 'Events', fa: 'رویداد' })} value="2.4M" />
            <Metric label={loc({ en: 'Metrics', fa: 'متریک' })} value="318" />
            <Metric label="P95" value="41ms" accent />
          </div>
          <div className="rounded-[4px] border border-line bg-ink p-3">
            <Spark />
          </div>
          <div>
            <Row label="revenue.net" value="1,284,900" />
            <Row label="orders.active" value="38,412" />
            <Row label="retention.d30" value="0.42" />
          </div>
        </div>
      </Frame>
      <div className="space-y-3 sm:col-span-2">
        <Frame title="lineage">
          <div className="space-y-2 p-4" dir="ltr">
            {['events.raw', 'orders.clean', 'revenue.daily', 'rev.net.v4'].map((label, index) => (
              <p
                key={label}
                className="flex items-center gap-2 font-body text-[0.6875rem]"
                style={{ paddingInlineStart: `${index * 8}px` }}
              >
                <span
                  className={`h-1 w-1 rounded-full ${index === 3 ? 'bg-accent-soft' : 'bg-[#3c3c3c]'}`}
                  aria-hidden="true"
                />
                <span className={index === 3 ? 'text-paper' : 'text-muted'}>{label}</span>
              </p>
            ))}
          </div>
        </Frame>
        <Frame title="query volume">
          <div className="p-4">
            <div className="flex h-14 items-end gap-1.5" aria-hidden="true">
              {[34, 56, 44, 70, 52, 82, 64, 92, 58, 76].map((height, index) => (
                <span
                  key={index}
                  className={index === 7 ? 'flex-1 rounded-[1px] bg-accent' : 'flex-1 rounded-[1px] bg-[#2b2b2b]'}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <p className="mt-2 font-body text-[0.6875rem] text-muted">/ 24h</p>
          </div>
        </Frame>
      </div>
    </div>
  ),

  ledger: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <Frame title="ledger / accounts" className="sm:col-span-3">
        <div className="p-4">
          <div className="flex items-end justify-between border-b border-line pb-3">
            <div>
              <p className="font-body text-[0.6875rem] text-muted">{loc({ en: 'Merchant balance', fa: 'مانده فروشنده' })}</p>
              <p className="mt-1 font-display text-[1.375rem] font-semibold tabular-nums text-paper" dir="ltr">
                $ 482,910.24
              </p>
            </div>
            <span className="rounded-[3px] border border-line px-2 py-0.5 font-body text-[0.6875rem] text-mist">
              {loc({ en: 'Live', fa: 'زنده' })}
            </span>
          </div>
          <div className="mt-1">
            <Row label="TX-8842 · authorisation" value="+ 240.00" />
            <Row label="TX-8841 · fee" value="− 7.20" />
            <Row label="TX-8839 · refund" value="− 1,180.00" muted />
            <Row label="TX-8836 · transfer" value="+ 12,400.00" />
          </div>
        </div>
      </Frame>
      <div className="space-y-3 sm:col-span-2">
        <Frame title="reconciliation">
          <div className="p-4">
            <p className="font-body text-[0.6875rem] text-muted">{loc({ en: 'Unmatched items', fa: 'اقلام تطبیق‌نشده' })}</p>
            <p className="mt-1 font-display text-[1.5rem] font-semibold tabular-nums text-paper" dir="ltr">
              07
            </p>
            <div className="mt-3 space-y-1.5">
              {['PSP-2041', 'PSP-2038', 'PSP-2031'].map((id) => (
                <div
                  key={id}
                  className="flex items-center justify-between rounded-[3px] border border-line px-2 py-1.5 font-body text-[0.6875rem]"
                  dir="ltr"
                >
                  <span className="text-mist">{id}</span>
                  <span className="text-muted">review</span>
                </div>
              ))}
            </div>
          </div>
        </Frame>
        <Frame title="currency mix">
          <div className="space-y-2.5 p-4">
            {[
              ['USD', 72],
              ['EUR', 48],
              ['AED', 26],
            ].map(([code, width], index) => (
              <div key={code}>
                <p className="font-body text-[0.6875rem] text-muted">{code}</p>
                <div className="mt-1 h-1.5 w-full rounded-full bg-[#1c1c1c]">
                  <div
                    className={`h-full rounded-full ${index === 0 ? 'bg-accent' : 'bg-[#454545]'}`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Frame>
      </div>
    </div>
  ),

  orbit: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <div className="space-y-3 sm:col-span-2">
        <Frame title="orbit / account">
          <div className="p-4">
            <div className="rounded-[4px] border border-line bg-ink p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-[0.75rem] font-bold tracking-[0.24em] text-paper" dir="ltr">
                  YASIN
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
              </div>
              <p className="mt-6 font-body text-[0.6875rem] text-muted">Smart account</p>
              <p className="mt-0.5 font-body text-[0.75rem] tabular-nums text-mist" dir="ltr">
                0x7a4c ···· 9f21
              </p>
            </div>
            <div className="mt-2">
              <Row label="gas sponsored" value="1,204 ops" />
              <Row label="recovery" value="2 guardians" />
            </div>
          </div>
        </Frame>
      </div>

      <Frame title="indexed activity" className="sm:col-span-3">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <p className="font-body text-[0.6875rem] text-muted">
              {loc({ en: 'Chain activity', fa: 'فعالیت زنجیره' })}
            </p>
            <span className="font-body text-[0.6875rem] text-muted" dir="ltr">
              block 21,884,102
            </span>
          </div>
          <div className="mt-1">
            {[
              ['0x91f2…c04a', 'mint', 'ok'],
              ['0x3ab8…77de', 'transfer', 'ok'],
              ['0x0c77…1ea9', 'swap', 'pending'],
              ['0x54d1…88b3', 'session key', 'ok'],
            ].map(([hash, kind, status]) => (
              <div
                key={hash}
                className="flex items-center justify-between gap-3 border-b border-line/70 py-2 font-body text-[0.6875rem] last:border-0"
                dir="ltr"
              >
                <span className="text-mist">{hash}</span>
                <span className="text-muted">{kind}</span>
                <span className={status === 'pending' ? 'text-accent-soft' : 'text-muted'}>
                  {status === 'pending' ? loc({ en: 'pending', fa: 'در انتظار' }) : loc({ en: 'confirmed', fa: 'تأیید' })}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-[4px] border border-line bg-ink p-2">
            <Spark points="0,48 24,40 48,44 72,28 96,34 120,18 144,24 168,12 192,8" />
          </div>
        </div>
      </Frame>
    </div>
  ),

  signal: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <Frame title="signal / fleet" className="sm:col-span-3">
        <div className="p-4">
          <div className="grid grid-cols-3 gap-2">
            <Metric label={loc({ en: 'Online', fa: 'آنلاین' })} value="1,842" />
            <Metric label={loc({ en: 'Updates', fa: 'به‌روزرسانی' })} value="3" accent />
            <Metric label={loc({ en: 'Alerts', fa: 'هشدار' })} value="0" />
          </div>
          <div className="mt-1" dir="ltr">
            <Row label="LENS-0421 · 2.4.1" value="online" />
            <Row label="LENS-0422 · 2.4.1" value="online" />
            <Row label="LENS-0423 · 2.3.9" value="offline" muted />
            <Row label="LENS-0424 · 2.4.1" value="updating" />
          </div>
        </div>
      </Frame>

      <div className="space-y-3 sm:col-span-2">
        <Frame title="rollout / 2.4.1">
          <div className="p-4">
            <div className="flex justify-between font-body text-[0.6875rem] text-muted">
              <span>{loc({ en: 'Canary cohort', fa: 'گروه آزمایشی' })}</span>
              <span className="tabular-nums text-paper" dir="ltr">
                84%
              </span>
            </div>
            <div className="mt-2 h-1 w-full rounded-full bg-[#1e1e1e]">
              <div className="h-full w-[84%] rounded-full bg-accent" />
            </div>
            <div className="mt-3 space-y-1.5" dir="ltr">
              {['cohort_a', 'cohort_b', 'cohort_c'].map((cohort, index) => (
                <p key={cohort} className="flex justify-between font-body text-[0.6875rem]">
                  <span className="text-muted">{cohort}</span>
                  <span className={index < 2 ? 'text-paper' : 'text-muted'}>
                    {index < 2 ? 'complete' : 'queued'}
                  </span>
                </p>
              ))}
            </div>
          </div>
        </Frame>
        <Frame title="telemetry / 7d">
          <div className="p-4">
            <div className="flex h-12 items-end gap-1.5" aria-hidden="true">
              {[42, 58, 48, 72, 64, 84, 76, 92, 70, 88].map((height, index) => (
                <span
                  key={index}
                  className={index === 7 ? 'flex-1 rounded-[1px] bg-accent' : 'flex-1 rounded-[1px] bg-[#2a2a2a]'}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        </Frame>
      </div>
    </div>
  ),
}

export default function PlatformScreens({ platform }) {
  const { loc } = useLang()
  const render = screens[platform.slug]
  if (!render) return null

  return (
    <div>
      {render({ loc })}
      <p className="mt-3 font-body text-[0.75rem] text-muted">
        {loc({ en: 'Interface mockup — demonstration data', fa: 'نمای رابط — داده نمایشی' })}
      </p>
    </div>
  )
}
