import * as React from 'react'
import styles from './styles.css'
import { en, zh } from './i18n.js'

const { useCallback, useContext, useEffect, useId, useMemo, useState } = React

const NS = 'dshUsageMonitor'
const PANEL_ID = 'dsh-usage-monitor'
const API_BASE = '/dsh-usage-monitor/api'
const PAGE_SIZE = 25
const RANGES = ['24h', '7d', '30d', 'all']
const RANGE_KEYS = { '24h': 'range24h', '7d': 'range7d', '30d': 'range30d', all: 'rangeAll' }
const SORTS = ['time', 'tokens', 'tps', 'ttft', 'latency']
const SORT_KEYS = { time: 'sortTime', tokens: 'sortTokens', tps: 'sortTps', ttft: 'sortTtft', latency: 'sortLatency' }
const UNIT_KEYS = { hour: 'unitHour', day: 'unitDay', week: 'unitWeek', month: 'unitMonth' }
const TOKEN_ITEMS = [
  { key: 'cacheRead', label: 'tokenCacheRead', className: 'du-swatch--cacheRead' },
  { key: 'input', label: 'tokenInput', className: 'du-swatch--input' },
  { key: 'output', label: 'tokenOutput', className: 'du-swatch--output' },
  { key: 'cacheWrite', label: 'tokenCacheWrite', className: 'du-swatch--cacheWrite' },
]

const I18nContext = React.createContext(null)
function useT() {
  return useContext(I18nContext) || (key => key)
}

function Icon({ name, size = 18, strokeWidth = 1.8, className }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    className,
  }
  switch (name) {
    case 'tokens':
      return <svg {...common}><ellipse cx="12" cy="5.5" rx="6.5" ry="2.8"/><path d="M5.5 5.5v5c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-5"/><path d="M5.5 10.5v5c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-5"/><path d="M5.5 15.5v2.7c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-2.7"/></svg>
    case 'speed':
      return <svg {...common}><path d="M13 2.5 4.8 13.6h6.4L10 21.5l8.6-11.7h-6.4L13 2.5z"/></svg>
    case 'clock':
      return <svg {...common}><circle cx="12" cy="12" r="8.5"/><path d="M12 7.2v5.2l3.4 2"/><path d="M9 2.8h6"/></svg>
    case 'cache':
      return <svg {...common}><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="3.1"/><path d="M12 3.8v2.6M12 17.6v2.6M3.8 12h2.6M17.6 12h2.6"/></svg>
    case 'refresh':
      return <svg {...common}><path d="M20 11a8 8 0 0 0-14.6-3.5L4 9.3"/><path d="M4 4.5v4.8h4.8"/><path d="M4 13a8 8 0 0 0 14.6 3.5L20 14.7"/><path d="M20 19.5v-4.8h-4.8"/></svg>
    case 'chart':
      return <svg {...common}><path d="M4 19.5h16"/><path d="M5.5 16.5v-4M10 16.5V9M14.5 16.5V5.5M19 16.5V8"/></svg>
    case 'chat':
      return <svg {...common}><path d="M5.2 4.5h13.6a1.7 1.7 0 0 1 1.7 1.7v8.2a1.7 1.7 0 0 1-1.7 1.7H10l-4.5 3.2v-3.2H5.2a1.7 1.7 0 0 1-1.7-1.7V6.2a1.7 1.7 0 0 1 1.7-1.7z"/><path d="M7.5 8.5h9M7.5 12h5.5"/></svg>
    case 'list':
      return <svg {...common}><path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h11"/><circle cx="4.5" cy="6.5" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="17.5" r="1" fill="currentColor" stroke="none"/></svg>
    case 'search':
      return <svg {...common}><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.2 4.2"/></svg>
    case 'info':
      return <svg {...common}><circle cx="12" cy="12" r="8.5"/><path d="M12 10.5v5"/><circle cx="12" cy="7.6" r=".9" fill="currentColor" stroke="none"/></svg>
    case 'alert':
      return <svg {...common}><path d="M12 3.8 21 19.5H3L12 3.8z"/><path d="M12 9v4.5"/><circle cx="12" cy="16.4" r=".9" fill="currentColor" stroke="none"/></svg>
    case 'chevron':
      return <svg {...common}><path d="m6.5 9.5 5.5 5.5 5.5-5.5"/></svg>
    case 'arrow':
      return <svg {...common}><path d="M4.5 12h14.5M13 6l6 6-6 6"/></svg>
    case 'folder':
      return <svg {...common}><path d="M3.5 7.2a1.8 1.8 0 0 1 1.8-1.8h4l2 2h7.4a1.8 1.8 0 0 1 1.8 1.8v7.6a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8V7.2z"/></svg>
    case 'close':
      return <svg {...common}><path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/></svg>
    default:
      return null
  }
}

function PanelIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
      <path d="M4.5 19.5v-4.2M9.8 19.5V10M15.1 19.5V6.2M20.4 19.5V3.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M4.2 11.2c3-.2 4.8-1.6 6.3-3.5 1.4-1.8 3.2-3 5.2-3.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".55"/>
      <circle cx="16.7" cy="4.3" r="1.1" fill="currentColor"/>
    </svg>
  )
}

function localeTag(lang) {
  return lang === 'zh' ? 'zh-CN' : 'en-US'
}

function trimZeros(value) {
  return value.replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1')
}

function formatInteger(value, lang) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return '—'
  return new Intl.NumberFormat(localeTag(lang), { maximumFractionDigits: 0 }).format(Math.round(Number(value)))
}

function formatCompact(value, lang) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return '—'
  const number = Number(value)
  if (number === 0) return '0'
  const sign = number < 0 ? '-' : ''
  const abs = Math.abs(number)
  if (lang === 'zh') {
    if (abs >= 1e8) return sign + trimZeros((abs / 1e8).toFixed(abs >= 1e10 ? 1 : 2)) + '亿'
    if (abs >= 1e7) return sign + formatInteger(Math.round(abs / 1e4), lang) + '万'
    if (abs >= 1e4) return sign + trimZeros((abs / 1e4).toFixed(abs >= 1e6 ? 1 : 2)) + '万'
    return sign + formatInteger(abs, lang)
  }
  if (abs >= 1e9) return sign + trimZeros((abs / 1e9).toFixed(2)) + 'B'
  if (abs >= 1e6) return sign + trimZeros((abs / 1e6).toFixed(1)) + 'M'
  if (abs >= 1e3) return sign + trimZeros((abs / 1e3).toFixed(abs >= 1e5 ? 0 : 1)) + 'K'
  return sign + formatInteger(abs, lang)
}

function formatPct(ratio, digits = 1) {
  if (ratio === null || ratio === undefined || !Number.isFinite(Number(ratio))) return '—'
  return `${(Number(ratio) * 100).toFixed(digits)}%`
}

function formatMs(ms) {
  if (ms === null || ms === undefined || !Number.isFinite(Number(ms))) return '—'
  const value = Math.max(0, Number(ms))
  if (value < 1000) return `${Math.round(value)} ms`
  if (value < 10000) return `${(value / 1000).toFixed(2)} s`
  return `${(value / 1000).toFixed(1)} s`
}

function formatTpsNumber(tps, lang) {
  if (tps === null || tps === undefined || !Number.isFinite(Number(tps))) return '—'
  const value = Number(tps)
  if (value >= 100) return formatInteger(value, lang)
  if (value >= 10) return value.toFixed(1)
  return value.toFixed(2)
}

function shortId(id) {
  return String(id || '').replace(/^session-/, '').slice(0, 8)
}

function truncate(text, max = 44) {
  const value = String(text ?? '')
  return value.length > max ? `${value.slice(0, max - 1)}…` : value
}

function formatClock(timestamp, lang) {
  const date = new Date(timestamp)
  if (!Number.isFinite(date.getTime())) return '—'
  return new Intl.DateTimeFormat(localeTag(lang), { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date)
}

function formatListingTime(timestamp, lang) {
  if (!timestamp) return '—'
  const date = new Date(timestamp)
  if (!Number.isFinite(date.getTime())) return '—'
  const sameYear = date.getFullYear() === new Date().getFullYear()
  return new Intl.DateTimeFormat(localeTag(lang), {
    ...(sameYear ? {} : { year: 'numeric' }),
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(date)
}

function formatCallTime(timestamp, lang) {
  const date = new Date(timestamp)
  if (!Number.isFinite(date.getTime())) return { date: '—', time: '—' }
  const sameYear = date.getFullYear() === new Date().getFullYear()
  return {
    date: new Intl.DateTimeFormat(localeTag(lang), { ...(sameYear ? {} : { year: 'numeric' }), month: 'short', day: 'numeric' }).format(date),
    time: new Intl.DateTimeFormat(localeTag(lang), { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date),
  }
}

function formatBucketLabel(timestamp, unit, lang) {
  const date = new Date(timestamp)
  if (unit === 'hour') {
    return new Intl.DateTimeFormat(localeTag(lang), { hour: '2-digit', minute: '2-digit', hour12: false }).format(date)
  }
  if (unit === 'month') {
    return new Intl.DateTimeFormat(localeTag(lang), { year: 'numeric', month: 'short' }).format(date)
  }
  return new Intl.DateTimeFormat(localeTag(lang), { month: 'numeric', day: 'numeric' }).format(date)
}

function formatBucketLong(timestamp, unit, lang) {
  const date = new Date(timestamp)
  if (unit === 'hour') {
    return new Intl.DateTimeFormat(localeTag(lang), { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(date)
  }
  if (unit === 'month') return new Intl.DateTimeFormat(localeTag(lang), { year: 'numeric', month: 'long' }).format(date)
  return new Intl.DateTimeFormat(localeTag(lang), { month: 'short', day: 'numeric' }).format(date)
}

function niceMax(value) {
  if (!(value > 0)) return 1
  const power = 10 ** Math.floor(Math.log10(value))
  const fraction = value / power
  const steps = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
  return (steps.find(step => fraction <= step + 1e-9) || 10) * power
}

function pixelSize(value) {
  const rounded = Math.round(value * 10) / 10
  return Math.max(0, rounded)
}

function contextLevel(ratio) {
  if (ratio === null || ratio === undefined) return 'normal'
  if (ratio >= 0.85) return 'high'
  if (ratio >= 0.7) return 'warn'
  return 'normal'
}

function contextFillClass(level) {
  return level === 'high' ? 'du-context-fill--high' : level === 'warn' ? 'du-context-fill--warn' : undefined
}

function originKey(origin) {
  if (origin === 'subagent') return 'originSubagent'
  if (origin === 'side') return 'originSide'
  if (origin === 'rewind') return 'originRewind'
  return null
}

function errorText(error) {
  if (!error) return ''
  return error.message || String(error)
}

function makeOpenError(message, code) {
  const error = new Error(message)
  error.code = code
  return error
}

/** Resolve a session into the sidebar catalog before navigating to it. */
async function openSessionFromCatalog(ctx, id) {
  if (!ctx.sessions || !ctx.uiWorkspace) throw makeOpenError('Session navigation is unavailable', 'failed')
  let snapshot = ctx.sessions.list?.getSnapshot?.()
  if (!snapshot || snapshot.phase !== 'ready' || !snapshot.byId?.[id]) {
    await ctx.sessions.refresh()
    snapshot = ctx.sessions.list?.getSnapshot?.()
  }
  if (!snapshot || snapshot.phase !== 'ready') throw makeOpenError('Session catalog is not ready', 'pending')
  if (!snapshot.byId?.[id]) throw makeOpenError('Session is not listed', 'not-listed')
  ctx.uiWorkspace.openSession(id)
}

function useSnapshot() {
  const [nonce, setNonce] = useState(0)
  const [state, setState] = useState({ data: null, error: null, loading: true, refreshing: false })

  useEffect(() => {
    let active = true
    let timer = null
    let controller = null
    let delayMs = 15000

    const arm = (delay = delayMs) => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (document.hidden) {
          arm(Math.max(delay, 30000))
          return
        }
        void run()
      }, delay)
    }

    async function run() {
      if (!active) return
      if (controller) controller.abort()
      const own = new AbortController()
      controller = own
      setState(previous => ({
        ...previous,
        loading: previous.data === null,
        refreshing: previous.data !== null,
        error: null,
      }))
      try {
        const response = await fetch(`${API_BASE}/snapshot`, {
          signal: own.signal,
          cache: 'no-store',
          credentials: 'same-origin',
          headers: { Accept: 'application/json' },
        })
        if (!response.ok) {
          let detail = ''
          try {
            const body = await response.json()
            detail = typeof body?.error === 'string' ? body.error : body?.error?.message || ''
          } catch {}
          throw new Error(detail || `HTTP ${response.status}`)
        }
        const data = await response.json()
        if (!active || own.signal.aborted) return
        const seconds = Math.max(5, Math.min(300, Math.round(Number(data.refreshSeconds) || 15)))
        delayMs = seconds * 1000
        setState({ data, error: null, loading: false, refreshing: false })
      } catch (error) {
        if (!active || error?.name === 'AbortError') return
        setState(previous => ({
          ...previous,
          loading: false,
          refreshing: false,
          error: { message: errorText(error) },
        }))
      } finally {
        if (active && controller === own) arm()
      }
    }

    const onVisibility = () => {
      if (!document.hidden) {
        clearTimeout(timer)
        void run()
      }
    }

    void run()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      active = false
      clearTimeout(timer)
      if (controller) controller.abort()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [nonce])

  const refresh = useCallback(() => setNonce(n => n + 1), [])
  return { ...state, refresh }
}

function useCalls(queryKey, queryString, generatedAt) {
  const [retryNonce, setRetryNonce] = useState(0)
  const [state, setState] = useState({ key: null, items: null, total: 0, offset: 0, limit: PAGE_SIZE, loading: true, error: null })

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    setState(previous => previous.key === queryKey
      ? { ...previous, loading: true, error: null }
      : { key: queryKey, items: null, total: 0, offset: 0, limit: PAGE_SIZE, loading: true, error: null })
    ;(async () => {
      try {
        const response = await fetch(`${API_BASE}/calls?${queryString}`, {
          signal: controller.signal,
          cache: 'no-store',
          credentials: 'same-origin',
          headers: { Accept: 'application/json' },
        })
        if (!response.ok) {
          let detail = ''
          try {
            const body = await response.json()
            detail = typeof body?.error === 'string' ? body.error : body?.error?.message || ''
          } catch {}
          throw new Error(detail || `HTTP ${response.status}`)
        }
        const data = await response.json()
        if (!active) return
        setState({
          key: queryKey,
          items: data.items,
          total: data.total,
          offset: data.offset,
          limit: data.limit,
          loading: false,
          error: null,
        })
      } catch (error) {
        if (!active || error?.name === 'AbortError') return
        setState(previous => ({ ...previous, key: queryKey, loading: false, error: errorText(error) }))
      }
    })()
    return () => {
      active = false
      controller.abort()
    }
  }, [queryKey, queryString, generatedAt, retryNonce])

  const retry = useCallback(() => setRetryNonce(value => value + 1), [])
  return { ...state, retry }
}

function DeltaBadge({ delta, goodWhen, suffix = '%', digits = 1 }) {
  const t = useT()
  if (delta === null || delta === undefined || !Number.isFinite(delta)) return null
  const rounded = Math.abs(delta) < 0.05 ? 0 : delta
  let tone = 'neutral'
  if (Math.abs(rounded) >= 0.05 && goodWhen) {
    const favorable = goodWhen === 'up' ? rounded > 0 : rounded < 0
    tone = favorable ? 'good' : 'bad'
  }
  const sign = rounded > 0 ? '+' : rounded < 0 ? '−' : ''
  const text = `${sign}${Math.abs(rounded).toFixed(digits)}${suffix}`
  return (
    <span className="du-delta" data-tone={tone} title={t('deltaVs')}>
      <span aria-hidden="true">{rounded > 0 ? '▲' : rounded < 0 ? '▼' : '•'}</span>
      <span>{text}</span>
      <span className="du-delta-label">{t('deltaVs')}</span>
    </span>
  )
}

function EmptyState({ title, hint, icon = 'chart', action }) {
  return (
    <div className="du-empty" role="status">
      <span className="du-empty-icon"><Icon name={icon} size={21}/></span>
      <h2>{title}</h2>
      {hint ? <p>{hint}</p> : null}
      {action || null}
    </div>
  )
}

function LoadingView() {
  const t = useT()
  return (
    <div className="du-loading" aria-busy="true" aria-live="polite">
      <div className="du-loading-copy">
        <span className="du-spinner" aria-hidden="true"/>
        <span>{t('loading')}</span>
      </div>
      <p className="du-note-text">{t('loadingHint')}</p>
      <div className="du-skeleton-grid" aria-hidden="true">
        <div className="du-skeleton"/><div className="du-skeleton"/><div className="du-skeleton"/><div className="du-skeleton"/>
      </div>
      <div className="du-skeleton-row" aria-hidden="true">
        <div className="du-skeleton du-skeleton--wide"/>
        <div className="du-skeleton du-skeleton--side"/>
      </div>
      <div className="du-skeleton-row" aria-hidden="true">
        <div className="du-skeleton du-skeleton--rank"/>
        <div className="du-skeleton du-skeleton--rank"/>
      </div>
    </div>
  )
}

function ErrorView({ message, onRetry }) {
  const t = useT()
  return (
    <div className="du-empty" role="alert">
      <span className="du-empty-icon"><Icon name="alert" size={21}/></span>
      <h2>{t('loadError')}</h2>
      <p>{message || t('loadError')}</p>
      <button type="button" className="du-btn du-btn--secondary" onClick={onRetry}>
        <span className="du-btn-icon"><Icon name="refresh" size={14}/></span>
        {t('retry')}
      </button>
    </div>
  )
}

function ScanWarning({ failures }) {
  const t = useT()
  if (!failures?.length) return null
  return (
    <div className="du-banner du-banner--warn" role="status">
      <span className="du-banner-icon"><Icon name="alert" size={15}/></span>
      <span className="du-banner-text">{t('scanWarning', { count: failures.length })}</span>
    </div>
  )
}

function QuickStats({ summary }) {
  const t = useT()
  const lang = t('localeName')
  const items = [
    { label: t('requestsLabel'), value: formatInteger(summary.requests, lang) },
    { label: t('sessionsLabel'), value: formatInteger(summary.sessions, lang) },
    { label: t('turnsLabel'), value: formatInteger(summary.turns, lang) },
    { label: t('toolsLabel'), value: formatInteger(summary.toolCalls, lang) },
    { label: t('toolErrorsLabel'), value: formatInteger(summary.toolErrors, lang), error: summary.toolErrors > 0 },
  ]
  return (
    <div className="du-quickstats" role="group" aria-label={t('quickStatsLabel')}>
      {items.map(item => (
        <span key={item.label} className={`du-stat-pill${item.error ? ' du-stat-pill--error' : ''}`}>
          {item.label} <strong>{item.value}</strong>
        </span>
      ))}
    </div>
  )
}

function KpiCard({ tone, icon, label, value, unit, sub, delta, goodWhen, hint, valueTitle, deltaSuffix }) {
  return (
    <article className={`du-kpi du-kpi--${tone}`}>
      <div className="du-kpi-head">
        <span className="du-kpi-label" title={hint}>{label}</span>
        <span className="du-kpi-icon"><Icon name={icon} size={16}/></span>
      </div>
      <div className="du-kpi-value" title={valueTitle || hint}>
        <span>{value}</span>
        {unit ? <span className="du-kpi-unit">{unit}</span> : null}
      </div>
      <div className="du-kpi-foot">
        <span className="du-kpi-sub">{sub}</span>
        <DeltaBadge delta={delta} goodWhen={goodWhen} suffix={deltaSuffix || '%'}/>
      </div>
    </article>
  )
}

function UsageTrend({ data }) {
  const t = useT()
  const lang = t('localeName')
  const [hover, setHover] = useState(-1)
  useEffect(() => setHover(-1), [data.id])
  const { series, summary, seriesUnit } = data
  const total = summary.tokens.total
  const yMax = niceMax(Math.max(1, ...series.map(point => point.tokens.total)))
  const hovered = hover >= 0 && hover < series.length ? series[hover] : null
  const width = 760
  const height = 248
  const pad = { top: 13, right: 11, bottom: 27, left: 48 }
  const plotWidth = width - pad.left - pad.right
  const plotHeight = height - pad.top - pad.bottom
  const slot = plotWidth / series.length
  const barWidth = Math.max(3, Math.min(24, slot * 0.54))
  const bottom = pad.top + plotHeight
  const ticks = [0, 0.25, 0.5, 0.75, 1]
  const labelStep = Math.max(1, Math.ceil(series.length / (series.length <= 7 ? series.length : 7)))
  const segments = [
    ['cacheRead', 'du-bar-cache'],
    ['input', 'du-bar-input'],
    ['output', 'du-bar-output'],
    ['cacheWrite', 'du-bar-write'],
  ]
  const unitLabel = t(UNIT_KEYS[seriesUnit] || 'unitDay')
  const ariaLabel = `${t('trendTitle')}: ${formatCompact(total, lang)} ${t('tokensUnit')}`

  return (
    <section className="du-card" aria-label={t('trendTitle')}>
      <div className="du-card-head">
        <div>
          <h2 className="du-card-title">{t('trendTitle')}</h2>
          <p className="du-card-sub">{t('trendSubtitle', { unit: unitLabel })}</p>
        </div>
      </div>
      <div className="du-chart-block">
        <div className="du-chart-meta">
          <div className="du-chart-meta-main" aria-live="polite" aria-atomic="true">
            {hovered ? (
              <>
                <span className="du-chart-caption">{formatBucketLong(hovered.start, seriesUnit, lang)}</span>
                <span>{formatCompact(hovered.tokens.total, lang)} {t('tokensUnit')}</span>
                <span className="du-chart-caption">· {t('bucketCalls', { n: formatInteger(hovered.requests, lang) })}</span>
              </>
            ) : (
              <>
                <span className="du-chart-caption">{t('rangeTotal')}</span>
                <span>{formatCompact(total, lang)} {t('tokensUnit')}</span>
              </>
            )}
          </div>
          <span className="du-chart-hint">{t('hoverHint')}</span>
        </div>
        <div
          className="du-chart-plot"
          tabIndex={0}
          role="group"
          aria-label={`${ariaLabel}. ${t('hoverHint')}`}
          onKeyDown={event => {
            if (event.key === 'Escape') {
              setHover(-1)
              return
            }
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) || series.length === 0) return
            event.preventDefault()
            if (event.key === 'Home') setHover(0)
            else if (event.key === 'End') setHover(series.length - 1)
            else if (event.key === 'ArrowLeft') setHover(Math.max(0, hover < 0 ? series.length - 1 : hover - 1))
            else setHover(Math.min(series.length - 1, hover < 0 ? 0 : hover + 1))
          }}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHover(-1)
          }}
        >
          <svg
            className="du-trend-svg"
            viewBox={`0 0 ${width} ${height}`}
            aria-hidden="true"
            data-hover={hovered ? 'true' : 'false'}
            onPointerLeave={event => {
              if (!event.currentTarget.parentElement?.contains(document.activeElement)) setHover(-1)
            }}
          >
          {ticks.map(fraction => {
            const y = pad.top + plotHeight * (1 - fraction)
            return (
              <g key={fraction} aria-hidden="true">
                <line x1={pad.left} x2={width - pad.right} y1={y} y2={y} className={`du-grid-line${fraction === 0 ? ' du-grid-line--base' : ''}`}/>
                <text x={pad.left - 9} y={y + 3.5} textAnchor="end" className="du-axis-text">{formatCompact(yMax * fraction, lang)}</text>
              </g>
            )
          })}
          {series.map((point, index) => {
            const slotX = pad.left + slot * index
            const x = slotX + (slot - barWidth) / 2
            let accumulated = 0
            return (
              <g key={point.start} className="du-bar-group" data-active={hover === index ? 'true' : undefined} aria-hidden="true">
                {segments.map(([key, className]) => {
                  const value = point.tokens[key]
                  if (!value) return null
                  const barHeight = (value / yMax) * plotHeight
                  const y = bottom - accumulated - barHeight
                  accumulated += barHeight
                  return <rect key={key} x={x} y={y} width={barWidth} height={Math.max(0, barHeight)} rx={Math.min(2.5, barWidth / 2)} className={className}/>
                })}
              </g>
            )
          })}
          {series.map((point, index) => {
            const label = `${formatBucketLong(point.start, seriesUnit, lang)} · ${formatCompact(point.tokens.total, lang)} ${t('tokensUnit')} · ${t('bucketCalls', { n: formatInteger(point.requests, lang) })}`
            return (
              <rect
                key={`hit-${point.start}`}
                className="du-bar-hit"
                x={pad.left + slot * index}
                y={pad.top}
                width={slot}
                height={plotHeight}
                onPointerEnter={() => setHover(index)}
                onPointerDown={() => setHover(index)}
              >
                <title>{label}</title>
              </rect>
            )
          })}
            {series.map((point, index) => {
              if (index % labelStep !== 0) return null
              return (
                <text key={`label-${point.start}`} x={pad.left + slot * index + slot / 2} y={height - 7} textAnchor="middle" className="du-axis-text" aria-hidden="true">
                  {formatBucketLabel(point.start, seriesUnit, lang)}
                </text>
              )
            })}
          </svg>
        </div>
        <table className="du-sr-only">
          <caption>{t('trendTitle')}</caption>
          <thead>
            <tr><th scope="col">{t('callTime')}</th><th scope="col">{t('callTokens')}</th><th scope="col">{t('requestsLabel')}</th></tr>
          </thead>
          <tbody>
            {series.map(point => (
              <tr key={`row-${point.start}`}>
                <td>{formatBucketLong(point.start, seriesUnit, lang)}</td>
                <td>{formatInteger(point.tokens.total, lang)}</td>
                <td>{formatInteger(point.requests, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="du-chart-legend" aria-label={t('tokenMix')}>
          {TOKEN_ITEMS.map(item => (
            <span key={item.key} className="du-legend-item"><span className={`du-swatch ${item.className}`}/>{t(item.label)}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function TokenMixCard({ data }) {
  const t = useT()
  const lang = t('localeName')
  const tokens = data.summary.tokens
  const total = tokens.total
  const radius = 46
  const circumference = 2 * Math.PI * radius
  const nonZero = TOKEN_ITEMS.filter(item => tokens[item.key] > 0).length
  let offset = 0
  const segments = TOKEN_ITEMS.map(item => {
    const raw = total > 0 ? circumference * (tokens[item.key] / total) : 0
    const visible = nonZero > 1 && raw > 0 ? Math.max(0, raw - 1.6) : raw
    const segment = { ...item, raw, visible, offset }
    offset += raw
    return segment
  })
  const ariaLabel = `${t('tokenMix')}: ${TOKEN_ITEMS.map(item => `${t(item.label)} ${formatPct(total > 0 ? tokens[item.key] / total : 0)}`).join(', ')}`

  return (
    <section className="du-card" aria-label={t('tokenMix')}>
      <div className="du-card-head">
        <div>
          <h2 className="du-card-title">{t('tokenMix')}</h2>
          <p className="du-card-sub">{t('tokenMixHint')}</p>
        </div>
      </div>
      <div className="du-mix">
        <div className="du-donut-wrap">
          <svg className="du-donut" viewBox="0 0 120 120" role="img" aria-label={ariaLabel}>
            <title>{ariaLabel}</title>
            <circle cx="60" cy="60" r={radius} className="du-donut-track"/>
            <g transform="rotate(-90 60 60)">
              {segments.filter(segment => segment.visible > 0).map(segment => (
                <circle
                  key={segment.key}
                  cx="60"
                  cy="60"
                  r={radius}
                  className={`du-donut-seg du-donut-seg--${segment.key}`}
                  strokeDasharray={`${segment.visible} ${Math.max(0, circumference - segment.visible)}`}
                  strokeDashoffset={-segment.offset}
                />
              ))}
            </g>
          </svg>
          <div className="du-donut-center">
            <span className="du-donut-value">{formatCompact(total, lang)}</span>
            <span className="du-donut-label">{t('totalTokens')}</span>
          </div>
        </div>
        <div className="du-mix-legend">
          {TOKEN_ITEMS.map(item => (
            <div className="du-mix-row" key={item.key}>
              <span className={`du-swatch ${item.className}`}/>
              <span className="du-mix-name">{t(item.label)}</span>
              <span className="du-mix-val">
                {formatCompact(tokens[item.key], lang)}
                <span className="du-mix-share">{formatPct(total > 0 ? tokens[item.key] / total : 0)}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      {tokens.reasoning > 0 ? <p className="du-note-text">{t('reasoningNote', { tokens: formatInteger(tokens.reasoning, lang) })}</p> : null}
    </section>
  )
}

function ModelRankCard({ data }) {
  const t = useT()
  const lang = t('localeName')
  const total = data.summary.tokens.total
  const models = data.models.slice(0, 6)
  return (
    <section className="du-card" aria-label={t('modelRank')}>
      <div className="du-card-head">
        <div>
          <h2 className="du-card-title">{t('modelRank')}</h2>
          <p className="du-card-sub">{t('modelRankHint')}</p>
        </div>
        <span className="du-card-aside">{t('dashboardRankHint')}</span>
      </div>
      {models.length === 0 ? <p className="du-note-text">{t('noModels')}</p> : (
        <ol className="du-rank-list">
          {models.map((item, index) => {
            const share = total > 0 ? item.tokens.total / total : 0
            const modelName = item.model || t('unknownModel')
            const metaParts = [item.provider || '—', t('bucketCalls', { n: formatInteger(item.requests, lang) })]
            if (Number.isFinite(item.avgTps)) metaParts.push(`${formatTpsNumber(item.avgTps, lang)} tok/s`)
            return (
              <li className="du-rank-row" key={item.key || index}>
                <span className="du-rank-no">{String(index + 1).padStart(2, '0')}</span>
                <div className="du-rank-main">
                  <span className="du-rank-name" title={modelName}>{modelName}</span>
                  <span className="du-rank-meta" title={metaParts.join(' · ')}>{metaParts.join(' · ')}</span>
                  <div className="du-rank-bar" aria-hidden="true"><span style={{ width: `${Math.max(0, Math.min(100, share * 100))}%` }}/></div>
                </div>
                <span className="du-rank-value">{formatCompact(item.tokens.total, lang)}<small>{formatPct(share)}</small></span>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

function WorkspaceRankCard({ data }) {
  const t = useT()
  const lang = t('localeName')
  const total = data.summary.tokens.total
  const workspaces = data.workspaces.slice(0, 6)
  return (
    <section className="du-card" aria-label={t('workspaceRank')}>
      <div className="du-card-head">
        <div>
          <h2 className="du-card-title">{t('workspaceRank')}</h2>
          <p className="du-card-sub">{t('workspaceRankHint')}</p>
        </div>
        <span className="du-card-aside">{t('dashboardRankHint')}</span>
      </div>
      {workspaces.length === 0 ? <p className="du-note-text">{t('emptySessions')}</p> : (
        <ol className="du-rank-list">
          {workspaces.map((item, index) => {
            const share = total > 0 ? item.tokens.total / total : 0
            const display = item.cwd || t('unknownWorkspace')
            return (
              <li className="du-rank-row" key={item.key || index}>
                <span className="du-rank-no">{String(index + 1).padStart(2, '0')}</span>
                <div className="du-rank-main">
                  <span className="du-rank-name" title={display}>{display}</span>
                  <span className="du-rank-meta">
                    {t('sessionCountShort', { n: formatInteger(item.sessions, lang) })} · {t('bucketCalls', { n: formatInteger(item.requests, lang) })}
                  </span>
                  <div className="du-rank-bar du-rank-bar--success" aria-hidden="true"><span style={{ width: `${Math.max(0, Math.min(100, share * 100))}%` }}/></div>
                </div>
                <span className="du-rank-value">{formatCompact(item.tokens.total, lang)}<small>{formatPct(share)}</small></span>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

function Overview({ data }) {
  const t = useT()
  const lang = t('localeName')
  const s = data.summary
  const previous = data.previous

  if (s.requests === 0) {
    return <EmptyState title={t('noDataTitle')} hint={t('noDataHint')} icon="chart"/>
  }

  const relative = (current, prior) => (previous && Number.isFinite(current) && Number.isFinite(prior) && prior > 0
    ? ((current - prior) / prior) * 100
    : null)
  const tokensDelta = previous ? relative(s.tokens.total, previous.tokens.total) : null
  const speedDelta = previous && Number.isFinite(s.avgTps) && Number.isFinite(previous.avgTps) && previous.avgTps > 0
    ? ((s.avgTps - previous.avgTps) / previous.avgTps) * 100
    : null
  const ttftDelta = previous && Number.isFinite(s.ttftP50Ms) && Number.isFinite(previous.ttftP50Ms) && previous.ttftP50Ms > 0
    ? ((s.ttftP50Ms - previous.ttftP50Ms) / previous.ttftP50Ms) * 100
    : null
  const cacheDelta = previous && Number.isFinite(s.cacheHitRate) && Number.isFinite(previous.cacheHitRate)
    ? (s.cacheHitRate - previous.cacheHitRate) * 100
    : null

  const tokensTitle = `${formatInteger(s.tokens.total, lang)} ${t('tokensUnit')}`
  const tokensSub = s.tokens.cacheWrite > 0
    ? t('kpiTokensSubWithWrite', {
        input: formatCompact(s.tokens.input, lang),
        cache: formatCompact(s.tokens.cacheRead, lang),
        write: formatCompact(s.tokens.cacheWrite, lang),
        output: formatCompact(s.tokens.output, lang),
      })
    : t('kpiTokensSub', {
        input: formatCompact(s.tokens.input, lang),
        cache: formatCompact(s.tokens.cacheRead, lang),
        output: formatCompact(s.tokens.output, lang),
      })

  return (
    <div className="du-overview">
      <div className="du-kpis">
        <KpiCard
          tone="tokens" icon="tokens" label={t('kpiTokens')} value={formatCompact(s.tokens.total, lang)} unit={t('tokensUnit')}
          sub={tokensSub}
          delta={tokensDelta} goodWhen={null} hint={t('metricTokensNote')} valueTitle={tokensTitle}
        />
        <KpiCard
          tone="speed" icon="speed" label={t('kpiSpeed')} value={Number.isFinite(s.avgTps) ? formatTpsNumber(s.avgTps, lang) : '—'} unit="tok/s"
          sub={t('kpiSpeedSub', { count: formatInteger(s.timedCalls, lang) })}
          delta={speedDelta} goodWhen="up" hint={t('metricSpeedNote')}
        />
        <KpiCard
          tone="ttft" icon="clock" label={t('kpiTtft')} value={formatMs(s.ttftP50Ms)}
          sub={t('kpiTtftSub', { p95: formatMs(s.ttftP95Ms), avg: formatMs(s.avgTtftMs) })}
          delta={ttftDelta} goodWhen="down" hint={t('metricTtftNote')}
        />
        <KpiCard
          tone="cache" icon="cache" label={t('kpiCache')} value={formatPct(s.cacheHitRate)}
          sub={t('kpiCacheSub', { read: formatCompact(s.tokens.cacheRead, lang) })}
          delta={cacheDelta} goodWhen="up" deltaSuffix=" pp" hint={t('metricCacheNote')}
        />
      </div>
      <QuickStats summary={s}/>
      <p className="du-note-text">{t('countersHint')}</p>
      <div className="du-grid-main">
        <UsageTrend data={data}/>
        <TokenMixCard data={data}/>
      </div>
      <div className="du-grid-bottom">
        <ModelRankCard data={data}/>
        <WorkspaceRankCard data={data}/>
      </div>
    </div>
  )
}

function SessionCard({ session, expanded, onToggle, onViewCalls, onOpen, opening, openError }) {
  const t = useT()
  const lang = t('localeName')
  const title = session.title || t('untitledSession')
  const detailId = `du-session-detail-${String(session.id).replace(/[^a-zA-Z0-9_-]/g, '-')}`
  const context = session.context
  const ratio = context?.ratio
  const level = contextLevel(ratio)
  const origin = originKey(session.origin)
  return (
    <section className="du-session-card">
      <button
        type="button"
        className="du-session-toggle"
        aria-expanded={expanded}
        aria-controls={detailId}
        aria-label={`${expanded ? t('collapseSession') : t('expandSession')}: ${title}`}
        onClick={onToggle}
      >
        <span className="du-session-avatar" aria-hidden="true"><Icon name="chat" size={15}/></span>
        <span className="du-session-main">
          <span className="du-session-name">
            <span className="du-session-title" title={title}>{title}</span>
            {session.live ? <span className="du-tag du-tag--live" title={t('liveTagHint')}><span className="du-tag-dot"/>{t('liveTag')}</span> : null}
            {origin ? <span className="du-tag du-tag--origin">{t(origin)}</span> : null}
          </span>
          <span className="du-session-meta">
            <span className="du-meta-item" title={session.cwd || t('unknownWorkspace')}>{session.cwd || t('unknownWorkspace')}</span>
            <span className="du-meta-sep" aria-hidden="true">·</span>
            <span className="du-meta-item">{session.lastModel || t('unknownModel')}</span>
            <span className="du-meta-sep" aria-hidden="true">·</span>
            <span className="du-meta-item">{formatListingTime(session.lastActivityAt, lang)}</span>
          </span>
        </span>
        <span className="du-session-col du-session-col--requests">
          <span className="du-col-label">{t('sessionRequests')}</span>
          <span className="du-col-value">{formatInteger(session.requests, lang)}</span>
        </span>
        <span className="du-session-col du-session-col--tokens">
          <span className="du-col-label">{t('totalTokens')}</span>
          <span className="du-col-value">{formatCompact(session.tokens.total, lang)}</span>
        </span>
        <span className="du-session-col du-session-col--context">
          <span className="du-col-label">{t('contextLabel')}</span>
          <span className="du-context-mini">
            <span className="du-col-value">{ratio !== null && ratio !== undefined ? formatPct(ratio) : context?.used ? formatCompact(context.used, lang) : '—'}</span>
            <span className="du-context-mini-bar" aria-hidden="true">
              <span className={contextFillClass(level)} style={{ width: `${ratio ? Math.max(0, Math.min(100, ratio * 100)) : 0}%` }}/>
            </span>
          </span>
        </span>
        <span className="du-chevron" aria-hidden="true"><Icon name="chevron" size={16}/></span>
      </button>
      {expanded ? (
        <div className="du-session-detail" id={detailId}>
          <div className="du-detail-grid">
            <div className="du-detail-context">
              <span className="du-detail-eyebrow">{t('contextGaugeLabel')}</span>
              {context ? (
                <>
                  <div className="du-context-headline">
                    <span className="du-context-percent">{ratio !== null && ratio !== undefined ? formatPct(ratio) : '—'}</span>
                    <span className="du-context-used">
                      {context.window
                        ? `${formatCompact(context.used, lang)} / ${formatCompact(context.window, lang)} ${t('tokensUnit')}`
                        : t('contextUnknownWindow', { used: formatCompact(context.used, lang) })}
                    </span>
                  </div>
                  {context.window ? (
                    <div className="du-context-bar" aria-hidden="true">
                      <span className={`du-context-bar-fill${contextFillClass(level) ? ` ${contextFillClass(level)}` : ''}`} style={{ width: `${ratio ? Math.max(0, Math.min(100, ratio * 100)) : 0}%` }}/>
                    </div>
                  ) : null}
                  {context.model ? <span className="du-note-text">{context.model}</span> : null}
                </>
              ) : <p className="du-note-text">{t('contextEmpty')}</p>}
            </div>
            <div className="du-detail-stat">
              <span className="du-detail-stat-label">{t('sessionRequests')}</span>
              <span className="du-detail-stat-value">{formatInteger(session.requests, lang)}</span>
            </div>
            <div className="du-detail-stat">
              <span className="du-detail-stat-label">{t('sessionTurns')}</span>
              <span className="du-detail-stat-value">{formatInteger(session.turns, lang)}</span>
            </div>
            <div className="du-detail-stat">
              <span className="du-detail-stat-label">{t('sessionAvgTps')}</span>
              <span className="du-detail-stat-value">{formatTpsNumber(session.avgTps, lang)} tok/s</span>
            </div>
            <div className="du-detail-stat">
              <span className="du-detail-stat-label">{t('sessionTtft')}</span>
              <span className="du-detail-stat-value">{formatMs(session.ttftP50Ms)}</span>
            </div>
            <div className="du-detail-stat">
              <span className="du-detail-stat-label">{t('sessionCache')}</span>
              <span className="du-detail-stat-value">{formatPct(session.cacheHitRate)}</span>
            </div>
            <div className="du-detail-stat">
              <span className="du-detail-stat-label">{t('sessionTools')}</span>
              <span className="du-detail-stat-value">{formatInteger(session.toolCalls, lang)}</span>
              {session.toolErrors > 0 ? <span className="du-detail-stat-sub">{t('toolErrorsLabel')} {formatInteger(session.toolErrors, lang)}</span> : null}
            </div>
            <div className="du-detail-actions">
              {openError ? <p className="du-session-open-error" role="alert">{openError}</p> : (
                <p className="du-detail-id"><strong>{t('sessionIdLabel')}</strong> {session.id}</p>
              )}
              <button type="button" className="du-btn du-btn--ghost du-btn--sm" onClick={() => onViewCalls(session.id)}>
                {t('viewCalls')}
                <span className="du-btn-icon"><Icon name="arrow" size={13}/></span>
              </button>
              <button type="button" className="du-btn du-btn--secondary du-btn--sm" disabled={opening} onClick={() => onOpen(session.id)}>
                <span className={`du-btn-icon${opening ? ' du-spin' : ''}`}><Icon name={opening ? 'refresh' : 'chat'} size={13}/></span>
                {t('openSession')}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

function SessionsPage({ data, onViewCalls, openSession }) {
  const t = useT()
  const lang = t('localeName')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('recent')
  const [expanded, setExpanded] = useState(null)
  const [opening, setOpening] = useState(null)
  const [openError, setOpenError] = useState(null)
  const sessions = data.sessions

  useEffect(() => {
    if (expanded && !sessions.some(session => session.id === expanded)) {
      setExpanded(null)
      setOpenError(null)
    }
  }, [sessions, expanded])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const filtered = needle
      ? sessions.filter(session => {
          const haystack = [
            session.title || '',
            session.cwd || '',
            session.id,
            session.lastModel || '',
            ...(session.models || []).map(model => `${model.provider} ${model.model}`),
          ].join(' ').toLowerCase()
          return haystack.includes(needle)
        })
      : sessions.slice()
    const sorted = filtered.slice()
    if (sort === 'tokens') sorted.sort((a, b) => b.tokens.total - a.tokens.total)
    else if (sort === 'requests') sorted.sort((a, b) => b.requests - a.requests)
    else if (sort === 'context') sorted.sort((a, b) => (b.context?.ratio ?? -1) - (a.context?.ratio ?? -1))
    else sorted.sort((a, b) => (b.lastActivityAt || 0) - (a.lastActivityAt || 0) || b.tokens.total - a.tokens.total)
    return sorted
  }, [sessions, query, sort])

  const toggle = id => {
    setOpenError(null)
    setExpanded(current => (current === id ? null : id))
  }

  const open = async id => {
    setOpening(id)
    setOpenError(null)
    try {
      await openSession(id)
    } catch (error) {
      const key = error?.code === 'pending' ? 'sessionCatalogPending' : error?.code === 'not-listed' ? 'sessionNotListed' : 'openSessionFailed'
      setOpenError(t(key))
    } finally {
      setOpening(current => (current === id ? null : current))
    }
  }

  return (
    <div className="du-sessions">
      <div className="du-list-toolbar">
        <label className="du-search">
          <span className="du-sr-only">{t('sessionSearchLabel')}</span>
          <span className="du-search-icon"><Icon name="search" size={15}/></span>
          <input
            className="du-input"
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder={t('sessionSearchPlaceholder')}
            aria-label={t('sessionSearchLabel')}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <label className="du-toolbar-label du-list-toolbar--end">
          {t('sessionSortLabel')}
          <select className="du-select" value={sort} onChange={event => setSort(event.target.value)} aria-label={t('sessionSortLabel')}>
            <option value="recent">{t('sessionSortRecent')}</option>
            <option value="tokens">{t('sessionSortTokens')}</option>
            <option value="requests">{t('sessionSortRequests')}</option>
            <option value="context">{t('sessionSortContext')}</option>
          </select>
        </label>
      </div>
      <p className="du-list-hint">{t('sessionsTabHint')} {t('resultsCount', { count: formatInteger(visible.length, lang) })}</p>
      {sessions.length === 0 ? <EmptyState title={t('emptySessions')} hint={t('noDataHint')} icon="chat"/> : visible.length === 0 ? (
        <EmptyState title={t('noSessionsMatch')} icon="search"/>
      ) : (
        <div className="du-session-list">
          {visible.map(session => (
            <SessionCard
              key={session.id}
              session={session}
              expanded={expanded === session.id}
              onToggle={() => toggle(session.id)}
              onViewCalls={onViewCalls}
              onOpen={open}
              opening={opening === session.id}
              openError={expanded === session.id ? openError : null}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function CallsPage({ data, range, generatedAt, view, onViewChange, onClearFilters }) {
  const t = useT()
  const lang = t('localeName')
  const sessionKnown = !view.sessionId || data.sessions.some(session => session.id === view.sessionId)
  const modelKnown = !view.modelKey || data.models.some(model => model.key === view.modelKey)
  const sessionId = sessionKnown ? view.sessionId : ''
  const modelKey = modelKnown ? view.modelKey : ''

  useEffect(() => {
    if (!sessionKnown || !modelKnown) {
      onViewChange({ ...view, sessionId, modelKey, page: 0 })
    }
    // The effect intentionally runs only when the selected option disappears
    // from the active range's snapshot.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionKnown, modelKnown])

  const queryString = useMemo(() => {
    const params = new URLSearchParams()
    params.set('range', range)
    params.set('sort', view.sort)
    params.set('order', 'desc')
    params.set('offset', String(view.page * PAGE_SIZE))
    params.set('limit', String(PAGE_SIZE))
    if (sessionId) params.set('sessionId', sessionId)
    if (modelKey) params.set('modelKey', modelKey)
    return params.toString()
  }, [range, sessionId, modelKey, view.sort, view.page])
  const queryKey = `${range}|${sessionId}|${modelKey}|${view.sort}|${view.page}`
  const result = useCalls(queryKey, queryString, generatedAt)
  const hasFilters = Boolean(sessionId || modelKey)
  const items = result.items
  const totalForHeader = items ? result.total : data.summary.requests

  useEffect(() => {
    if (items && view.page > 0 && view.page * PAGE_SIZE >= result.total) {
      onViewChange({ ...view, page: Math.max(0, Math.ceil(result.total / PAGE_SIZE) - 1) })
    }
  }, [items, result.total, view, onViewChange])

  const update = patch => onViewChange({ ...view, ...patch, page: 0 })
  const page = view.page

  const tableRows = items && items.length > 0 ? (
    <>
      <div className="du-table-wrap">
        <table className="du-table">
          <thead>
            <tr>
              <th scope="col">{t('callTime')}</th>
              <th scope="col">{t('callSession')}</th>
              <th scope="col">{t('callModel')}</th>
              <th scope="col" className="du-num">{t('callTokens')}</th>
              <th scope="col" className="du-num">{t('callTtft')}</th>
              <th scope="col" className="du-num">{t('callTps')}</th>
              <th scope="col" className="du-num">{t('callLatency')}</th>
              <th scope="col">{t('callTools')}</th>
            </tr>
          </thead>
          <tbody>
            {items.map(call => {
              const when = formatCallTime(call.time, lang)
              const sessionTitle = call.sessionTitle || t('untitledSession')
              const tokenTitle = `${formatInteger(call.tokens.total, lang)} ${t('tokensUnit')}`
              const tokenDetail = call.tokens.cacheWrite > 0
                ? t('callTokenDetailWithWrite', {
                    input: formatCompact(call.tokens.input, lang),
                    cache: formatCompact(call.tokens.cacheRead, lang),
                    output: formatCompact(call.tokens.output, lang),
                    write: formatCompact(call.tokens.cacheWrite, lang),
                  })
                : t('callTokenDetail', {
                    input: formatCompact(call.tokens.input, lang),
                    cache: formatCompact(call.tokens.cacheRead, lang),
                    output: formatCompact(call.tokens.output, lang),
                  })
              const toolSummary = call.tools?.length ? call.tools.join(', ') : ''
              const toolTitle = call.toolCalls > 0
                ? `${toolSummary || t('callTools')}${call.toolErrors > 0 ? ` · ${t('toolErrorsLabel')} ${call.toolErrors}` : ''}`
                : undefined
              return (
                <tr key={call.id}>
                  <td>
                    <div className="du-cell-stack du-cell-date">
                      <time className="du-cell-strong" dateTime={new Date(call.time).toISOString()}>{when.time}</time>
                      <span className="du-cell-sub">{when.date}</span>
                    </div>
                  </td>
                  <td>
                    <div className="du-cell-stack du-cell-session">
                      <button type="button" className="du-link-btn" title={sessionTitle} onClick={() => update({ sessionId: call.sessionId })}>
                        {truncate(sessionTitle, 48)}
                      </button>
                      <span className="du-cell-sub">
                        {shortId(call.sessionId)}
                        {call.usageMissing ? <span className="du-flag" title={t('callUsageMissing')} aria-label={t('callUsageMissing')}>?</span> : null}
                        {call.interrupted ? <span className="du-flag du-flag--warn" title={t('callInterrupted')} aria-label={t('callInterrupted')}>!</span> : null}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="du-cell-stack du-cell-model">
                      <span className="du-cell-strong" title={call.model || t('unknownModel')}>{call.model || t('unknownModel')}</span>
                      <span className="du-cell-sub">{call.provider || '—'}</span>
                    </div>
                  </td>
                  <td className="du-num">
                    <div className="du-cell-stack du-num">
                      <span className="du-cell-strong du-token-total" title={tokenTitle}>{formatCompact(call.tokens.total, lang)}</span>
                      <span className="du-cell-sub" title={`${formatInteger(call.tokens.input, lang)} / ${formatInteger(call.tokens.cacheRead, lang)} / ${formatInteger(call.tokens.cacheWrite, lang)} / ${formatInteger(call.tokens.output, lang)}`}>
                        {tokenDetail}
                      </span>
                    </div>
                  </td>
                  <td className="du-num"><span className="du-cell-strong">{formatMs(call.ttftMs)}</span></td>
                  <td className="du-num"><span className="du-cell-strong" title={Number.isFinite(call.tps) ? undefined : t('callSpeedHint')}>{Number.isFinite(call.tps) ? `${formatTpsNumber(call.tps, lang)} tok/s` : '—'}</span></td>
                  <td className="du-num"><span className="du-cell-strong" title={t('callStep', { turn: call.turn ?? '—', step: call.step ?? '—' })}>{formatMs(call.latencyMs)}</span></td>
                  <td>
                    <div className="du-tool-cell" title={toolTitle}>
                      {call.toolCalls > 0 ? <span className="du-tool-pill">{t('callToolCount', { count: formatInteger(call.toolCalls, lang) })}</span> : <span className="du-cell-sub">{t('noToolCalls')}</span>}
                      {call.toolErrors > 0 ? <span className="du-tool-err">{t('toolErrorsLabel')} {formatInteger(call.toolErrors, lang)}</span> : null}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="du-pagination">
        <span className="du-pagination-status">
          {t('pageStatus', { from: formatInteger(result.offset + 1, lang), to: formatInteger(result.offset + items.length, lang), total: formatInteger(result.total, lang) })}
          {result.loading ? <span className="du-spinner" style={{ display: 'inline-block', width: 11, height: 11, marginLeft: 7, verticalAlign: '-1px' }} aria-hidden="true"/> : null}
        </span>
        <span className="du-pagination-buttons">
          <button type="button" className="du-btn du-btn--secondary du-btn--sm" disabled={page <= 0 || result.loading} onClick={() => onViewChange({ ...view, page: page - 1 })}>
            {t('prevPage')}
          </button>
          <button type="button" className="du-btn du-btn--secondary du-btn--sm" disabled={(page + 1) * PAGE_SIZE >= result.total || result.loading} onClick={() => onViewChange({ ...view, page: page + 1 })}>
            {t('nextPage')}
          </button>
        </span>
      </div>
    </>
  ) : null

  return (
    <div className="du-calls">
      <div className="du-calls-head">
        <h2 className="du-calls-title">{t('callsTitle')}</h2>
        <p className="du-calls-count">{t('callsCount', { total: formatInteger(totalForHeader, lang) })}</p>
      </div>
      <p className="du-list-hint">{t('callsMetricHint')}</p>
      <div className="du-filters">
        <label className="du-filter">
          <span className="du-filter-label">{t('filterSession')}</span>
          <select className="du-select du-select--session" value={sessionId} onChange={event => update({ sessionId: event.target.value })}>
            <option value="">{t('allSessions')}</option>
            {data.sessions.map(session => (
              <option key={session.id} value={session.id}>{truncate(session.title || t('untitledSession'), 56)}</option>
            ))}
          </select>
        </label>
        <label className="du-filter">
          <span className="du-filter-label">{t('filterModel')}</span>
          <select className="du-select du-select--model" value={modelKey} onChange={event => update({ modelKey: event.target.value })}>
            <option value="">{t('allModels')}</option>
            {data.models.map(model => (
              <option key={model.key} value={model.key}>{model.model || t('unknownModel')}{model.provider ? ` · ${model.provider}` : ''}</option>
            ))}
          </select>
        </label>
        <label className="du-filter">
          <span className="du-filter-label">{t('sortCallsLabel')}</span>
          <select className="du-select" value={view.sort} onChange={event => update({ sort: event.target.value })}>
            {SORTS.map(sort => <option key={sort} value={sort}>{t(SORT_KEYS[sort])}</option>)}
          </select>
        </label>
        {hasFilters ? (
          <button type="button" className="du-btn du-btn--ghost du-btn--sm" onClick={onClearFilters}>
            <span className="du-btn-icon"><Icon name="close" size={12}/></span>
            {t('clearFilters')}
          </button>
        ) : null}
      </div>
      <div className="du-table-card" aria-busy={result.loading ? 'true' : 'false'}>
        {result.error ? (
          <div className="du-inline-error" role="alert">
            <Icon name="alert" size={15}/>
            <span>{t('callsLoadError')} {result.error}</span>
            <button type="button" className="du-btn du-btn--ghost du-btn--sm" onClick={result.retry}>{t('retry')}</button>
          </div>
        ) : null}
        {!items && result.loading ? (
          <div className="du-table-state" role="status"><span className="du-spinner" aria-hidden="true"/>{t('loadingCalls')}</div>
        ) : items && items.length === 0 ? (
          <div className="du-table-empty">
            <h3>{hasFilters ? t('emptyFiltered') : t('emptyCalls')}</h3>
            {!hasFilters ? <p>{t('noDataHint')}</p> : null}
            {hasFilters ? <button type="button" className="du-btn du-btn--secondary du-btn--sm" onClick={onClearFilters}>{t('clearFilters')}</button> : null}
          </div>
        ) : items ? tableRows : null}
      </div>
    </div>
  )
}

function MetricDetails({ snapshot }) {
  const t = useT()
  const lang = t('localeName')
  const scan = snapshot.scan || {}
  const failures = snapshot.failures || []
  const notes = [
    'metricTokensNote', 'metricSpeedNote', 'metricTtftNote', 'metricCacheNote',
    'metricResponseNote', 'metricRangeNote', 'metricPrivacyNote', 'metricLimitNote',
  ]
  return (
    <details className="du-details">
      <summary>
        <Icon name="info" size={13}/>
        <span>{t('metricTitle')}</span>
        <span className="du-details-chevron" aria-hidden="true"><Icon name="chevron" size={13}/></span>
      </summary>
      <div className="du-details-body">
        <ul className="du-metric-notes">
          {notes.map(key => <li key={key}>{t(key)}</li>)}
        </ul>
        <p className="du-scan-details">
          {t('scanDetailBody', {
            readNow: formatInteger(scan.readNow ?? 0, lang),
            reused: formatInteger(scan.reused ?? 0, lang),
            ms: formatInteger(scan.durationMs ?? 0, lang),
            live: formatInteger(scan.live ?? 0, lang),
          })}
        </p>
        {failures.length > 0 ? (
          <div className="du-scan-failures">
            <strong>{t('scanFailuresLabel')}</strong>
            <ul>{failures.map(failure => <li key={failure.sessionId}>{failure.sessionId}: {failure.message}</li>)}</ul>
          </div>
        ) : null}
      </div>
    </details>
  )
}

function MonitorView({ openSession }) {
  const t = useT()
  const lang = t('localeName')
  const panelKey = useId().replace(/:/g, '')
  const [tab, setTab] = useState('overview')
  const [range, setRange] = useState('7d')
  const [callsView, setCallsView] = useState({ sessionId: '', modelKey: '', sort: 'time', page: 0 })
  const { data: snapshot, error, loading, refreshing, refresh } = useSnapshot()
  const rangeData = snapshot?.ranges?.[range] || null
  const tabs = [
    { id: 'overview', label: t('tabOverview'), icon: 'chart' },
    { id: 'sessions', label: t('tabSessions'), icon: 'chat' },
    { id: 'calls', label: t('tabCalls'), icon: 'list' },
  ]
  const busy = refreshing || (loading && Boolean(snapshot))

  const onTabKeyDown = event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const current = tabs.findIndex(item => item.id === tab)
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
    setTab(tabs[next].id)
    document.getElementById(`${panelKey}-tab-${tabs[next].id}`)?.focus()
  }

  const updateCallsView = useCallback(next => setCallsView(next), [])
  const clearCallFilters = useCallback(() => setCallsView(current => ({ ...current, sessionId: '', modelKey: '', page: 0 })), [])
  const viewSessionCalls = useCallback(id => {
    setCallsView(current => ({ ...current, sessionId: id, modelKey: '', page: 0 }))
    setTab('calls')
  }, [])
  const changeRange = useCallback(next => {
    setRange(next)
    setCallsView(current => ({ ...current, sessionId: '', modelKey: '', page: 0 }))
  }, [])

  return (
    <div className="du-root">
      <style>{styles}</style>
      <div className="du-backdrop" aria-hidden="true"/>
      <div className="du-shell">
        <header className="du-hero">
          <div className="du-hero-copy">
            <div className="du-eyebrow"><span className="du-pulse"/>{t('eyebrowLocal')}</div>
            <h1 className="du-page-title">{t('pageTitle')}</h1>
            <p className="du-page-subtitle">{t('pageSubtitle')}</p>
          </div>
          <div className="du-hero-actions">
            {snapshot ? (
              <div className="du-updated">
                <span className="du-updated-main"><span className="du-updated-dot"/>{t('updatedAt', { time: formatClock(snapshot.generatedAt, lang) })}</span>
                <span className="du-auto-note">{t('autoRefresh', { seconds: snapshot.refreshSeconds })}</span>
              </div>
            ) : null}
            <button
              type="button"
              className="du-btn du-btn--secondary"
              onClick={refresh}
              disabled={busy}
              aria-label={t('manualRefresh')}
              title={t('manualRefresh')}
            >
              <span className={`du-btn-icon${busy ? ' du-spin' : ''}`}><Icon name="refresh" size={14}/></span>
              {busy ? t('refreshing') : t('refresh')}
            </button>
          </div>
        </header>

        {error && snapshot ? (
          <div className="du-banner du-banner--error" role="alert">
            <span className="du-banner-icon"><Icon name="alert" size={15}/></span>
            <span className="du-banner-text">{t('refreshError')}<span className="du-banner-hint">{error.message}</span></span>
            <span className="du-banner-action"><button type="button" className="du-btn du-btn--ghost du-btn--sm" onClick={refresh}>{t('retry')}</button></span>
          </div>
        ) : null}

        <div className="du-toolbar">
          <div className="du-tabs" role="tablist" aria-label={t('tabsLabel')} onKeyDown={onTabKeyDown}>
            {tabs.map(item => (
              <button
                key={item.id}
                id={`${panelKey}-tab-${item.id}`}
                type="button"
                role="tab"
                className="du-tab"
                aria-selected={tab === item.id}
                aria-controls={`${panelKey}-panel`}
                tabIndex={tab === item.id ? 0 : -1}
                onClick={() => setTab(item.id)}
              >
                <span className="du-tab-icon"><Icon name={item.icon} size={15}/></span>
                {item.label}
              </button>
            ))}
          </div>
          <div className="du-range" role="group" aria-label={t('rangeLabel')}>
            {RANGES.map(id => (
              <button
                key={id}
                type="button"
                className="du-range-btn"
                aria-pressed={range === id}
                onClick={() => changeRange(id)}
              >
                {t(RANGE_KEYS[id])}
              </button>
            ))}
          </div>
        </div>

        {snapshot ? <ScanWarning failures={snapshot.failures}/> : null}

        <div
          id={`${panelKey}-panel`}
          className="du-panel"
          role="tabpanel"
          aria-labelledby={`${panelKey}-tab-${tab}`}
          tabIndex={-1}
        >
          {!snapshot && loading ? <LoadingView/> : null}
          {!snapshot && !loading && error ? <ErrorView message={error.message} onRetry={refresh}/> : null}
          {snapshot && !rangeData ? <ErrorView message={t('loadError')} onRetry={refresh}/> : null}
          {snapshot && rangeData && tab === 'overview' ? <Overview data={rangeData}/> : null}
          {snapshot && rangeData && tab === 'sessions' ? <SessionsPage data={rangeData} onViewCalls={viewSessionCalls} openSession={openSession}/> : null}
          {snapshot && rangeData && tab === 'calls' ? (
            <CallsPage
              data={rangeData}
              range={range}
              generatedAt={snapshot.generatedAt}
              view={callsView}
              onViewChange={updateCallsView}
              onClearFilters={clearCallFilters}
            />
          ) : null}
        </div>

        {snapshot ? (
          <footer className="du-footer">
            <div className="du-footer-main">
              <span className="du-footer-brand"><Icon name="chart" size={13}/>DSH Usage Monitor</span>
              <span className="du-footer-scan">
                {snapshot.failures?.length
                  ? t('scanSummary', { sessions: formatInteger(snapshot.scan.sessions, lang), failures: formatInteger(snapshot.failures.length, lang) })
                  : t('scanSummaryOk', { sessions: formatInteger(snapshot.scan.sessions, lang) })}
              </span>
            </div>
            <MetricDetails snapshot={snapshot}/>
          </footer>
        ) : null}
      </div>
    </div>
  )
}

function UsagePanel({ t, openSession }) {
  return (
    <I18nContext.Provider value={t}>
      <MonitorView openSession={openSession}/>
    </I18nContext.Provider>
  )
}

export default {
  inject: ['slots', 'locale', 'sessions', 'uiWorkspace'],
  apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'dsh-usage-monitor: dictionaries')
    const t = ctx.locale.bind(NS)
    ctx.slots.inject('main', () => ctx.slots.register(
      { name: 'main', key: PANEL_ID, locale: NS },
      props => <UsagePanel t={props.t || t} openSession={id => openSessionFromCatalog(ctx, id)}/>,
    ))
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
      { name: 'sidebar.panellist', id: PANEL_ID, order: 30, label: () => t('panelLabel'), locale: NS },
      PanelIcon,
    ))
  },
}
