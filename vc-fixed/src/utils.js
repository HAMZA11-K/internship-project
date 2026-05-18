export const COUNTRIES = [
  {code:'RW',name:'Rwanda',flag:'🇷🇼',dial:'+250'},
  {code:'UG',name:'Uganda',flag:'🇺🇬',dial:'+256'},
  {code:'KE',name:'Kenya',flag:'🇰🇪',dial:'+254'},
  {code:'TZ',name:'Tanzania',flag:'🇹🇿',dial:'+255'},
  {code:'BI',name:'Burundi',flag:'🇧🇮',dial:'+257'},
  {code:'CD',name:'DR Congo',flag:'🇨🇩',dial:'+243'},
  {code:'NG',name:'Nigeria',flag:'🇳🇬',dial:'+234'},
  {code:'ZA',name:'South Africa',flag:'🇿🇦',dial:'+27'},
  {code:'ET',name:'Ethiopia',flag:'🇪🇹',dial:'+251'},
  {code:'GH',name:'Ghana',flag:'🇬🇭',dial:'+233'},
  {code:'CI',name:"Côte d'Ivoire",flag:'🇨🇮',dial:'+225'},
  {code:'CM',name:'Cameroon',flag:'🇨🇲',dial:'+237'},
  {code:'SN',name:'Senegal',flag:'🇸🇳',dial:'+221'},
  {code:'MA',name:'Morocco',flag:'🇲🇦',dial:'+212'},
  {code:'EG',name:'Egypt',flag:'🇪🇬',dial:'+20'},
  {code:'US',name:'United States',flag:'🇺🇸',dial:'+1'},
  {code:'GB',name:'United Kingdom',flag:'🇬🇧',dial:'+44'},
  {code:'FR',name:'France',flag:'🇫🇷',dial:'+33'},
  {code:'DE',name:'Germany',flag:'🇩🇪',dial:'+49'},
  {code:'IN',name:'India',flag:'🇮🇳',dial:'+91'},
  {code:'CN',name:'China',flag:'🇨🇳',dial:'+86'},
  {code:'JP',name:'Japan',flag:'🇯🇵',dial:'+81'},
  {code:'BR',name:'Brazil',flag:'🇧🇷',dial:'+55'},
  {code:'AU',name:'Australia',flag:'🇦🇺',dial:'+61'},
  {code:'CA',name:'Canada',flag:'🇨🇦',dial:'+1'},
  {code:'AE',name:'UAE',flag:'🇦🇪',dial:'+971'},
  {code:'SA',name:'Saudi Arabia',flag:'🇸🇦',dial:'+966'},
]

export const OFFLINE_REPLIES = [
  "Hey! I'm here 😊",
  "Got it! What's up?",
  "That's interesting, tell me more!",
  "Haha, totally agree 😄",
  "Sounds good to me!",
  "I'm listening… go on!",
  "Nice one! 👍",
  "Okay okay, I see what you mean.",
  "Really? That's wild!",
  "Ha, you always say that 😂",
  "True true. What do you think we should do?",
  "Noted! I'll get back to you on that.",
]

export function offlineReply() {
  return OFFLINE_REPLIES[Math.floor(Math.random() * OFFLINE_REPLIES.length)]
}

export function ld(k, d = null) {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d }
}

export function sv(k, v) {
  localStorage.setItem(k, JSON.stringify(v))
}

export function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function today() {
  return new Date().toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' })
}

export async function aiReply(contact, history) {
  const system = `You are ${contact.name}, a friendly everyday person chatting on VirtualChat messenger.
Your phone: ${contact.dial} ${contact.number}.
Reply in 1-2 short natural sentences. Be warm, curious, occasionally funny. No markdown, no formatting.`

  const msgs = history.slice(-12).map(m => ({
    role: m.from === 'me' ? 'user' : 'assistant',
    content: m.text
  }))

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 200,
      system,
      messages: msgs
    })
  })

  if (!r.ok) {
    const errBody = await r.json().catch(() => ({}))
    throw { type: 'api', status: r.status, message: errBody?.error?.message || `HTTP ${r.status}` }
  }

  const d = await r.json()
  return d.content?.[0]?.text || 'Hey! 😊'
}

export function genWaveform() {
  return Array.from({ length: 30 }, () => 4 + Math.floor(Math.random() * 20))
}
