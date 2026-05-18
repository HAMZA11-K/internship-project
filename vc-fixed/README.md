# VirtualChat — Vue 3 + Vite

AI-powered messenger with video calls and voice notes.

## Project Structure

```
virtualchat-vue/
├── index.html               # HTML entry point
├── vite.config.js           # Vite + Vue plugin config
├── package.json
└── src/
    ├── main.js              # App mount
    ├── App.vue              # Root: auth/app routing, online detection, errors, toast
    ├── style.css            # Global CSS variables & base styles
    ├── utils.js             # Helpers: localStorage, AI reply, countries, etc.
    └── components/
        ├── AuthPage.vue     # Login & Register screens
        ├── ChatApp.vue      # Main chat UI (contacts, messages, voice notes)
        └── VideoCall.vue    # Video call overlay
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
# Output goes to /dist
```

## Features

- 🔐 Register / Login with local storage persistence
- 💬 AI-powered chat replies via Claude API
- 📹 Video call overlay with mute / camera controls
- 🎙 Voice note recording with waveform playback
- 📡 Offline mode with fallback replies
- ⚠ Error logging panel
- 🌍 27 country dial codes

## Notes

- The Claude API is called directly from the browser. For production, proxy requests through your own backend to keep your API key secure.
- Voice notes and video use `navigator.mediaDevices` — requires HTTPS or localhost.
