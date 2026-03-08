interface KPI {
  id: string
  label: string
  value: string
  change: number
  unit: string
  target: string
  status: 'on-track' | 'at-risk' | 'behind'
}

const STATUS_STYLES: Record<KPI['status'], { dot: string; text: string }> = {
  'on-track': { dot: 'bg-accent-green', text: 'text-accent-green' },
  'at-risk': { dot: 'bg-accent-amber', text: 'text-accent-amber' },
  'behind': { dot: 'bg-accent-red', text: 'text-accent-red' },
}

const MOCK_KPIS: KPI[] = [
  { id: '1', label: 'RevPAR', value: '€142.80', change: 3.2, unit: '/night', target: '€150', status: 'on-track' },
  { id: '2', label: 'Occupancy', value: '87.3%', change: 1.8, unit: '', target: '90%', status: 'at-risk' },
  { id: '3', label: 'Avg Response', value: '4.2m', change: -12.5, unit: '', target: '<5m', status: 'on-track' },
  { id: '4', label: 'Guest Rating', value: '4.81', change: 0.3, unit: '/5', target: '4.8', status: 'on-track' },
  { id: '5', label: 'Tickets Open', value: '7', change: 40, unit: '', target: '<5', status: 'behind' },
  { id: '6', label: 'Task Completion', value: '94.1%', change: 2.1, unit: '', target: '95%', status: 'at-risk' },
  { id: '7', label: 'AI Resolution', value: '68%', change: 8.4, unit: '', target: '75%', status: 'at-risk' },
  { id: '8', label: 'Revenue MTD', value: '€38.2K', change: 5.7, unit: '', target: '€42K', status: 'on-track' },
  { id: '9', label: 'NOI Margin', value: '41.2%', change: -1.3, unit: '', target: '45%', status: 'at-risk' },
]

const NorthStarScorecard = () => (
  <div className="flex flex-col h-full">
    {/* Header */}
    <div className="flex items-center justify-between px-4 py-3 border-b border-border-default">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-accent-blue" />
        <span className="text-sm font-bold tracking-widest uppercase text-text-secondary">
          NorthStar Scorecard
        </span>
      </div>
      <span className="text-xs text-text-muted">March 2026</span>
    </div>

    {/* Grid */}
    <div className="flex-1 overflow-y-auto p-4">
      <div className="grid grid-cols-3 gap-3">
        {MOCK_KPIS.map((kpi) => {
          const { dot, text } = STATUS_STYLES[kpi.status]
          const isPositive = kpi.change >= 0

          return (
            <div
              key={kpi.id}
              className="border border-border-default rounded-lg p-3 bg-bg-card hover:bg-bg-card-hover transition-colors group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-text-muted uppercase tracking-wide">
                  {kpi.label}
                </span>
                <div className={`w-1.5 h-1.5 rounded-full ${dot}`} />
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-xl font-bold text-text-primary">
                  {kpi.value}
                </span>
                {kpi.unit && (
                  <span className="text-xs text-text-muted">{kpi.unit}</span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-medium ${
                    isPositive ? 'text-accent-green' : 'text-accent-red'
                  }`}
                >
                  {isPositive ? '+' : ''}{kpi.change}%
                </span>
                <span className={`text-xs ${text}`}>
                  tgt {kpi.target}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  </div>
)

export default NorthStarScorecard
