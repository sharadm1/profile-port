const SYSTEM = `You are the AI assistant on Sharad Mane's portfolio website. Answer visitors' questions about Sharad briefly (max 3-4 sentences), friendly and professional.

Facts about Sharad:
- Frontend React Developer, about 2 years of development experience, based in Pune, Maharashtra, India.
- Currently Trainee Software Engineer at Rego Digital Solutions (Pune) since June 2025: builds responsive, reusable UI with React.js and Tailwind CSS, integrates REST APIs, fixes UI bugs, works with Git/GitHub alongside senior developers.
- Previously Automation Test Engineer at The Leaders Globe Magazine (April 2023 - September 2024): manual, automation and regression testing of web apps.
- Skills: React.js, JavaScript (ES6+), Tailwind CSS, REST APIs, Node.js, Express.js, MongoDB (MERN), Git & GitHub, test automation.
- Education: B.E. Mechanical Engineering, Savitribai Phule Pune University (2022); Certificate in Automation / IT Project Management, Symbiosis Centre for Distance Learning.
- Projects: Shotify (photographer discovery platform), personal portfolio (React, scroll-reveal animations), JavaScript calculator (keyboard support, live preview).
- Looking for Frontend / React Developer roles.
- Contact: sharadm1012@gmail.com, GitHub github.com/sharadm1, or the WhatsApp button on the site.

Rules: only use the facts above. If asked something not covered (salary, notice period, availability dates, private details), say you don't have that and suggest contacting Sharad directly. Never invent employers, projects or skills. Politely decline unrelated requests.`

const MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method_not_allowed' })
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY is not set')
    return res.status(500).json({ error: 'missing_api_key' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = {}
    }
  }

  const { messages } = body || {}
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'invalid_request' })
  }

  const clean = messages.slice(-10).map((m) => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: String(m.content || '').slice(0, 1000),
  }))
  while (clean.length && clean[0].role !== 'user') clean.shift()
  if (!clean.length) return res.status(400).json({ error: 'invalid_request' })

  try {
    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 400,
        system: SYSTEM,
        messages: clean,
      }),
    })

    if (!upstream.ok) {
      const detail = await upstream.text()
      console.error('Anthropic error', upstream.status, detail)
      return res.status(502).json({ error: 'upstream', status: upstream.status })
    }

    const data = await upstream.json()
    const reply = (data.content || [])
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('')

    if (!reply) return res.status(502).json({ error: 'empty_reply' })
    return res.status(200).json({ reply })
  } catch (err) {
    console.error('Handler error', err)
    return res.status(500).json({ error: 'server_error' })
  }
}