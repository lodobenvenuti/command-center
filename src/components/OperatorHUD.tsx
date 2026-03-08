interface WhoopMetric {
  label: string
  value: string
  unit: string
  status: 'green' | 'amber' | 'red'
}

interface CalendarEvent {
  id: string
  time: string
  title: string
  type: 'meeting' | 'focus' | 'personal' | 'ops'
}

const WHOOP_METRICS: WhoopMetric[] = [
  { label: 'Recovery', value: '72', unit: '%', status: 'green' },
  { label: 'Strain', value: '11.4', unit: '', status: 'amber' },
  { label: 'HRV', value: '48', unit: 'ms', status: 'green' },
  { label: 'Sleep', value: '7.2', unit: 'hrs', status: 'green' },
  { label: 'RHR', value: '54', unit: 'bpm', status: 'green' },
  { label: 'SpO2', value: '97', unit: '%', status: 'green' },
]

const CALENDAR_EVENTS: CalendarEvent[] = [
  { id: '1', time: '08:00', title: 'Morning review — NorthStar metrics', type: 'ops' },
  { id: '2', time: '09:30', title: 'Design partner call — Airbnb host', type: 'meeting' },
  { id: '3', time: '11:00', title: 'Deep work — Agent fine-tuning', type: 'focus' },
  { id: '4', time: '13:00', title: 'Lunch break', type: 'personal' },
  { id: '5', time: '14:00', title: 'Sprint planning — Trellis v2', type: 'meeting' },
  { id: '6', time: '16:00', title: 'Property walkthrough — Via Roma 12', type: 'ops' },
  { id: '7', time: '18:00', title: 'Investor update prep', type: 'focus' },
]

const STATUS_COLORS: Record<WhoopMetric['status'], string> = {
  green: 'text-accent-green',
  amber: 'text-accent-amber',
  red: 'text-accent-red',
}

const EVENT_TYPE_STYLES: Record<CalendarEvent['type'], { border: string; label: string }> = {
  meeting: { border: 'border-l-accent-blue', label: 'text-accent-blue' },
  focus: { border: 'border-l-accent-purple', label: 'text-accent-purple' },
  personal: { border: 'border-l-accent-green', label: 'text-accent-green' },
  ops: { border: 'border-l-accent-amber', label: 'text-accent-amber' },
}

const OperatorHUD = () => {
  const now = new Date()
  const currentHour = now.getHours()
  const greeting =
    currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-default">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-accent-purple" />
          <span className="text-sm font-bold tracking-widest uppercase text-text-secondary">
            Operator HUD
          </span>
        </div>
        <span className="text-xs text-text-muted">
          {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Greeting */}
        <div className="text-sm text-text-secondary">
          {greeting}, <span className="text-text-primary font-bold">Operator</span>
        </div>

        {/* WHOOP Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold tracking-widest uppercase text-text-muted">
              WHOOP
            </span>
            <div className="flex-1 h-px bg-border-default" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {WHOOP_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border border-border-default rounded p-2 bg-bg-card"
              >
                <div className="text-xs text-text-muted mb-1">{metric.label}</div>
                <div className="flex items-baseline gap-1">
                  <span className={`text-lg font-bold ${STATUS_COLORS[metric.status]}`}>
                    {metric.value}
                  </span>
                  {metric.unit && (
                    <span className="text-xs text-text-muted">{metric.unit}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold tracking-widest uppercase text-text-muted">
              Today
            </span>
            <div className="flex-1 h-px bg-border-default" />
          </div>
          <div className="space-y-1.5">
            {CALENDAR_EVENTS.map((event) => {
              const styles = EVENT_TYPE_STYLES[event.type]
              return (
                <div
                  key={event.id}
                  className={`flex items-center gap-3 border-l-2 ${styles.border} pl-3 py-1.5 rounded-r hover:bg-bg-card-hover transition-colors`}
                >
                  <span className="text-xs text-text-muted shrink-0 w-10">
                    {event.time}
                  </span>
                  <span className="text-xs text-text-primary truncate">
                    {event.title}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OperatorHUD
