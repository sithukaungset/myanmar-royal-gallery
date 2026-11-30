import { useState } from 'react'
import { RoyalHall } from './components/RoyalHall'
import { FigurePanel } from './components/FigurePanel'

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>('anawrahta')

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">မြန်မာ့တော်ဝင်ခန်းမ · Myanmar Royal Hall</p>
          <h1>Meet Myanmar’s kings, queens, heroes, and cartoon legends</h1>
          <p className="lede">
            Orbit the hall, click a figure—from Anawrahta to Bo Bo and Toot Pi—then read their story
            and talk with them.
          </p>
        </div>
        <div className="hero-actions">
          <span className="pill">Drag to orbit</span>
          <span className="pill">Scroll to zoom</span>
          <span className="pill">Click to converse</span>
        </div>
      </header>

      <main className="stage">
        <div className="canvas-wrap">
          <RoyalHall
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id || null)}
          />
        </div>
        <FigurePanel
          selectedId={selectedId}
          onSelect={setSelectedId}
          onClose={() => setSelectedId(null)}
        />
      </main>

      <footer className="footer">
        <p>
          Stylized educational and cartoon figures for storytelling. Notes are brief summaries for
          gallery visitors.
        </p>
      </footer>
    </div>
  )
}
