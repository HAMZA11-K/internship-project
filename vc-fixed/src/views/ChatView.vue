<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import ChatApp  from '../components/ChatApp.vue'
import VideoCall from '../components/VideoCall.vue'
import { ld, sv, now, offlineReply, aiReply } from '../utils.js'

const router  = useRouter()
const me      = ref(ld('vc_me', null))
const isOnline = ref(navigator.onLine)
const errors   = ref([])
const toastMsg = ref('')
const showVideoCall = ref(false)
const videoContact  = ref(null)

// redirect niba utinjiye
onMounted(() => {
  if (!me.value) router.push('/login')
  window.addEventListener('online',  () => { isOnline.value = true })
  window.addEventListener('offline', () => {
    isOnline.value = false
    logError('offline', 'Network connection lost', 'Switched to offline mode.')
  })
})

function logError(type, message, detail = '') {
  errors.value.unshift({ type, message, detail, time: now() })
  if (errors.value.length > 50) errors.value.length = 50
}

function logout() {
  sv('vc_me', null)
  router.push('/login')
}

function showToast(msg) {
  toastMsg.value = msg
  setTimeout(() => toastMsg.value = '', 2800)
}

function startVideoCall(contact) {
  videoContact.value  = contact
  showVideoCall.value = true
}

function endVideoCall() {
  showVideoCall.value = false
  videoContact.value  = null
}
</script>

<template>
  <div style="flex:1;display:flex;flex-direction:column;overflow:hidden;">

    <ChatApp
      v-if="me"
      :me="me"
      :isOnline="isOnline"
      :errors="errors"
      @logout="logout"
      @toast="showToast"
      @startVideoCall="startVideoCall"
      @logError="logError"
    />

    <VideoCall
      v-if="showVideoCall && videoContact"
      :contact="videoContact"
      @end="endVideoCall"
    />

    <div v-if="toastMsg" class="vc-toast">{{ toastMsg }}</div>

  </div>
</template>

<style scoped>
.vc-toast {
  position: fixed; bottom: 24px; left: 50%;
  transform: translateX(-50%);
  background: #213021; color: #f0faf0;
  padding: 10px 20px; border: 1px solid #2a3d2a;
  border-radius: 20px; font-family: 'Space Grotesk', sans-serif;
  font-size: 13px; font-weight: 500;
  z-index: 9000; box-shadow: 0 8px 30px #000a;
  white-space: nowrap; pointer-events: none;
  animation: toastIn .25s ease;
}
@keyframes toastIn {
  from { opacity:0; transform: translate(-50%, 8px); }
  to   { opacity:1; transform: translate(-50%, 0);   }
}
</style>
