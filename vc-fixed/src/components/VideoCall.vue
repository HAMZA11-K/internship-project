<template>
  <div class="vc-call-overlay">
    <div class="vc-call-box">
      <div class="vc-call-videos">
        <div class="vc-call-no-cam" v-if="!hasRemote">
          <div class="nc-av">{{ contact ? contact.name[0].toUpperCase() : '?' }}</div>
          <span>Connecting…</span>
        </div>
        <video v-if="hasRemote" ref="remoteVideoEl" autoplay playsinline></video>
        <div class="vc-call-self">
          <video ref="selfVideoEl" autoplay playsinline muted></video>
        </div>
      </div>
      <div class="vc-call-footer">
        <div class="vc-call-info">
          <div class="vc-call-name">{{ contact?.name }}</div>
          <div class="vc-call-status">{{ statusText }}</div>
        </div>
        <div class="vc-call-timer">{{ timerDisplay }}</div>
        <div class="vc-call-controls">
          <button class="vc-call-btn" :class="{ muted: muted }" @click="toggleMute" :title="muted ? 'Unmute' : 'Mute'">{{ muted ? '🔇' : '🎤' }}</button>
          <button class="vc-call-btn" :class="{ 'cam-off': camOff }" @click="toggleCam" :title="camOff ? 'Turn on camera' : 'Turn off camera'">{{ camOff ? '📵' : '📷' }}</button>
          <button class="vc-call-end" @click="$emit('end', timerDisplay)" title="End call">📵</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({ contact: Object })
const emit = defineEmits(['end'])

const selfVideoEl  = ref(null)
const remoteVideoEl = ref(null)
const hasRemote    = ref(false)
const muted        = ref(false)
const camOff       = ref(false)
const statusText   = ref('Connecting…')
const timerDisplay = ref('0:00')

let localStream = null
let timerInt    = null
let seconds     = 0

onMounted(async () => {
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    if (selfVideoEl.value) selfVideoEl.value.srcObject = localStream
  } catch {
    statusText.value = 'Camera unavailable'
  }
  setTimeout(() => {
    statusText.value = 'Connected'
    timerInt = setInterval(() => {
      seconds++
      const m = Math.floor(seconds / 60)
      const s = seconds % 60
      timerDisplay.value = m + ':' + (s < 10 ? '0' : '') + s
    }, 1000)
  }, 1500)
})

onUnmounted(() => {
  if (localStream) localStream.getTracks().forEach(t => t.stop())
  clearInterval(timerInt)
})

function toggleMute() {
  muted.value = !muted.value
  if (localStream) localStream.getAudioTracks().forEach(t => t.enabled = !muted.value)
}
function toggleCam() {
  camOff.value = !camOff.value
  if (localStream) localStream.getVideoTracks().forEach(t => t.enabled = !camOff.value)
}
</script>

<style scoped>
.vc-call-overlay {
  position: fixed; inset: 0; z-index: 5000; background: #000d;
  display: flex; align-items: center; justify-content: center;
  backdrop-filter: blur(8px); animation: vcPop .25s ease;
}
.vc-call-box {
  width: 680px; max-width: 96vw;
  background: var(--bg2); border: 1px solid var(--border);
  border-radius: var(--radius); overflow: hidden;
  box-shadow: 0 40px 80px #000e, 0 0 0 1px #22c55e15;
  display: flex; flex-direction: column;
}
.vc-call-videos { position: relative; background: #000; width: 100%; padding-top: 56.25%; }
.vc-call-videos video { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; background: #000; }
.vc-call-self {
  position: absolute; bottom: 12px; right: 12px; width: 120px; height: 80px;
  border-radius: var(--radius-sm); overflow: hidden;
  border: 2px solid var(--green); box-shadow: 0 4px 16px #000a;
}
.vc-call-self video { width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); }
.vc-call-no-cam {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 12px;
  background: var(--bg3); color: var(--muted); font-size: 13px;
}
.vc-call-no-cam .nc-av {
  width: 72px; height: 72px; border-radius: 50%;
  background: var(--surface2); border: 2px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-head); font-weight: 700; font-size: 28px; color: var(--white);
}
.vc-call-footer {
  padding: 16px 20px; background: var(--surface);
  border-top: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.vc-call-info { flex: 1; }
.vc-call-name { font-family: var(--font-head); font-size: 15px; font-weight: 700; color: var(--white); }
.vc-call-status { font-size: 11px; color: var(--green); margin-top: 2px; font-weight: 500; }
.vc-call-timer { font-family: var(--font-head); font-size: 14px; color: var(--off-white); font-weight: 600; }
.vc-call-controls { display: flex; gap: 10px; }
.vc-call-btn {
  width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--border);
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  font-size: 17px; transition: .15s; background: var(--bg3); color: var(--white);
}
.vc-call-btn:hover { border-color: var(--green); background: var(--green-glow); color: var(--green); }
.vc-call-btn.muted { background: #3f1515; border-color: var(--red); color: #fca5a5; }
.vc-call-btn.cam-off { background: #3f1515; border-color: var(--red); color: #fca5a5; }
.vc-call-end {
  width: 52px; height: 52px; border-radius: 50%; border: none;
  background: var(--red); color: #fff; font-size: 20px;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  transition: .15s; box-shadow: 0 4px 16px #ef444450;
}
.vc-call-end:hover { background: #dc2626; transform: scale(1.05); }
</style>
