import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { figures, replyForFigure, type Figure } from '../data/figures'

type ChatMessage = {
  id: string
  from: 'visitor' | 'figure'
  text: string
}

type Props = {
  selectedId: string | null
  playMode: boolean
  onPlayToggle: () => void
  onSelect: (id: string) => void
  onClose: () => void
}

export function FigurePanel({ selectedId, playMode, onPlayToggle, onSelect, onClose }: Props) {
  const figure = useMemo(
    () => figures.find((item) => item.id === selectedId) ?? null,
    [selectedId],
  )
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')

  useEffect(() => {
    if (!figure) {
      setMessages([])
      return
    }
    const greeting = figure.greetings[Math.floor(Math.random() * figure.greetings.length)]
    setMessages([
      {
        id: `${figure.id}-greet`,
        from: 'figure',
        text: greeting,
      },
    ])
    setDraft('')
  }, [figure])

  if (!figure) {
    return (
      <aside className="panel panel-idle">
        <p className="eyebrow">Royal Hall</p>
        <h2>Choose a figure</h2>
        <p className="lede">
          Click any 3D figure in the hall to open their story, then ask a question and hear a
          reply in character.
        </p>
        <ul className="roster">
          {figures.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => onSelect(item.id)}>
                <span className="roster-name">{item.nameEn}</span>
                <span className="roster-mm">{item.nameMm}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    )
  }

  const sendMessage = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    const visitorMessage: ChatMessage = {
      id: `${Date.now()}-visitor`,
      from: 'visitor',
      text,
    }
    const reply: ChatMessage = {
      id: `${Date.now()}-figure`,
      from: 'figure',
      text: replyForFigure(figure, text),
    }
    setMessages((current) => [...current, visitorMessage, reply])
    setDraft('')
  }

  return (
    <aside className="panel">
      <div className="panel-top">
        <div>
          <p className="eyebrow">{roleLabel(figure)}</p>
          <h2>
            {figure.nameEn}
            <span className="mm-name">{figure.nameMm}</span>
          </h2>
          <p className="title-line">{figure.titleEn}</p>
          <p className="title-mm">{figure.titleMm}</p>
          <p className="era">{figure.eraEn}</p>
        </div>
        <div className="panel-actions">
          <button
            type="button"
            className={playMode ? 'play-btn active' : 'play-btn'}
            onClick={onPlayToggle}
          >
            {playMode ? 'Stop play' : 'Play as character'}
          </button>
          <button type="button" className="ghost" onClick={onClose} aria-label="Close panel">
            Close
          </button>
        </div>
      </div>

      {playMode && (
        <p className="play-note">
          You are controlling {figure.nameEn}. Use <kbd>W</kbd>
          <kbd>A</kbd>
          <kbd>S</kbd>
          <kbd>D</kbd> or arrow keys. On phone, use the on-screen pad.
        </p>
      )}

      <section className="bio">
        <p>{figure.bioEn}</p>
        <p className="bio-mm">{figure.bioMm}</p>
      </section>

      <section className="chat">
        <div className="chat-log" aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={`bubble ${message.from}`}>
              <span className="bubble-label">
                {message.from === 'visitor' ? 'You' : figure.nameEn}
              </span>
              <p>{message.text}</p>
            </div>
          ))}
        </div>
        <form className="chat-form" onSubmit={sendMessage}>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={`Ask ${figure.nameEn} something…`}
            aria-label={`Message to ${figure.nameEn}`}
          />
          <button type="submit">Speak</button>
        </form>
        <p className="hint">
          Try: Buddhism, empire, exile, jungle, adventure, Panglong, Mandalay…
        </p>
      </section>
    </aside>
  )
}

function roleLabel(figure: Figure): string {
  switch (figure.role) {
    case 'king':
      return 'King of Myanmar history'
    case 'queen':
      return 'Queen of Myanmar history'
    case 'hero':
      return 'National figure'
    case 'scholar':
      return 'World figure from Myanmar'
    case 'cartoon':
      return 'Famous Myanmar cartoon'
  }
}
