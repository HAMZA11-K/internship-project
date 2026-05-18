<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ld, sv, today } from '../utils.js'

const router = useRouter()
const lgn       = reactive({ phone:'', code:'+250', pass:'' })
const lgnErr    = ref('')
const foundUser = ref(null)

const COUNTRIES = [
  {code:'RW',name:'Rwanda',flag:'🇷🇼',dial:'+250'},{code:'UG',name:'Uganda',flag:'🇺🇬',dial:'+256'},
  {code:'KE',name:'Kenya',flag:'🇰🇪',dial:'+254'},{code:'TZ',name:'Tanzania',flag:'🇹🇿',dial:'+255'},
  {code:'NG',name:'Nigeria',flag:'🇳🇬',dial:'+234'},{code:'ZA',name:'South Africa',flag:'🇿🇦',dial:'+27'},
  {code:'US',name:'United States',flag:'🇺🇸',dial:'+1'},{code:'GB',name:'United Kingdom',flag:'🇬🇧',dial:'+44'},
  {code:'FR',name:'France',flag:'🇫🇷',dial:'+33'},{code:'DE',name:'Germany',flag:'🇩🇪',dial:'+49'},
  {code:'IN',name:'India',flag:'🇮🇳',dial:'+91'},{code:'AU',name:'Australia',flag:'🇦🇺',dial:'+61'},
]

function findUser() {
  foundUser.value = (ld('vc_users', [])).find(
    u => u.phone === lgn.phone.trim() && u.code === lgn.code
  ) || null
}

function doLogin() {
  lgnErr.value = ''
  const u = (ld('vc_users', [])).find(
    u => u.phone === lgn.phone.trim() && u.code === lgn.code && u.pass === lgn.pass
  )
  if (!u) { lgnErr.value = 'Wrong number or password'; return }
  sv('vc_me', u)
  router.push('/chat')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-shape auth-shape-1"></div>
    <div class="auth-shape auth-shape-2"></div>
    <div class="auth-grid">

      <!-- LEFT -->
      <div class="auth-left">
        <div class="auth-left-glow"></div>
        <div class="vc-logo">
          <div class="vc-logo-icon">💬</div>
          <div class="vc-logo-text">Virtual<em>Chat</em></div>
        </div>
        <div class="auth-left-tagline">
          <h2>Welcome<br/><em>back.</em></h2>
          <p>Sign in to continue your AI-powered conversations. Your messages are waiting.</p>
          <div class="auth-left-pills">
            <span class="auth-pill active">✓ Offline mode</span>
            <span class="auth-pill active">✓ Error tracking</span>
            <span class="auth-pill">AI responses</span>
            <span class="auth-pill">Local storage</span>
          </div>
        </div>
      </div>

      <!-- RIGHT -->
      <div class="auth-right">
        <h2 class="auth-form-title">Sign In</h2>
        <p class="auth-form-sub">Enter your phone number and password</p>

        <!-- Tab row -->
        <div class="auth-tab-row">
          <router-link to="/login"    class="auth-tab active">Sign In</router-link>
          <router-link to="/register" class="auth-tab">Sign Up</router-link>
        </div>

        <!-- Found user preview -->
        <div v-if="foundUser" class="found-user-box">
          <span style="font-size:20px;">👤</span>
          <div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;color:#f0faf0;">{{ foundUser.name }}</div>
            <div style="font-size:11px;color:#22c55e;">Account found ✓</div>
          </div>
        </div>
        <div v-else class="no-user-box">👤 Enter your number to find your account</div>

        <div class="form-row">
          <label class="form-lbl">PHONE NUMBER</label>
          <div class="phone-row">
            <div class="ccode-sel">
              <select v-model="lgn.code" @change="findUser">
                <option v-for="c in COUNTRIES" :key="c.code" :value="c.dial">{{ c.flag }} {{ c.name }} {{ c.dial }}</option>
              </select>
            </div>
            <input v-model="lgn.phone" class="vc-input" placeholder="78 123 4567" @input="findUser" @keyup.enter="doLogin"/>
          </div>
        </div>

        <div class="form-row">
          <label class="form-lbl">PASSWORD</label>
          <input v-model="lgn.pass" type="password" class="vc-input" placeholder="Your password" @keyup.enter="doLogin"/>
          <div v-if="lgnErr" class="err-msg">⚠ {{ lgnErr }}</div>
        </div>

        <button class="vc-btn-primary" @click="doLogin">Sign In →</button>

        <p class="auth-switch">
          No account? <router-link to="/register" class="auth-link">Sign up free</router-link>
          · <router-link to="/" class="auth-link">← Back to home</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0a0f0a;background-image:radial-gradient(ellipse at 15% 25%,#22c55e10 0%,transparent 50%),radial-gradient(ellipse at 85% 75%,#16a34a08 0%,transparent 50%);padding:20px;position:relative;overflow:hidden;}
.auth-page::before{content:'';position:absolute;inset:0;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.03'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");}
.auth-shape{position:absolute;border-radius:50%;pointer-events:none;}
.auth-shape-1{top:-100px;right:-100px;width:350px;height:350px;background:radial-gradient(circle,#22c55e08,transparent 70%);border:1px solid #22c55e15;}
.auth-shape-2{bottom:-150px;left:-150px;width:450px;height:450px;background:radial-gradient(circle,#16a34a06,transparent 70%);border:1px solid #16a34a10;}
.auth-grid{display:grid;grid-template-columns:1fr 1fr;width:100%;max-width:840px;background:#1a251a;border:1px solid #2a3d2a;border-radius:12px;overflow:hidden;position:relative;z-index:1;box-shadow:0 40px 80px #000c,0 0 0 1px #22c55e10;}
.auth-left{background:linear-gradient(135deg,#0d1f0d 0%,#132813 50%,#0a1a0a 100%);padding:48px 40px;display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid #2a3d2a;position:relative;overflow:hidden;}
.auth-left-glow{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:300px;height:300px;background:radial-gradient(circle,#22c55e12 0%,transparent 70%);pointer-events:none;}
.vc-logo{display:flex;align-items:center;gap:12px;position:relative;z-index:1;}
.vc-logo-icon{width:44px;height:44px;background:linear-gradient(135deg,#22c55e,#16a34a);border-radius:10px;border:1px solid #22c55e60;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 0 20px #22c55e30;}
.vc-logo-text{font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:700;color:#f0faf0;letter-spacing:-.3px;}
.vc-logo-text em{color:#22c55e;font-style:normal;}
.auth-left-tagline{position:relative;z-index:1;}
.auth-left-tagline h2{font-family:'Space Grotesk',sans-serif;font-size:30px;font-weight:700;color:#f0faf0;line-height:1.25;margin-bottom:12px;letter-spacing:-.5px;}
.auth-left-tagline h2 em{color:#22c55e;font-style:normal;text-shadow:0 0 20px #22c55e50;}
.auth-left-tagline p{font-size:13px;color:#5a7560;line-height:1.7;}
.auth-left-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px;}
.auth-pill{padding:5px 12px;border:1px solid #2a3d2a;border-radius:20px;font-size:11px;color:#5a7560;font-family:'Space Grotesk',sans-serif;background:#162016;}
.auth-pill.active{border-color:#0f4c22;color:#22c55e;background:#0f2d1a;}
.auth-right{padding:36px;background:#1a251a;overflow-y:auto;}
.auth-form-title{font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:700;color:#f0faf0;margin-bottom:4px;}
.auth-form-sub{font-size:13px;color:#5a7560;margin-bottom:20px;}
.auth-tab-row{display:flex;gap:0;margin-bottom:22px;background:#111811;border:1px solid #2a3d2a;border-radius:8px;padding:3px;}
.auth-tab{flex:1;padding:9px 10px;text-align:center;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;border-radius:6px;transition:.2s;color:#5a7560;text-decoration:none;display:flex;align-items:center;justify-content:center;}
.auth-tab.active,.auth-tab.router-link-exact-active{background:#22c55e;color:#0a0f0a;box-shadow:0 2px 8px #22c55e30;}
.found-user-box{display:flex;align-items:center;gap:12px;margin-bottom:16px;padding:12px;background:#162016;border:1px solid #0f4c22;border-radius:8px;}
.no-user-box{margin-bottom:16px;padding:12px;background:#111811;border:1px dashed #2a3d2a;border-radius:8px;font-size:12px;color:#5a7560;text-align:center;}
.form-row{margin-bottom:14px;}
.form-lbl{font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;margin-bottom:6px;display:block;color:#5a7560;}
.vc-input{width:100%;background:#111811;border:1px solid #2a3d2a;border-radius:8px;color:#f0faf0;font-family:'DM Sans',sans-serif;font-size:14px;padding:10px 13px;outline:none;transition:.2s;}
.vc-input:focus{border-color:#22c55e;box-shadow:0 0 0 3px #22c55e28;}
.vc-input::placeholder{color:#5a7560;}
.phone-row{display:flex;gap:8px;}
.ccode-sel{width:140px;flex-shrink:0;}
.ccode-sel select{width:100%;height:44px;background:#111811;border:1px solid #2a3d2a;border-radius:8px;color:#f0faf0;font-family:'DM Sans',sans-serif;font-size:12px;padding:0 10px;outline:none;cursor:pointer;}
.ccode-sel select:focus{border-color:#22c55e;}
.err-msg{font-size:11px;color:#f87171;margin-top:5px;font-weight:500;}
.vc-btn-primary{width:100%;padding:12px 20px;border:none;border-radius:8px;font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:.2s;background:#22c55e;color:#0a0f0a;box-shadow:0 4px 20px #22c55e25;margin-bottom:14px;}
.vc-btn-primary:hover{background:#16d45d;transform:translateY(-1px);}
.auth-switch{font-size:12px;color:#5a7560;text-align:center;}
.auth-link{color:#22c55e;font-weight:600;text-decoration:none;}
.auth-link:hover{text-decoration:underline;}
@media(max-width:640px){.auth-grid{grid-template-columns:1fr}.auth-left{display:none}.auth-right{padding:28px 20px}}
</style>
