<template>
  <div class="auth-page">
    <div class="auth-shape auth-shape-1"></div>
    <div class="auth-shape auth-shape-2"></div>
    <div class="auth-grid">

      <!-- Left decorative panel -->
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

      <!-- Right form panel -->
      <div class="auth-right">
        <div class="auth-tab-row">
          <div class="auth-tab" :class="{active:tab==='login'}" @click="tab='login'">Sign In</div>
          <div class="auth-tab" :class="{active:tab==='register'}" @click="tab='register'">Sign Up</div>
        </div>

        <!-- REGISTER -->
        <template v-if="tab==='register'">
          <div class="avatar-upload-row">
            <div class="avatar-box" @click="$refs.regAvInput.click()">
              <img v-if="reg.avatarUrl" :src="reg.avatarUrl" alt=""/>
              <span v-else class="av-ph">📸</span>
            </div>
            <div class="avatar-upload-info">
              <p>Add a profile photo.<br/><strong @click="$refs.regAvInput.click()">Browse to upload</strong></p>
            </div>
            <input ref="regAvInput" type="file" accept="image/*" style="display:none" @change="onAvChange"/>
          </div>

          <div class="form-row">
            <label class="form-lbl">Display Name</label>
            <input v-model="reg.name" class="vc-input" placeholder="Your name" @keyup.enter="doRegister"/>
            <div v-if="rErr.name" class="err-msg">⚠ {{rErr.name}}</div>
          </div>

          <div class="form-row">
            <label class="form-lbl">Phone Number</label>
            <div class="phone-row">
              <div class="ccode-sel">
                <select v-model="reg.code">
                  <option v-for="c in countries" :key="c.code" :value="c.dial">{{c.flag}} {{c.name}} {{c.dial}}</option>
                </select>
              </div>
              <input v-model="reg.phone" class="vc-input" placeholder="78 123 4567" @keyup.enter="doRegister"/>
            </div>
            <div v-if="rErr.phone" class="err-msg">⚠ {{rErr.phone}}</div>
          </div>

          <div class="form-row">
            <label class="form-lbl">Bio <span style="opacity:.5;font-size:10px">(optional)</span></label>
            <textarea v-model="reg.bio" class="vc-input" placeholder="Something about you…"></textarea>
          </div>

          <div class="form-row">
            <label class="form-lbl">Password</label>
            <input v-model="reg.pass" type="password" class="vc-input" placeholder="Min. 4 characters" @keyup.enter="doRegister"/>
            <div v-if="rErr.pass" class="err-msg">⚠ {{rErr.pass}}</div>
          </div>

          <button class="vc-btn vc-btn-primary" @click="doRegister">Create Account →</button>
        </template>

        <!-- LOGIN -->
        <template v-if="tab==='login'">
          <div v-if="foundUser" style="display:flex;align-items:center;gap:12px;margin-bottom:18px;padding:12px;background:var(--bg3);border:1px solid var(--green-muted);border-radius:var(--radius-sm);">
            <div class="avatar-box" style="width:48px;height:48px;cursor:default;border-radius:var(--radius-sm);">
              <img v-if="foundUser.avatarUrl" :src="foundUser.avatarUrl" alt=""/>
              <span v-else class="av-ph" style="font-size:18px">👤</span>
            </div>
            <div>
              <div style="font-family:var(--font-head);font-weight:700;font-size:14px;color:var(--white);">{{foundUser.name}}</div>
              <div style="font-size:11px;color:var(--green);">Account found ✓</div>
            </div>
          </div>

          <div class="form-row">
            <label class="form-lbl">Phone Number</label>
            <div class="phone-row">
              <div class="ccode-sel">
                <select v-model="lgn.code">
                  <option v-for="c in countries" :key="c.code" :value="c.dial">{{c.flag}} {{c.name}} {{c.dial}}</option>
                </select>
              </div>
              <input v-model="lgn.phone" class="vc-input" placeholder="78 123 4567" @input="findUser" @keyup.enter="doLogin"/>
            </div>
          </div>

          <div class="form-row">
            <label class="form-lbl">Password</label>
            <input v-model="lgn.pass" type="password" class="vc-input" placeholder="Your password" @keyup.enter="doLogin"/>
            <div v-if="lgnErr" class="err-msg">⚠ {{lgnErr}}</div>
          </div>

          <button class="vc-btn vc-btn-primary" @click="doLogin">Sign In →</button>

          <div style="margin-top:14px;text-align:center;font-size:12px;color:var(--muted);">
            No account?
            <span style="color:var(--green);cursor:pointer;font-weight:600;" @click="tab='register'">Sign up free</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { COUNTRIES, ld, sv, today } from '../utils.js'

const emit = defineEmits(['login'])

const tab      = ref('login')
const countries = COUNTRIES

const reg  = reactive({ name:'', phone:'', code:'+250', bio:'', pass:'', avatarUrl:'' })
const rErr = reactive({ name:'', phone:'', pass:'' })

const lgn      = reactive({ phone:'', code:'+250', pass:'' })
const lgnErr   = ref('')
const foundUser = ref(null)

const users = ref(ld('vc_users', []))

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
  if (!reg.name.trim())            { rErr.name = 'Name required'; ok = false }
  if (!reg.phone.trim())           { rErr.phone = 'Phone required'; ok = false }
  if (!reg.pass || reg.pass.length < 4) { rErr.pass = 'At least 4 characters'; ok = false }
  if (!ok) return
  const exists = users.value.find(u => u.phone === reg.phone.trim() && u.code === reg.code)
  if (exists) { rErr.phone = 'Number already registered'; return }
  const u = {
    id: Date.now().toString(),
    name: reg.name.trim(), phone: reg.phone.trim(), code: reg.code,
    bio: reg.bio.trim(), pass: reg.pass, avatarUrl: reg.avatarUrl, joinDate: today()
  }
  users.value.push(u)
  sv('vc_users', users.value)
  emit('login', u)
}

function findUser() {
  foundUser.value = users.value.find(u => u.phone === lgn.phone.trim() && u.code === lgn.code) || null
}

function doLogin() {
  lgnErr.value = ''
  const u = users.value.find(u => u.phone === lgn.phone.trim() && u.code === lgn.code && u.pass === lgn.pass)
  if (!u) { lgnErr.value = 'Wrong number or password'; return }
  emit('login', u)
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  background: var(--bg);
  background-image:
    radial-gradient(ellipse at 15% 25%, #22c55e10 0%, transparent 50%),
    radial-gradient(ellipse at 85% 75%, #16a34a08 0%, transparent 50%);
  padding: 20px; position: relative; overflow: hidden;
}
.auth-page::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.03'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
.auth-shape { position: absolute; border-radius: 50%; pointer-events: none; }
.auth-shape-1 {
  top: -100px; right: -100px; width: 350px; height: 350px;
  background: radial-gradient(circle, #22c55e08, transparent 70%);
  border: 1px solid #22c55e15;
}
.auth-shape-2 {
  bottom: -150px; left: -150px; width: 450px; height: 450px;
  background: radial-gradient(circle, #16a34a06, transparent 70%);
  border: 1px solid #16a34a10;
}
.auth-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 0;
  width: 100%; max-width: 840px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); overflow: hidden;
  position: relative; z-index: 1;
  box-shadow: 0 40px 80px #000c, 0 0 0 1px #22c55e10;
}
.auth-left {
  background: linear-gradient(135deg,#0d1f0d 0%,#132813 50%,#0a1a0a 100%);
  padding: 48px 40px; display: flex; flex-direction: column; justify-content: space-between;
  border-right: 1px solid var(--border); position: relative; overflow: hidden;
}
.auth-left-glow {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
  width: 300px; height: 300px;
  background: radial-gradient(circle,#22c55e12 0%,transparent 70%);
  pointer-events: none;
}
.vc-logo { display: flex; align-items: center; gap: 12px; position: relative; z-index: 1; }
.vc-logo-icon {
  width: 44px; height: 44px;
  background: linear-gradient(135deg,var(--green),var(--green-dim));
  border-radius: 10px; border: 1px solid #22c55e60;
  display: flex; align-items: center; justify-content: center; font-size: 20px;
  box-shadow: 0 0 20px #22c55e30;
}
.vc-logo-text { font-family: var(--font-head); font-size: 20px; font-weight: 700; color: var(--white); letter-spacing: -.3px; }
.vc-logo-text em { color: var(--green); font-style: normal; }
.auth-left-tagline { position: relative; z-index: 1; }
.auth-left-tagline h2 { font-family: var(--font-head); font-size: 30px; font-weight: 700; color: var(--white); line-height: 1.25; margin-bottom: 12px; letter-spacing: -.5px; }
.auth-left-tagline h2 em { color: var(--green); font-style: normal; text-shadow: 0 0 20px #22c55e50; }
.auth-left-tagline p { font-size: 13px; color: var(--muted); line-height: 1.7; }
.auth-left-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.auth-pill { padding: 5px 12px; border: 1px solid var(--border); border-radius: 20px; font-size: 11px; color: var(--muted); font-family: var(--font-head); background: var(--bg3); }
.auth-pill.active { border-color: var(--green-muted); color: var(--green); background: #0f2d1a; }
.auth-right { padding: 36px 36px; background: var(--surface); }
.auth-tab-row { display: flex; gap: 0; margin-bottom: 28px; background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 3px; }
.auth-tab { flex: 1; padding: 9px 10px; text-align: center; cursor: pointer; font-family: var(--font-head); font-size: 13px; font-weight: 600; border-radius: 6px; transition: .2s; color: var(--muted); }
.auth-tab.active { background: var(--green); color: var(--bg); box-shadow: 0 2px 8px #22c55e30; }
.form-row { margin-bottom: 14px; }
.form-lbl { font-family: var(--font-head); font-size: 11px; font-weight: 600; letter-spacing: .6px; text-transform: uppercase; margin-bottom: 6px; display: block; color: var(--muted); }
.vc-input { width: 100%; background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--white); font-family: var(--font-body); font-size: 14px; padding: 10px 13px; outline: none; transition: .2s; -webkit-appearance: none; }
.vc-input:focus { border-color: var(--green); box-shadow: 0 0 0 3px var(--green-glow); }
.vc-input::placeholder { color: var(--muted); }
textarea.vc-input { resize: none; min-height: 64px; }
.phone-row { display: flex; gap: 8px; }
.ccode-sel { width: 140px; flex-shrink: 0; }
.ccode-sel select { width: 100%; height: 44px; background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--white); font-family: var(--font-body); font-size: 12px; padding: 0 10px; outline: none; cursor: pointer; -webkit-appearance: none; }
.ccode-sel select:focus { border-color: var(--green); box-shadow: 0 0 0 3px var(--green-glow); }
.avatar-upload-row { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
.avatar-box { width: 68px; height: 68px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--bg3); cursor: pointer; overflow: hidden; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: .2s; }
.avatar-box:hover { border-color: var(--green); box-shadow: 0 0 12px var(--green-glow); }
.avatar-box img { width: 100%; height: 100%; object-fit: cover; }
.avatar-box .av-ph { font-size: 26px; }
.avatar-upload-info p { font-size: 12px; color: var(--muted); line-height: 1.6; }
.avatar-upload-info strong { color: var(--green); cursor: pointer; }
.err-msg { font-size: 11px; color: #f87171; margin-top: 5px; font-weight: 500; }
.vc-btn { width: 100%; padding: 11px 20px; border: 1px solid transparent; border-radius: var(--radius-sm); font-family: var(--font-head); font-size: 13px; font-weight: 700; cursor: pointer; transition: .2s; letter-spacing: .2px; }
.vc-btn-primary { background: var(--green); color: var(--bg); box-shadow: 0 4px 20px #22c55e25; }
.vc-btn-primary:hover { background: #16d45d; box-shadow: 0 6px 28px #22c55e35; transform: translateY(-1px); }
@media(max-width:640px) {
  .auth-grid { grid-template-columns: 1fr; }
  .auth-left { display: none; }
  .auth-right { padding: 28px 20px; }
}
</style>
