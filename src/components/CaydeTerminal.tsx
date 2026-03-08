import { useState, useEffect, useRef } from 'react'

interface FeedEntry {
  id: string
  timestamp: string
  source: string
  level: 'info' | 'warn' | 'error' | 'success'
  message: string
}

const LEVEL_STYLES: Record<FeedEntry['level'], string> = {
  info: 'text-accent-cyan',
  warn: 'text-accent-amber',
  error: 'text-accent-red',
  success: 'text-terminal-green',
}

const LEVEL_LABELS: Record<FeedEntry['level'], string> = {
  info: 'INF',
  warn: 'WRN',
  error: 'ERR',
  success: 'OK ',
}

const MOCK_SOURCES = ['CAYDE', 'SYNC', 'AGENT', 'INBOX', 'CRON', 'API']

const MOCK_MESSAGES: { level: FeedEntry['level']; message: string }[] = [
  { level: 'success', message: 'Kross sync completed — 12 reservations updated' },
  { level: 'info', message: 'Agent resolved ticket TK-0421 autonomously' },
  { level: 'warn', message: 'WHOOP recovery score below threshold (38%)' },
  { level: 'info', message: 'New inquiry from Booking.com — auto-reply queued' },
  { level: 'error', message: 'Breezeway webhook timeout — retry scheduled' },
  { level: 'success', message: 'Guest check-in confirmed — Villa Serena' },
  { level: 'info', message: 'NorthStar RevPAR updated: €142.80 (+3.2%)' },
  { level: 'warn', message: 'Supply request #89 pending approval — low stock alert' },
  { level: 'success', message: 'Automation "Late Checkout" triggered for RES-2847' },
  { level: 'info', message: 'Calendar conflict detected — reassigning cleaner' },
  { level: 'error', message: 'Twilio SMS delivery failed — fallback to WhatsApp' },
  { level: 'success', message: 'AI proposed reply accepted — conversation closed' },
]

const generateEntry = (): FeedEntry => {
  const mock = MOCK_MESSAGES[Math.floor(Math.random() * MOCK_MESSAGES.length)]
  const source = MOCK_SOURCES[Math.floor(Math.random() * MOCK_SOURCES.length)]
  const now = new Date()
  return {
    id: crypto.randomUUID(),
    timestamp: now.toLocaleTimeString('en-US', { hour12: false }),
    source,
    ...mock,
  }
}

const CaydeTerminal = () => {
  const [entries, setEntries] = useState<FeedEntry[]>(() =>
    Array.from({ length: 8 }, generateEntry)
  )
  const [paused, setPaused] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (paused) return
    const interval = setInterval(() => {
      setEntries((prev) => [...prev.slice(-49), generateEntry()])
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [paused])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [entries])

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-default">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-terminal-green animate-pulse-glow" />
          <span className="text-sm font-bold tracking-widest uppercase text-text-secondary">
            Cayde Terminal
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-text-muted">{entries.length} events</span>
          <button
            onClick={() => setPaused((p) => !p)}
            className="px-2 py-1 text-xs rounded border border-border-default text-text-secondary hover:text-text-primary hover:border-accent-blue transition-colors cursor-pointer"
          >
            {paused ? 'RESUME' : 'PAUSE'}
          </button>
          <button
            onClick={() => setEntries([])}
            className="px-2 py-1 text-xs rounded border border-border-default text-text-secondary hover:text-text-primary hover:border-accent-red transition-colors cursor-pointer"
          >
            CLEAR
          </button>
        </div>
      </div>

      {/* Feed */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 bg-terminal-bg font-mono text-xs leading-relaxed space-y-1"
      >
        {entries.length === 0 && (
          <div className="text-text-muted text-center py-8">
            Waiting for events...
          </div>
        )}
        {entries.map((entry) => (
          <div key={entry.id} className="flex gap-3 animate-slide-in">
            <span className="text-text-muted shrink-0">{entry.timestamp}</span>
            <span className={`shrink-0 font-bold ${LEVEL_STYLES[entry.level]}`}>
              [{LEVEL_LABELS[entry.level]}]
            </span>
            <span className="text-accent-purple shrink-0">{entry.source}</span>
            <span className="text-text-primary">{entry.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CaydeTerminal
