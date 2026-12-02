import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const GREETING =
  "Hi! I'm Sharad's AI assistant. Ask me about his skills, projects or experience."

const SUGGESTIONS = [
  'What does Sharad work with?',
  'Tell me about Shotify',
  'How can I contact him?',
]

const KNOWLEDGE = [
  {
    keys: ['contact', 'reach', 'email', 'hire', 'whatsapp', 'phone', 'connect'],
    answer:
      'You can email Sharad at sharadm1012@gmail.com, message him via the WhatsApp button on this site, or find him on LinkedIn and GitHub (github.com/sharadm1).',
  },
  {
    keys: ['shotify'],
    answer:
      'Shotify is a photographer discovery platform with location-based search, profile galleries and a responsive interface, built with React and Tailwind CSS.',
  },
  {
    keys: ['project', 'built', 'portfolio', 'calculator'],
    answer:
      "Sharad's projects: Shotify (photographer discovery platform), this React portfolio with scroll-reveal animations, and a JavaScript calculator with keyboard support and live expression preview.",
  },
  {
    keys: ['skill', 'tech', 'stack', 'work with', 'know', 'language'],
    answer:
      'Sharad works with React.js, JavaScript (ES6+), Tailwind CSS and REST API integration. He also knows the MERN stack (MongoDB, Express.js, Node.js), Git & GitHub, and test automation.',
  },
  {
    keys: ['experience', 'job', 'work', 'company', 'rego', 'current', 'years'],
    answer:
      'Sharad has about 2 years of experience. Since June 2025 he has been a Trainee Software Engineer at Rego Digital Solutions in Pune, building React and Tailwind UIs and integrating REST APIs. Before that he was an Automation Test Engineer at The Leaders Globe Magazine (2023-2024).',
  },
  {
    keys: ['education', 'degree', 'study', 'college', 'university', 'graduate'],
    answer:
      'Sharad holds a B.E. in Mechanical Engineering from Savitribai Phule Pune University (2022) and a certificate in Automation and IT Project Management from Symbiosis Centre for Distance Learning.',
  },
  {
    keys: ['where', 'location', 'based', 'pune', 'live'],
    answer: 'Sharad is based in Pune, Maharashtra, India.',
  },
  {
    keys: ['qa', 'test', 'automation', 'testing'],
    answer:
      'Before moving into frontend, Sharad worked as an Automation Test Engineer doing manual, automation and regression testing. That background helps him ship stable UI and catch edge cases early.',
  },
  {
    keys: ['hello', 'hi', 'hey', 'who'],
    answer:
      'Hi! Sharad Mane is a Frontend React Developer from Pune with about 2 years of experience. Ask me about his skills, projects, experience or how to contact him.',
  },
]

function localAnswer(question) {
  const q = question.toLowerCase()
  const hit = KNOWLEDGE.find((item) => item.keys.some((k) => q.includes(k)))
  return (
    hit?.answer ||
    "I can answer questions about Sharad's skills, projects, experience and education. For anything else, email him at sharadm1012@gmail.com."
  )
}

export default function AssistantChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: GREETING },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading, open])

  const send = async (text) => {
    const content = text.trim()
    if (!content || loading) return

    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })

      let data = null
      try {
        data = await res.json()
      } catch {
        /* non-JSON response */
      }

      if (!res.ok || !data?.reply) {
        console.error('Chat API failed:', res.status, data)
        throw new Error('api_failed')
      }

      setMessages([...next, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages([
        ...next,
        { role: 'assistant', content: localAnswer(content) },
      ])
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <>
      {open && (
        <section className="chat-panel" aria-label="AI assistant">
          <header className="chat-header">
            <div>
              <strong>AI Assistant</strong>
              <span>Ask about Sharad</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              ✕
            </button>
          </header>

          <div className="chat-messages" aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={`chat-msg chat-msg--${m.role}`}>
                {m.content}
              </p>
            ))}
            {loading && (
              <p className="chat-msg chat-msg--assistant chat-typing">
                <i /><i /><i />
              </p>
            )}
            {messages.length === 1 && !loading && (
              <div className="chat-suggestions">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              maxLength={300}
              aria-label="Your message"
            />
            <button type="submit" disabled={loading || !input.trim()}>
              ↗
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={open}
      >
        {open ? '✕' : 'AI'}
      </button>
    </>,
    document.body,
  )
}