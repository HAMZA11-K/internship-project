<template>
  <div class="vc-app" :style="!isOnline ? 'padding-top:38px' : ''">

    <!-- LEFT PANEL -->
    <div class="vc-left">
      <div class="vc-left-head">
        <div class="vc-left-top">
          <div class="vc-brand">Virtual<span>Chat</span></div>
          <div class="vc-left-actions">
            <button class="vc-icon-btn" @click="showAdd = true" title="New contact">＋</button>
          </div>
        </div>
        <div class="vc-search">
          <span class="vc-search-icon">⌕</span>
          <input v-model="q" placeholder="Search chats…"/>
        </div>
      </div>

      <div class="vc-contacts">
        <div v-if="filteredC.length === 0" class="vc-empty-contacts">
          <div class="ec-icon">💬</div>
          No contacts yet.<br/>
          Tap <b>＋</b> to add someone.
        </div>
        <div
          v-for="(c, i) in filteredC" :key="c.id"
          class="vc-contact"
          :class="{ active: active && active.id === c.id }"
          @click="openChat(c)"
        >
          <div class="vc-contact-av" :class="'av-c' + (i % 5)">
            <img v-if="c.avatarUrl" :src="c.avatarUrl" alt=""/>
            <span v-else>{{ c.name[0].toUpperCase() }}</span>
            <div class="av-online"></div>
          </div>
          <div class="vc-contact-info">
            <div class="vc-contact-name">{{ c.name }}</div>
            <div class="vc-contact-prev">{{ c.lastMsg || c.dial + ' ' + c.number }}</div>
          </div>
          <div class="vc-contact-right">
            <span class="vc-contact-time">{{ c.lastTime }}</span>
            <span v-if="c.unread" class="vc-badge">{{ c.unread }}</span>
          </div>
        </div>
      </div>

      <div class="vc-self-strip" @click="infoPanelTarget = 'self'; showInfo = !showInfo">
        <div class="vc-self-av av-c2">
          <img v-if="me.avatarUrl" :src="me.avatarUrl" alt=""/>
          <span v-else>{{ me.name[0].toUpperCase() }}</span>
        </div>
        <div class="vc-self-info">
          <div class="vc-self-name">{{ me.name }}</div>
          <div class="vc-self-status" :class="isOnline ? 'online' : 'offline'">
            {{ isOnline ? '● Online' : '● Offline' }}
          </div>
        </div>
        <span style="font-size:14px;color:var(--muted);">⚙</span>
      </div>
    </div>

    <!-- CHAT PANEL -->
    <div class="vc-chat">
      <div v-if="!active" class="vc-chat-empty" style="flex:1;display:flex;">
        <div class="vc-chat-empty-art">💬</div>
        <h3>Pick a conversation</h3>
        <p>Select a contact on the left to start chatting</p>
      </div>

      <template v-else>
        <div class="vc-chat-head">
          <div class="vc-chat-head-av av-c0">
            <img v-if="active.avatarUrl" :src="active.avatarUrl" alt=""/>
            <span v-else>{{ active.name[0].toUpperCase() }}</span>
          </div>
          <div class="vc-chat-head-info">
            <div class="vc-chat-head-name">{{ active.name }}</div>
            <div class="vc-chat-head-sub">{{ isOnline ? 'Active now' : 'Offline mode' }} · {{ active.dial }} {{ active.number }}</div>
          </div>
          <div class="vc-head-acts">
            <button class="vc-icon-btn" @click="callActive = true" title="Video call">📹</button>
            <button class="vc-icon-btn" @click="infoPanelTarget = 'contact'; showInfo = !showInfo" title="Contact info">ⓘ</button>
          </div>
        </div>

        <div class="vc-msgs" ref="msgsEl">
          <div class="vc-date-sep">Today</div>
          <template v-for="(m, i) in activeMsgs" :key="i">
            <div class="vc-msg" :class="m.from === 'me' ? 'out' : 'in'">
              <div class="vc-bubble">
                <template v-if="m.voiceNote">
                  <div class="vc-voice-note">
                    <button class="vc-vn-play" @click="playVoiceNote(m)">{{ vnPlaying === m ? '⏹' : '▶' }}</button>
                    <div class="vc-vn-waveform">
                      <div v-for="(h, bi) in m.waveform" :key="bi" class="vc-vn-bar" :style="{ height: h + 'px' }"></div>
                    </div>
                    <span class="vc-vn-dur">{{ m.duration }}</span>
                  </div>
                </template>
                <template v-else>{{ m.text }}</template>
              </div>
              <div class="vc-msg-time">{{ m.time }}</div>
              <div v-if="m.offline" class="vc-msg-error">⚡ Offline reply</div>
            </div>
          </template>
          <div v-if="typing" class="vc-typing">
            <div class="vc-typing-dot"></div>
            <div class="vc-typing-dot"></div>
            <div class="vc-typing-dot"></div>
          </div>
        </div>

        <div v-if="!isOnline" class="offline-input-hint">
          📡 Offline — messages save locally. AI replies use offline mode.
        </div>
        <div class="vc-input-wrap">
          <button class="vc-voice-btn" :class="{ recording: isRecording }" @click="toggleRecord" :title="isRecording ? 'Stop recording' : 'Record voice note'">
            {{ isRecording ? '⏹' : '🎙' }}
          </button>
          <textarea
            class="vc-msg-input"
            v-model="draft"
            placeholder="Type a message…"
            rows="1"
            @keydown.enter.exact.prevent="sendMsg"
            @input="resize"
            ref="inputEl"
          ></textarea>
          <button class="vc-send" @click="sendMsg" :disabled="!draft.trim() || typing">➤</button>
        </div>
      </template>
    </div>

    <!-- INFO PANEL -->
    <div v-if="showInfo" class="vc-info">
      <template v-if="infoPanelTarget === 'contact' && active">
        <div class="vc-info-av av-c0">
          <img v-if="active.avatarUrl" :src="active.avatarUrl" alt=""/>
          <span v-else>{{ active.name[0].toUpperCase() }}</span>
        </div>
        <div class="vc-info-name">{{ active.name }}</div>
        <div class="vc-info-num">{{ active.dial }} {{ active.number }}</div>
        <div class="vc-info-bio">{{ active.bio || 'No bio available.' }}</div>
        <span class="vc-tag">✓ VirtualChat User</span>
        <div class="vc-info-divider"></div>
        <div class="vc-info-row"><span>Messages</span><span>{{ (activeMsgs || []).length }}</span></div>
        <div class="vc-info-row"><span>Status</span><span style="color:var(--green)">Online</span></div>
        <div class="vc-info-divider"></div>
        <button class="vc-btn vc-btn-danger" style="font-size:12px;padding:9px" @click="removeContact(active)">Remove Contact</button>
      </template>
      <template v-else>
        <div class="vc-info-av av-c2">
          <img v-if="me.avatarUrl" :src="me.avatarUrl" alt=""/>
          <span v-else>{{ me.name[0].toUpperCase() }}</span>
        </div>
        <div class="vc-info-name">{{ me.name }}</div>
        <div class="vc-info-num">{{ me.code }} {{ me.phone }}</div>
        <div class="vc-info-bio">{{ me.bio || 'No bio set.' }}</div>
        <span class="vc-tag">Member since {{ me.joinDate }}</span>
        <div class="vc-info-divider"></div>
        <div class="vc-info-row"><span>Contacts</span><span>{{ contacts.length }}</span></div>
        <div class="vc-info-row"><span>Connection</span><span :style="isOnline ? 'color:var(--green)' : 'color:var(--red)'">{{ isOnline ? 'Online' : 'Offline' }}</span></div>
        <div class="vc-info-row"><span>Errors logged</span><span style="color:#f87171">{{ errors.length }}</span></div>
        <div class="vc-info-divider"></div>
        <button class="vc-btn vc-btn-ghost" @click="$emit('logout')">Sign Out</button>
      </template>
    </div>

    <!-- ADD CONTACT MODAL -->
    <div v-if="showAdd" class="vc-modal-overlay" @click.self="showAdd = false">
      <div class="vc-modal">
        <div class="vc-modal-title">New Contact</div>
        <div class="vc-modal-sub">Add someone to start a conversation</div>
        <div class="form-row">
          <label class="form-lbl">Name</label>
          <input v-model="nc.name" class="vc-input" placeholder="Contact name" @keyup.enter="addContact"/>
          <div v-if="ncErr.name" class="err-msg">⚠ {{ ncErr.name }}</div>
        </div>
        <div class="form-row">
          <label class="form-lbl">Phone Number</label>
          <div class="phone-row">
            <div class="ccode-sel">
              <select v-model="nc.dial">
                <option v-for="c in countries" :key="c.code" :value="c.dial">{{ c.flag }} {{ c.name }} {{ c.dial }}</option>
              </select>
            </div>
            <input v-model="nc.number" class="vc-input" placeholder="78 123 4567" @keyup.enter="addContact"/>
          </div>
          <div v-if="ncErr.number" class="err-msg">⚠ {{ ncErr.number }}</div>
        </div>
        <div class="vc-modal-acts">
          <button class="vc-btn vc-btn-ghost" @click="showAdd = false">Cancel</button>
          <button class="vc-btn vc-btn-primary" @click="addContact">Add Contact</button>
        </div>
      </div>
    </div>

    <!-- VIDEO CALL -->
    <VideoCall v-if="callActive" :contact="active" @end="onCallEnd"/>
  </div>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted, onUnmounted } from 'vue'
import VideoCall from './VideoCall.vue'
import { COUNTRIES, ld, sv, now, offlineReply, aiReply, genWaveform } from '../utils.js'

const props = defineProps({ me: Object, isOnline: Boolean, errors: Array })
const emit  = defineEmits(['logout', 'toast'])

const countries = COUNTRIES
const contacts  = ref(ld('vc_c_' + props.me.id, []))
const msgs      = ref(ld('vc_m_' + props.me.id, {}))
const active    = ref(null)

const activeMsgs = computed(() => active.value ? (msgs.value[active.value.id] || []) : [])

const q = ref('')
const filteredC = computed(() => {
  const s = q.value.toLowerCase()
  return s ? contacts.value.filter(c => c.name.toLowerCase().includes(s) || c.number.includes(s)) : contacts.value
})

const showAdd        = ref(false)
const showInfo       = ref(false)
const infoPanelTarget = ref('contact')
const nc    = reactive({ name: '', number: '', dial: '+250' })
const ncErr = reactive({ name: '', number: '' })
const draft   = ref('')
const typing  = ref(false)
const msgsEl  = ref(null)
const inputEl = ref(null)

// Video call
const callActive = ref(false)

// Voice note
const isRecording = ref(false)
const vnPlaying   = ref(null)
let   mediaRecorder = null
let   recChunks     = []
let   recStartTime  = 0

function saveC() { sv('vc_c_' + props.me.id, contacts.value) }
function saveM() { sv('vc_m_' + props.me.id, msgs.value) }
function scrollDown() { if (msgsEl.value) msgsEl.value.scrollTop = msgsEl.value.scrollHeight }

function openChat(c) {
  active.value = c; c.unread = 0
  nextTick(() => { scrollDown(); inputEl.value?.focus() })
}

function addContact() {
  ncErr.name = ''; ncErr.number = ''
  let ok = true
  if (!nc.name.trim())   { ncErr.name = 'Name required'; ok = false }
  if (!nc.number.trim()) { ncErr.number = 'Number required'; ok = false }
  if (!ok) return
  const c = { id: Date.now().toString(), name: nc.name.trim(), number: nc.number.trim(), dial: nc.dial, bio: 'Hey! I use VirtualChat.', avatarUrl: '', lastMsg: '', lastTime: '', unread: 0 }
  contacts.value.push(c)
  msgs.value[c.id] = []
  saveC(); saveM()
  nc.name = ''; nc.number = ''; nc.dial = '+250'
  showAdd.value = false
  emit('toast', c.name + ' added!')
  openChat(c)
}

function removeContact(c) {
  contacts.value = contacts.value.filter(x => x.id !== c.id)
  delete msgs.value[c.id]
  active.value = null; showInfo.value = false
  saveC(); saveM()
  emit('toast', 'Contact removed')
}

async function sendMsg() {
  const text = draft.value.trim()
  if (!text || typing.value) return
  draft.value = ''
  if (inputEl.value) inputEl.value.style.height = 'auto'
  const cid = active.value.id
  if (!msgs.value[cid]) msgs.value[cid] = []
  msgs.value[cid].push({ from: 'me', text, time: now() })
  active.value.lastMsg = text; active.value.lastTime = now()
  saveC(); saveM()
  await nextTick(); scrollDown()
  typing.value = true
  await nextTick(); scrollDown()

  if (!props.isOnline) {
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800))
    typing.value = false
    const reply = offlineReply()
    msgs.value[cid].push({ from: 'them', text: reply, time: now(), offline: true })
    active.value.lastMsg = reply; active.value.lastTime = now()
    saveC(); saveM(); await nextTick(); scrollDown(); return
  }
  try {
    const reply = await aiReply(active.value, msgs.value[cid])
    typing.value = false
    msgs.value[cid].push({ from: 'them', text: reply, time: now() })
    active.value.lastMsg = reply; active.value.lastTime = now()
    saveC(); saveM()
  } catch {
    typing.value = false
    const fbReply = offlineReply()
    msgs.value[cid].push({ from: 'them', text: fbReply, time: now(), offline: true })
    active.value.lastMsg = fbReply; active.value.lastTime = now()
    saveC(); saveM()
    emit('toast', '⚠ AI unavailable — using fallback reply')
  }
  await nextTick(); scrollDown()
}

function resize(e) {
  const el = e.target; el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 110) + 'px'
}

function onCallEnd(duration) {
  callActive.value = false
  emit('toast', 'Call ended · ' + duration)
}

async function toggleRecord() {
  if (isRecording.value) {
    mediaRecorder && mediaRecorder.stop()
    isRecording.value = false
  } else {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      recChunks = []; recStartTime = Date.now()
      mediaRecorder = new MediaRecorder(stream)
      mediaRecorder.ondataavailable = e => recChunks.push(e.data)
      mediaRecorder.onstop = () => {
        const blob = new Blob(recChunks, { type: 'audio/webm' })
        const url = URL.createObjectURL(blob)
        const dur = ((Date.now() - recStartTime) / 1000)
        const durStr = Math.floor(dur / 60) + ':' + (dur % 60 < 10 ? '0' : '') + Math.floor(dur % 60)
        const cid = active.value.id
        if (!msgs.value[cid]) msgs.value[cid] = []
        msgs.value[cid].push({ from: 'me', voiceNote: true, audioUrl: url, duration: durStr, waveform: genWaveform(), time: now() })
        active.value.lastMsg = '🎙 Voice note'; active.value.lastTime = now()
        saveC(); saveM(); nextTick(scrollDown)
        stream.getTracks().forEach(t => t.stop())
      }
      mediaRecorder.start()
      isRecording.value = true
      emit('toast', '🔴 Recording… tap again to send')
    } catch {
      emit('toast', '⚠ Microphone access denied')
    }
  }
}

function playVoiceNote(m) {
  if (vnPlaying.value === m) { vnPlaying.value = null; return }
  vnPlaying.value = m
  const audio = new Audio(m.audioUrl)
  audio.play()
  audio.onended = () => { if (vnPlaying.value === m) vnPlaying.value = null }
}
</script>

<style scoped>
.vc-app { display: flex; height: 100vh; overflow: hidden; background: var(--bg); }

/* LEFT */
.vc-left { width: 300px; flex-shrink: 0; background: var(--surface); border-right: 1px solid var(--border); display: flex; flex-direction: column; }
.vc-left-head { padding: 16px 16px 12px; border-bottom: 1px solid var(--border); background: var(--surface); }
.vc-left-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.vc-brand { font-family: var(--font-head); font-size: 17px; font-weight: 700; color: var(--white); }
.vc-brand span { color: var(--green); text-shadow: 0 0 12px #22c55e40; }
.vc-left-actions { display: flex; gap: 6px; }
.vc-icon-btn { width: 34px; height: 34px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg2); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; transition: .15s; color: var(--muted); }
.vc-icon-btn:hover { border-color: var(--green); color: var(--green); background: var(--green-glow); }
.vc-search { display: flex; align-items: center; gap: 8px; background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 8px 12px; transition: .2s; }
.vc-search:focus-within { border-color: var(--green); box-shadow: 0 0 0 3px var(--green-glow); }
.vc-search input { background: none; border: none; outline: none; font-family: var(--font-body); font-size: 13px; color: var(--white); flex: 1; }
.vc-search input::placeholder { color: var(--muted); }
.vc-search-icon { font-size: 13px; color: var(--muted); }
.vc-contacts { flex: 1; overflow-y: auto; padding: 8px; }
.vc-empty-contacts { padding: 40px 16px; text-align: center; color: var(--muted); font-size: 13px; line-height: 1.8; }
.vc-empty-contacts .ec-icon { width: 64px; height: 64px; margin: 0 auto 16px; background: var(--bg3); border: 1px solid var(--border); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; }
.vc-empty-contacts b { color: var(--green); }
.vc-contact { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: var(--radius-sm); cursor: pointer; border: 1px solid transparent; transition: .15s; margin-bottom: 3px; }
.vc-contact:hover { background: var(--bg3); border-color: var(--border); }
.vc-contact.active { background: var(--green-muted); border-color: var(--green-dim); box-shadow: 0 0 0 1px #22c55e20; }
.vc-contact-av { width: 42px; height: 42px; border-radius: var(--radius-sm); border: 1px solid var(--border); overflow: hidden; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-weight: 700; font-size: 16px; position: relative; }
.vc-contact-av img { width: 100%; height: 100%; object-fit: cover; }
.vc-contact-av .av-online { position: absolute; bottom: -2px; right: -2px; width: 10px; height: 10px; background: var(--green); border: 2px solid var(--surface); border-radius: 50%; }
.vc-contact.active .vc-contact-av .av-online { border-color: var(--green-muted); }
.vc-contact-info { flex: 1; min-width: 0; }
.vc-contact-name { font-family: var(--font-head); font-size: 13px; font-weight: 600; color: var(--white); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.vc-contact-prev { font-size: 11px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px; }
.vc-contact-right { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0; }
.vc-contact-time { font-size: 10px; color: var(--muted); }
.vc-badge { background: var(--green); color: var(--bg); font-size: 9px; font-weight: 700; font-family: var(--font-head); padding: 1px 6px; border-radius: 20px; }
.vc-self-strip { padding: 12px 16px; border-top: 1px solid var(--border); display: flex; align-items: center; gap: 10px; cursor: pointer; background: var(--bg2); transition: .15s; }
.vc-self-strip:hover { background: var(--bg3); }
.vc-self-av { width: 36px; height: 36px; border-radius: var(--radius-sm); border: 1px solid var(--border); overflow: hidden; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-weight: 700; font-size: 14px; }
.vc-self-av img { width: 100%; height: 100%; object-fit: cover; }
.vc-self-info { flex: 1; min-width: 0; }
.vc-self-name { font-family: var(--font-head); font-size: 12px; font-weight: 600; color: var(--white); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.vc-self-status { font-size: 10px; font-weight: 500; }
.vc-self-status.online { color: var(--green); }
.vc-self-status.offline { color: var(--red); }

/* CHAT */
.vc-chat { flex: 1; display: flex; flex-direction: column; min-width: 0; background: var(--bg); }
.vc-chat-empty { flex: 1; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 16px; }
.vc-chat-empty-art { width: 100px; height: 100px; background: var(--surface); border: 1px solid var(--border); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 44px; box-shadow: 0 0 40px #22c55e15; }
.vc-chat-empty h3 { font-family: var(--font-head); font-size: 20px; color: var(--white); font-weight: 600; }
.vc-chat-empty p { font-size: 13px; color: var(--muted); }
.vc-chat-head { padding: 12px 20px; border-bottom: 1px solid var(--border); background: var(--surface); display: flex; align-items: center; gap: 12px; }
.vc-chat-head-av { width: 40px; height: 40px; border-radius: var(--radius-sm); border: 1px solid var(--border); overflow: hidden; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-weight: 700; font-size: 16px; }
.vc-chat-head-av img { width: 100%; height: 100%; object-fit: cover; }
.vc-chat-head-info { flex: 1; }
.vc-chat-head-name { font-family: var(--font-head); font-size: 15px; font-weight: 700; color: var(--white); }
.vc-chat-head-sub { font-size: 11px; color: var(--green); font-weight: 500; margin-top: 1px; }
.vc-head-acts { display: flex; gap: 6px; }
.vc-msgs { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 8px; }
.vc-date-sep { text-align: center; font-size: 10px; color: var(--muted); margin: 8px 0; font-family: var(--font-head); font-weight: 500; letter-spacing: .5px; display: flex; align-items: center; gap: 10px; }
.vc-date-sep::before,.vc-date-sep::after { content: ''; flex: 1; height: 1px; background: var(--border); }
.vc-msg { display: flex; flex-direction: column; max-width: 68%; }
.vc-msg.out { align-self: flex-end; align-items: flex-end; }
.vc-msg.in { align-self: flex-start; align-items: flex-start; }
.vc-bubble { padding: 10px 14px; font-size: 14px; line-height: 1.55; word-break: break-word; position: relative; }
.vc-msg.out .vc-bubble { background: linear-gradient(135deg,var(--green-dim),var(--green-muted)); color: var(--white); border-radius: 16px 16px 4px 16px; border: 1px solid var(--green-muted); }
.vc-msg.in .vc-bubble { background: var(--surface); color: var(--white); border-radius: 16px 16px 16px 4px; border: 1px solid var(--border); }
.vc-msg-time { font-size: 10px; color: var(--muted); margin-top: 4px; padding: 0 2px; }
.vc-msg-error { font-size: 10px; color: #f87171; margin-top: 2px; padding: 0 2px; font-style: italic; }
.vc-typing { align-self: flex-start; background: var(--surface); border: 1px solid var(--border); border-radius: 16px 16px 16px 4px; padding: 12px 16px; display: flex; gap: 4px; align-items: center; }
.vc-typing-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); animation: tdot 1.2s infinite; }
.vc-typing-dot:nth-child(2) { animation-delay: .2s; opacity: .7; }
.vc-typing-dot:nth-child(3) { animation-delay: .4s; opacity: .4; }
.vc-input-wrap { padding: 12px 16px; border-top: 1px solid var(--border); background: var(--surface); display: flex; align-items: flex-end; gap: 8px; }
.vc-msg-input { flex: 1; background: var(--bg2); border: 1px solid var(--border); border-radius: 20px; padding: 10px 16px; color: var(--white); font-family: var(--font-body); font-size: 14px; outline: none; resize: none; max-height: 110px; line-height: 1.5; transition: .2s; overflow-y: auto; }
.vc-msg-input:focus { border-color: var(--green); box-shadow: 0 0 0 3px var(--green-glow); }
.vc-msg-input::placeholder { color: var(--muted); }
.vc-msg-input:disabled { opacity: .5; cursor: not-allowed; }
.vc-send { width: 44px; height: 44px; border: none; border-radius: 50%; background: linear-gradient(135deg,var(--green),var(--green-dim)); color: var(--bg); font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: .2s; box-shadow: 0 4px 14px #22c55e30; }
.vc-send:hover { transform: translateY(-1px); box-shadow: 0 6px 20px #22c55e40; }
.vc-send:active { transform: translateY(1px); }
.vc-send:disabled { opacity: .3; cursor: not-allowed; transform: none; box-shadow: none; }
.offline-input-hint { padding: 8px 16px; font-size: 11px; color: var(--muted); background: #1a0808; border-top: 1px solid #3f1515; text-align: center; font-family: var(--font-head); }

/* VOICE NOTE */
.vc-voice-btn { width: 44px; height: 44px; border: 1px solid var(--border); border-radius: 50%; background: var(--bg2); color: var(--muted); font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: .2s; }
.vc-voice-btn:hover { border-color: var(--green); color: var(--green); background: var(--green-glow); }
.vc-voice-btn.recording { background: var(--red-dim); border-color: var(--red); color: #fca5a5; animation: recPulse .8s infinite alternate; }
.vc-voice-note { display: flex; align-items: center; gap: 10px; padding: 10px 14px; background: inherit; min-width: 200px; }
.vc-vn-play { width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 13px; transition: .15s; }
.vc-msg.out .vc-vn-play { background: var(--green); color: var(--bg); }
.vc-msg.in .vc-vn-play { background: var(--surface2); color: var(--green); border: 1px solid var(--border); }
.vc-vn-play:hover { transform: scale(1.1); }
.vc-vn-waveform { flex: 1; display: flex; align-items: center; gap: 2px; height: 28px; }
.vc-vn-bar { width: 3px; border-radius: 2px; background: currentColor; opacity: .6; }
.vc-msg.out .vc-vn-bar { color: var(--green); }
.vc-msg.in .vc-vn-bar { color: var(--muted); }
.vc-vn-dur { font-size: 10px; font-family: var(--font-head); opacity: .7; flex-shrink: 0; }

/* INFO PANEL */
.vc-info { width: 260px; flex-shrink: 0; background: var(--surface); border-left: 1px solid var(--border); display: flex; flex-direction: column; padding: 24px 18px; overflow-y: auto; }
.vc-info-av { width: 76px; height: 76px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-weight: 700; font-size: 26px; overflow: hidden; margin-bottom: 14px; border: 1px solid var(--border); }
.vc-info-av img { width: 100%; height: 100%; object-fit: cover; }
.vc-info-name { font-family: var(--font-head); font-size: 17px; font-weight: 700; margin-bottom: 2px; color: var(--white); }
.vc-info-num { font-size: 12px; color: var(--muted); margin-bottom: 10px; }
.vc-info-bio { font-size: 13px; line-height: 1.6; color: var(--off-white); background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px; margin-bottom: 14px; }
.vc-info-divider { height: 1px; background: var(--border); margin: 14px 0; }
.vc-info-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 12px; }
.vc-info-row span:first-child { color: var(--muted); }
.vc-info-row span:last-child { font-family: var(--font-head); font-weight: 600; color: var(--white); }
.vc-tag { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border: 1px solid var(--green-muted); border-radius: 4px; font-family: var(--font-head); font-size: 10px; font-weight: 600; background: #0f2d1a; color: var(--green); margin-bottom: 14px; letter-spacing: .3px; }

/* MODAL */
.vc-modal-overlay { position: fixed; inset: 0; background: #00000090; z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
.vc-modal { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 28px; width: 100%; max-width: 400px; box-shadow: 0 40px 80px #000c, 0 0 40px #22c55e10; animation: vcPop .2s ease; }
.vc-modal-title { font-family: var(--font-head); font-size: 19px; font-weight: 700; margin-bottom: 4px; color: var(--white); }
.vc-modal-sub { font-size: 13px; color: var(--muted); margin-bottom: 20px; }
.vc-modal-acts { display: flex; gap: 10px; margin-top: 18px; }
.vc-modal-acts .vc-btn { padding: 11px; }
.form-row { margin-bottom: 14px; }
.form-lbl { font-family: var(--font-head); font-size: 11px; font-weight: 600; letter-spacing: .6px; text-transform: uppercase; margin-bottom: 6px; display: block; color: var(--muted); }
.vc-input { width: 100%; background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--white); font-family: var(--font-body); font-size: 14px; padding: 10px 13px; outline: none; transition: .2s; }
.vc-input:focus { border-color: var(--green); box-shadow: 0 0 0 3px var(--green-glow); }
.vc-input::placeholder { color: var(--muted); }
.phone-row { display: flex; gap: 8px; }
.ccode-sel { width: 140px; flex-shrink: 0; }
.ccode-sel select { width: 100%; height: 44px; background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--white); font-family: var(--font-body); font-size: 12px; padding: 0 10px; outline: none; cursor: pointer; }
.err-msg { font-size: 11px; color: #f87171; margin-top: 5px; font-weight: 500; }
.vc-btn { width: 100%; padding: 11px 20px; border: 1px solid transparent; border-radius: var(--radius-sm); font-family: var(--font-head); font-size: 13px; font-weight: 700; cursor: pointer; transition: .2s; }
.vc-btn-primary { background: var(--green); color: var(--bg); box-shadow: 0 4px 20px #22c55e25; }
.vc-btn-primary:hover { background: #16d45d; }
.vc-btn-ghost { background: transparent; color: var(--muted); border-color: var(--border); }
.vc-btn-ghost:hover { border-color: var(--green); color: var(--green); }
.vc-btn-danger { background: #991b1b; color: #fca5a5; border-color: #7f1d1d; }
.vc-btn-danger:hover { background: var(--red); color: #fff; }
</style>
