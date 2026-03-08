import CaydeTerminal from './components/CaydeTerminal'
import NorthStarScorecard from './components/NorthStarScorecard'
import OperatorHUD from './components/OperatorHUD'

const App = () => {
  return (
    <div className="h-screen flex flex-col bg-bg-primary">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-border-default bg-bg-secondary">
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold tracking-[0.3em] uppercase text-text-primary">
            Command Center
          </span>
          <span className="text-xs text-text-muted">v2</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse-glow" />
            <span className="text-xs text-text-muted">All systems operational</span>
          </div>
          <span className="text-xs text-text-muted">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </header>

      {/* Main Grid — 3 zones */}
      <main className="flex-1 grid grid-cols-[1fr_1fr_320px] min-h-0">
        {/* Zone 1: Cayde Terminal */}
        <section className="border-r border-border-default min-h-0 flex flex-col">
          <CaydeTerminal />
        </section>

        {/* Zone 2: NorthStar Scorecard */}
        <section className="border-r border-border-default min-h-0 flex flex-col">
          <NorthStarScorecard />
        </section>

        {/* Zone 3: Operator HUD */}
        <section className="min-h-0 flex flex-col">
          <OperatorHUD />
        </section>
      </main>
    </div>
  )
}

export default App
