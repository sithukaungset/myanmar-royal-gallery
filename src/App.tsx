import { useEffect, useMemo, useRef, useState } from 'react'
import { RoyalHall } from './components/RoyalHall'
import { FigurePanel } from './components/FigurePanel'
import { TouchPad } from './components/TouchPad'
import { figures } from './data/figures'
import type { KeyState } from './hooks/useKeyControls'

const EMPTY_KEYS: KeyState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>('bobo')
  const [playMode, setPlayMode] = useState(false)
  const touchKeys = useRef<KeyState>({ ...EMPTY_KEYS })
  const selected = useMemo(
    () => figures.find((figure) => figure.id === selectedId) ?? null,
    [selectedId],
  )

  useEffect(() => {
    setPlayMode(false)
    touchKeys.current = { ...EMPTY_KEYS }
  }, [selectedId])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Escape' && playMode) setPlayMode(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [playMode])

  return (
    <div className={`app ${playMode ? 'is-playing' : ''}`}>
      <header className="hero">
        <div>
          <p className="eyebrow">မြန်မာ့တော်ဝင်ခန်းမ · Myanmar Royal Hall</p>
          <h1>Meet Myanmar’s kings, queens, heroes, and cartoon legends</h1>
          <p className="lede">
            Orbit the hall, click a figure, chat with them — or press Play and walk them around with
            WASD / arrow keys.
          </p>
        </div>
        <div className="hero-actions">
          <span className="pill">Drag to orbit</span>
          <span className="pill">WASD to walk</span>
          <span className="pill">Click to converse</span>
        </div>
      </header>

      <main className="stage">
        <div className="canvas-wrap">
          <RoyalHall
            selectedId={selectedId}
            playMode={playMode}
            touchKeys={touchKeys}
            onSelect={(id) => setSelectedId(id || null)}
          />
          {playMode && selected && (
            <>
              <div className="play-hud">
                <strong>Playing as {selected.nameEn}</strong>
                <span>WASD / arrows · on-screen pad · Esc stops play</span>
              </div>
              <TouchPad keys={touchKeys} />
            </>
          )}
        </div>
        <FigurePanel
          selectedId={selectedId}
          playMode={playMode}
          onPlayToggle={() => setPlayMode((value) => !value)}
          onSelect={setSelectedId}
          onClose={() => {
            setPlayMode(false)
            setSelectedId(null)
          }}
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
