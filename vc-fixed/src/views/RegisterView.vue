<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ld, sv, today } from '../utils.js'

const router = useRouter()
const reg  = reactive({ name:'', phone:'', code:'+250', bio:'', pass:'', avatarUrl:'' })
const rErr = reactive({ name:'', phone:'', pass:'' })
const regAvInput = ref(null)

const COUNTRIES = [
  {code:'RW',name:'Rwanda',flag:'🇷🇼',dial:'+250'},{code:'UG',name:'Uganda',flag:'🇺🇬',dial:'+256'},
  {code:'KE',name:'Kenya',flag:'🇰🇪',dial:'+254'},{code:'TZ',name:'Tanzania',flag:'🇹🇿',dial:'+255'},
  {code:'NG',name:'Nigeria',flag:'🇳🇬',dial:'+234'},{code:'ZA',name:'South Africa',flag:'🇿🇦',dial:'+27'},
  {code:'US',name:'United States',flag:'🇺🇸',dial:'+1'},{code:'GB',name:'United Kingdom',flag:'🇬🇧',dial:'+44'},
  {code:'FR',name:'France',flag:'🇫🇷',dial:'+33'},{code:'DE',name:'Germany',flag:'🇩🇪',dial:'+49'},
  {code:'IN',name:'India',flag:'🇮🇳',dial:'+91'},{code:'AU',name:'Australia',flag:'🇦🇺',dial:'+61'},
]

function onAvChange(e) {
  const file = e.target.files[0]
  if (!file) return
  const fr = new FileReader()
  fr.onload = ev => { reg.avatarUrl = ev.target.result }
  fr.readAsDataURL(file)
}

function doRegister() {
  rErr.name = ''; rErr.phone = ''; rErr.pass = ''
  let ok = true
  if (!reg.name.trim())           { rErr.name  = 'Name required';          ok = false }
  if (!reg.phone.trim())          { rErr.phone = 'Phone required';          ok = false }
  if (!reg.pass || reg.pass.length < 4) { rErr.pass = 'At least 4 characters'; ok = false }
  if (!ok) return
  const users  = ld('vc_users', [])
  const exists = users.find(u => u.phone === reg.phone.trim() && u.code === reg.code)
  if (exists) { rErr.phone = 'Number already registered'; return }
  const u = {
    id: Date.now().toString(),
    name: reg.name.trim(), phone: reg.phone.trim(), code: reg.code,
    bio: reg.bio.trim(), pass: reg.pass, avatarUrl: reg.avatarUrl, joinDate: today()
  }
  users.push(u)
  sv('vc_users', users)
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
          <h2>Chat smarter.<br/><em>Stay connected.</em><br/>Anywhere.</h2>
          <p>AI-powered conversations that feel real — even when you're offline, your messages are safe.</p>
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
        <div class="auth-tab-row">
          <router-link to="/login"    class="auth-tab">Sign In</router-link>
          <router-link to="/register" class="auth-tab active">Sign Up</router-link>
        </div>

        <!-- Avatar -->
        <div class="avatar-upload-row">
          <div class="avatar-box" @click="regAvInput.click()">
            <img v-if="reg.avatarUrl" :src="reg.avatarUrl" alt=""/>
            <span v-else style="font-size:26px;">📸</span>
          </div>
          <div>
            <p style="font-size:12px;color:#5a7560;line-height:1.6;">Add a profile photo.<br/>
              <strong style="color:#22c55e;cursor:pointer;" @click="regAvInput.click()">Browse to upload</strong>
            </p>
          </div>
          <input ref="regAvInput" type="file" accept="image/*" style="display:none" @change="onAvChange"/>
        </div>

        <div class="form-row">
          <label class="form-lbl">DISPLAY NAME</label>
          <input v-model="reg.name" class="vc-input" placeholder="Your name" @keyup.enter="doRegister"/>
          <div v-if="rErr.name" class="err-msg">⚠ {{ rErr.name }}</div>
        </div>

        <div class="form-row">
          <label class="form-lbl">PHONE NUMBER</label>
          <div class="phone-row">
            <div class="ccode-sel">
              <select v-model="reg.code">
                <option v-for="c in COUNTRIES" :key="c.code" :value="c.dial">{{ c.flag }} {{ c.name }} {{ c.dial }}</option>
              </select>
            </div>
            <input v-model="reg.phone" class="vc-input" placeholder="78 123 4567" @keyup.enter="doRegister"/>
          </div>
          <div v-if="rErr.phone" class="err-msg">⚠ {{ rErr.phone }}</div>
        </div>

        <div class="form-row">
          <label class="form-lbl">BIO <span style="opacity:.5;font-size:10px">(optional)</span></label>
          <textarea v-model="reg.bio" class="vc-input" placeholder="Something about you…" rows="2" style="resize:none;"></textarea>
        </div>

        <div class="form-row">
          <label class="form-lbl">PASSWORD</label>
          <input v-model="reg.pass" type="password" class="vc-input" placeholder="Min. 4 characters" @keyup.enter="doRegister"/>
          <div v-if="rErr.pass" class="err-msg">⚠ {{ rErr.pass }}</div>
        </div>

        <button class="vc-btn-primary" @click="doRegister">Create Account →</button>

        <p class="auth-switch">
          Already have an account? <router-link to="/login" class="auth-link">Sign in</router-link>
          · <router-link to="/" class="auth-link">← Home</router-link>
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
.auth-grid{display:grid;grid-template-columns:1fr 1fr;width:100%;max-width:840px;background:#1a251a;border:1px solid #2a3d2a;border-radius:12px;overflow:hidden;position:relative;z-index:1;box-shadow:0 40px 80px #000c;}
.auth-left{background:linear-gradient(135deg,#0d1f0d,#132813,#0a1a0a);padding:48px 40px;display:flex;flex-direction:column;justify-content:space-between;border-right:1px solid #2a3d2a;position:relative;overflow:hidden;}
.auth-left-glow{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:300px;height:300px;background:radial-gradient(circle,#22c55e12,transparent 70%);pointer-events:none;}
.vc-logo{display:flex;align-items:center;gap:12px;position:relative;z-index:1;}
.vc-logo-icon{width:44px;height:44px;background:linear-gradient(135deg,#22c55e,#16a34a);border-radius:10px;border:1px solid #22c55e60;display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 0 20px #22c55e30;}
.vc-logo-text{font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:700;color:#f0faf0;letter-spacing:-.3px;}
.vc-logo-text em{color:#22c55e;font-style:normal;}
.auth-left-tagline{position:relative;z-index:1;}
.auth-left-tagline h2{font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700;color:#f0faf0;line-height:1.25;margin-bottom:12px;letter-spacing:-.5px;}
.auth-left-tagline h2 em{color:#22c55e;font-style:normal;}
.auth-left-tagline p{font-size:13px;color:#5a7560;line-height:1.7;}
.auth-left-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px;}
.auth-pill{padding:5px 12px;border:1px solid #2a3d2a;border-radius:20px;font-size:11px;color:#5a7560;font-family:'Space Grotesk',sans-serif;background:#162016;}
.auth-pill.active{border-color:#0f4c22;color:#22c55e;background:#0f2d1a;}
.auth-right{padding:28px 36px;background:#1a251a;overflow-y:auto;max-height:100vh;}
.auth-tab-row{display:flex;gap:0;margin-bottom:20px;background:#111811;border:1px solid #2a3d2a;border-radius:8px;padding:3px;}
.auth-tab{flex:1;padding:9px 10px;text-align:center;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;border-radius:6px;transition:.2s;color:#5a7560;text-decoration:none;display:flex;align-items:center;justify-content:center;}
.auth-tab.active,.auth-tab.router-link-exact-active{background:#22c55e;color:#0a0f0a;box-shadow:0 2px 8px #22c55e30;}
.avatar-upload-row{display:flex;align-items:center;gap:14px;margin-bottom:16px;}
.avatar-box{width:68px;height:68px;border-radius:8px;border:1px solid #2a3d2a;background:#162016;cursor:pointer;overflow:hidden;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:.2s;}
.avatar-box:hover{border-color:#22c55e;box-shadow:0 0 12px #22c55e28;}
.avatar-box img{width:100%;height:100%;object-fit:cover;}
.form-row{margin-bottom:13px;}
.form-lbl{font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;margin-bottom:6px;display:block;color:#5a7560;}
.vc-input{width:100%;background:#111811;border:1px solid #2a3d2a;border-radius:8px;color:#f0faf0;font-family:'DM Sans',sans-serif;font-size:14px;padding:10px 13px;outline:none;transition:.2s;}
.vc-input:focus{border-color:#22c55e;box-shadow:0 0 0 3px #22c55e28;}
.vc-input::placeholder{color:#5a7560;}
.phone-row{display:flex;gap:8px;}
.ccode-sel{width:140px;flex-shrink:0;}
.ccode-sel select{width:100%;height:44px;background:#111811;border:1px solid #2a3d2a;border-radius:8px;color:#f0faf0;font-family:'DM Sans',sans-serif;font-size:12px;padding:0 10px;outline:none;cursor:pointer;}
.err-msg{font-size:11px;color:#f87171;margin-top:5px;font-weight:500;}
.vc-btn-primary{width:100%;padding:12px;border:none;border-radius:8px;font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:.2s;background:#22c55e;color:#0a0f0a;box-shadow:0 4px 20px #22c55e25;margin-bottom:14px;}
.vc-btn-primary:hover{background:#16d45d;transform:translateY(-1px);}
.auth-switch{font-size:12px;color:#5a7560;text-align:center;}
.auth-link{color:#22c55e;font-weight:600;text-decoration:none;}
.auth-link:hover{text-decoration:underline;}
@media(max-width:640px){.auth-grid{grid-template-columns:1fr}.auth-left{display:none}.auth-right{padding:24px 18px}}
</style>
