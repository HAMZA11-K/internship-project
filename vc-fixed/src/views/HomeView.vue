<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const year = new Date().getFullYear()

const features = [
  { icon:'🤖', title:'AI Replies',     desc:'Every contact is powered by Claude AI — natural, warm, contextual replies.' },
  { icon:'📡', title:'Offline Mode',   desc:'Messages saved locally. Fallback replies keep conversations flowing.' },
  { icon:'⚠',  title:'Error Tracking', desc:'Built-in log captures network and API failures with timestamps.' },
  { icon:'🔒', title:'Private & Local',desc:'All data stays in your browser localStorage — fully private.' },
]
const steps = [
  { icon:'👤', title:'Create Account', desc:'Register with phone number in under 30 seconds.' },
  { icon:'➕', title:'Add Contacts',   desc:'Add anyone by name and number instantly.' },
  { icon:'💬', title:'Start Chatting', desc:'AI-powered replies make every conversation feel real.' },
]
const stats = [
  { val:'27+',  lbl:'Countries' },
  { val:'100%', lbl:'Offline-ready' },
  { val:'AI',   lbl:'Powered by Claude' },
  { val:'Free', lbl:'Always free' },
]
</script>

<template>
  <div class="home-wrap">

    <!-- DIAGONAL BAND -->
    <div class="home-diag"></div>

    <!-- HERO -->
    <section class="home-hero">
      <div class="home-hero-inner">

        <!-- LEFT -->
        <div class="home-left">
          <div class="home-logo-row">
            <div class="h-logo-icon">💬</div>
            <span class="h-logo-text">Virtual<em>Chat</em></span>
          </div>
          <h1 class="home-title">
            Welcome<br/>
            <em class="home-green">back.</em>
          </h1>
          <p class="home-sub">
            Sign in to continue your AI-powered<br/>
            conversations. Your messages are waiting.
          </p>
          <div class="home-pills">
            <span class="h-pill">✓ Offline mode</span>
            <span class="h-pill">✓ Error tracking</span>
            <span class="h-pill">✓ AI responses</span>
            <span class="h-pill">✓ Local storage</span>
          </div>
        </div>

        <!-- RIGHT -->
        <div class="home-right">
          <div class="h-feat-card" v-for="f in features" :key="f.title">
            <div class="h-feat-icon">{{ f.icon }}</div>
            <div>
              <div class="h-feat-title">{{ f.title }}</div>
              <div class="h-feat-desc">{{ f.desc }}</div>
            </div>
          </div>
          <button class="h-btn-primary" @click="router.push('/login')">
            Get Started → Sign In
          </button>
          <p class="h-small">
            New here?
            <a @click="router.push('/register')" class="h-link">Create a free account</a>
          </p>
        </div>

      </div>
    </section>

    <!-- STATS -->
    <div class="home-stats-band">
      <div class="home-stats-inner">
        <div class="h-stat" v-for="s in stats" :key="s.val">
          <span class="h-stat-val">{{ s.val }}</span>
          <span class="h-stat-lbl">{{ s.lbl }}</span>
        </div>
      </div>
    </div>

    <!-- HOW IT WORKS -->
    <section class="home-section">
      <div class="home-section-inner">
        <div class="h-tag">✦ How it works</div>
        <h2 class="h-section-title">Start chatting in <em>3 steps</em></h2>
        <div class="h-steps">
          <div class="h-step" v-for="(s,i) in steps" :key="i">
            <div class="h-step-num">{{ i+1 }}</div>
            <div class="h-step-line" v-if="i < steps.length-1"></div>
            <div class="h-step-icon">{{ s.icon }}</div>
            <div class="h-step-title">{{ s.title }}</div>
            <div class="h-step-desc">{{ s.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="home-cta">
      <div class="home-cta-glow"></div>
      <h2 class="home-cta-title">Ready to chat smarter?</h2>
      <p class="home-cta-sub">Join VirtualChat — free, private, AI-powered.</p>
      <div class="home-cta-acts">
        <button class="h-btn-primary" style="width:auto;padding:12px 30px;" @click="router.push('/register')">Create Free Account →</button>
        <button class="h-btn-outline" @click="router.push('/login')">Sign In</button>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="home-footer">
      <span class="h-logo-text" style="font-size:15px;">Virtual<em>Chat</em></span>
      <span class="h-footer-copy">© {{ year }} VirtualChat — Built with Vue 3</span>
    </footer>

  </div>
</template>

<style scoped>
.home-wrap { background:#0a0f0a; color:#f0faf0; font-family:'DM Sans','Segoe UI',sans-serif; }
.home-diag { height:110px;background:#0d1a0d;background-image:repeating-linear-gradient(135deg,transparent,transparent 18px,#22c55e06 18px,#22c55e06 20px);border-bottom:1px solid #1e2e1e; }
.home-hero { max-width:1100px;margin:0 auto;padding:48px 24px 56px; }
.home-hero-inner { display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;background:#111811;border:1px solid #1e2e1e;border-radius:16px;padding:44px 40px;box-shadow:0 32px 64px #0008,0 0 0 1px #22c55e10;position:relative;overflow:hidden; }
.home-hero-inner::before { content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#22c55e,transparent); }
.home-logo-row { display:flex;align-items:center;gap:12px;margin-bottom:26px; }
.h-logo-icon { width:44px;height:44px;background:linear-gradient(135deg,#22c55e,#16a34a);border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:21px;box-shadow:0 0 16px #22c55e30; }
.h-logo-text { font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:700;color:#f0faf0;letter-spacing:-.3px; }
.h-logo-text em { color:#22c55e;font-style:normal; }
.home-title { font-family:'Space Grotesk',sans-serif;font-size:50px;font-weight:700;line-height:1.1;letter-spacing:-1px;color:#f0faf0;margin-bottom:14px; }
.home-green { color:#22c55e;font-style:normal;text-shadow:0 0 28px #22c55e40; }
.home-sub { font-size:13.5px;color:#5a7560;line-height:1.75;margin-bottom:22px; }
.home-pills { display:flex;flex-wrap:wrap;gap:7px; }
.h-pill { padding:5px 13px;border:1px solid #1e2e1e;border-radius:20px;font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:600;color:#5a7560;background:#162016; }
.home-right { display:flex;flex-direction:column;gap:10px; }
.h-feat-card { display:flex;align-items:flex-start;gap:11px;background:#162016;border:1px solid #1e2e1e;border-radius:10px;padding:13px 15px;transition:.2s; }
.h-feat-card:hover { border-color:#0f4c22; }
.h-feat-icon { font-size:19px;flex-shrink:0;margin-top:1px; }
.h-feat-title { font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;color:#f0faf0;margin-bottom:2px; }
.h-feat-desc { font-size:11px;color:#5a7560;line-height:1.5; }
.h-btn-primary { width:100%;padding:13px;background:#22c55e;color:#0a0f0a;border:none;border-radius:10px;font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:.2s;box-shadow:0 4px 20px #22c55e30;margin-top:4px; }
.h-btn-primary:hover { background:#16d45d;transform:translateY(-1px); }
.h-btn-outline { padding:12px 26px;background:transparent;color:#5a7560;border:1px solid #1e2e1e;border-radius:10px;font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:.2s; }
.h-btn-outline:hover { border-color:#22c55e;color:#22c55e; }
.h-small { font-size:12px;color:#5a7560;text-align:center; }
.h-link { color:#22c55e;cursor:pointer;font-weight:600; }
.home-stats-band { background:linear-gradient(135deg,#0d1a0d,#111811);border-top:1px solid #1e2e1e;border-bottom:1px solid #1e2e1e;padding:34px 24px; }
.home-stats-inner { max-width:800px;margin:0 auto;display:flex;justify-content:center;flex-wrap:wrap; }
.h-stat { flex:1;min-width:140px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 18px;border-right:1px solid #1e2e1e; }
.h-stat:last-child { border-right:none; }
.h-stat-val { font-family:'Space Grotesk',sans-serif;font-size:30px;font-weight:700;color:#22c55e;line-height:1; }
.h-stat-lbl { font-size:11px;color:#5a7560; }
.home-section { padding:68px 24px; }
.home-section-inner { max-width:900px;margin:0 auto;text-align:center; }
.h-tag { font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#22c55e;margin-bottom:10px; }
.h-section-title { font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3.5vw,34px);font-weight:700;letter-spacing:-.5px;color:#f0faf0;margin-bottom:38px;line-height:1.2; }
.h-section-title em { color:#22c55e;font-style:normal; }
.h-steps { display:flex;justify-content:center;flex-wrap:wrap; }
.h-step { flex:1;min-width:180px;max-width:270px;padding:0 22px;text-align:center;position:relative; }
.h-step-num { width:42px;height:42px;border-radius:50%;background:#0f2d1a;border:2px solid #22c55e;display:flex;align-items:center;justify-content:center;font-family:'Space Grotesk',sans-serif;font-size:17px;font-weight:700;color:#22c55e;margin:0 auto 12px; }
.h-step-line { position:absolute;top:21px;right:-11px;width:22px;height:2px;background:linear-gradient(90deg,#22c55e,#1e2e1e); }
.h-step-icon { font-size:24px;margin-bottom:9px; }
.h-step-title { font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;color:#f0faf0;margin-bottom:5px; }
.h-step-desc { font-size:12px;color:#5a7560;line-height:1.6; }
.home-cta { padding:68px 24px;text-align:center;background:linear-gradient(135deg,#0d1f0d,#111811);border-top:1px solid #1e2e1e;position:relative;overflow:hidden; }
.home-cta-glow { position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:500px;height:240px;background:radial-gradient(ellipse,#22c55e0d 0%,transparent 70%);pointer-events:none; }
.home-cta-title { font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3.5vw,36px);font-weight:700;color:#f0faf0;margin-bottom:10px;letter-spacing:-.5px;position:relative; }
.home-cta-sub { font-size:14px;color:#5a7560;margin-bottom:26px;position:relative; }
.home-cta-acts { display:flex;justify-content:center;gap:12px;flex-wrap:wrap;position:relative; }
.home-footer { padding:20px 24px;border-top:1px solid #1e2e1e;background:#0a0f0a;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px; }
.h-footer-copy { font-size:11px;color:#5a7560; }
@media(max-width:700px){.home-hero-inner{grid-template-columns:1fr;padding:26px 20px;gap:28px}.home-title{font-size:36px}.h-stat{border-right:none;border-bottom:1px solid #1e2e1e}.h-step-line{display:none}}
</style>
