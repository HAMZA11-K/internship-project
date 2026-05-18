<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const year = new Date().getFullYear()
const openFaq = ref(null)

const values = [
  { icon:'🔒', title:'Privacy First',  desc:'Your data never leaves your device. localStorage only.' },
  { icon:'🤖', title:'AI at the Core', desc:'Claude AI powers every reply — natural and contextual.' },
  { icon:'📡', title:'Always Available',desc:'Offline mode keeps conversations flowing anywhere.' },
  { icon:'⚡', title:'Blazing Fast',   desc:'Single-file app. No backend. Instant load.' },
]
const tech = [
  { icon:'💚', name:'Vue 3',        role:'Frontend Framework', badge:'Composition API' },
  { icon:'🧠', name:'Claude AI',    role:'AI Responses',       badge:'claude-sonnet'   },
  { icon:'🗄️', name:'localStorage', role:'Data Persistence',   badge:'Browser Native'  },
  { icon:'🎨', name:'CSS Variables',role:'Design System',      badge:'Dark Theme'      },
]
const faqs = [
  { q:'Is VirtualChat really free?',      a:'Yes — completely free. No subscription, no ads, no hidden fees.' },
  { q:'Does it work without internet?',   a:'Absolutely. When offline, messages are stored locally and AI replies use a built-in fallback pool.' },
  { q:'How does the AI work?',            a:'Each contact is simulated by Claude (claude-sonnet). It replies in 1–2 short, natural sentences based on full conversation history.' },
  { q:'Are my messages private?',         a:"All data is stored in your browser's localStorage — nothing leaves your device except the AI API call." },
  { q:'What happens if the AI is down?',  a:'VirtualChat automatically falls back to local offline replies and logs the error in the built-in error tracker.' },
]
</script>

<template>
  <div class="about-wrap">
    <div class="about-diag">
      <div class="about-badge"><span class="about-dot"></span> About VirtualChat</div>
    </div>

    <!-- HERO -->
    <section class="about-hero">
      <div class="a-tag">✦ Our Story</div>
      <h1 class="about-title">
        Built for <em>real connections.</em><br/>
        Powered by <em>real AI.</em>
      </h1>
      <p class="about-sub">VirtualChat was created to explore the future of AI-powered messaging — bringing natural, intelligent conversations to everyone, everywhere, even offline.</p>
    </section>

    <!-- VALUES -->
    <section class="about-section">
      <div class="about-section-inner">
        <div class="a-tag">✦ Our Values</div>
        <h2 class="a-section-title">What we <em>stand for</em></h2>
        <div class="about-values-grid">
          <div class="a-value-card" v-for="v in values" :key="v.title">
            <div class="a-value-icon">{{ v.icon }}</div>
            <div class="a-value-title">{{ v.title }}</div>
            <div class="a-value-desc">{{ v.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- TECH -->
    <section class="about-section about-alt">
      <div class="about-section-inner">
        <div class="a-tag">✦ Technology</div>
        <h2 class="a-section-title">Built with the <em>best tools</em></h2>
        <div class="about-tech-grid">
          <div class="a-tech-card" v-for="t in tech" :key="t.name">
            <div class="a-tech-icon">{{ t.icon }}</div>
            <div class="a-tech-name">{{ t.name }}</div>
            <div class="a-tech-role">{{ t.role }}</div>
            <span class="a-tech-badge">{{ t.badge }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="about-section">
      <div class="about-section-inner" style="max-width:720px;">
        <div class="a-tag">✦ FAQ</div>
        <h2 class="a-section-title">Common <em>questions</em></h2>
        <div class="a-faq-list">
          <div class="a-faq-item" v-for="(q,i) in faqs" :key="i" @click="openFaq = openFaq===i ? null : i">
            <div class="a-faq-q">
              <span>{{ q.q }}</span>
              <span class="a-faq-arrow" :class="{open: openFaq===i}">›</span>
            </div>
            <div class="a-faq-a" v-show="openFaq===i">{{ q.a }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="about-cta">
      <div class="about-cta-glow"></div>
      <h2 class="about-cta-title">Ready to experience it?</h2>
      <p class="about-cta-sub">Join VirtualChat today — free, private, AI-powered.</p>
      <div class="about-cta-acts">
        <button class="a-btn-primary" @click="router.push('/register')">Create Free Account →</button>
        <button class="a-btn-outline" @click="router.push('/')">← Back to Home</button>
      </div>
    </section>

    <footer class="about-footer">
      <span class="h-logo-text" style="font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:700;color:#f0faf0;">Virtual<em style="color:#22c55e;font-style:normal;">Chat</em></span>
      <span style="font-size:11px;color:#5a7560;">© {{ year }} VirtualChat</span>
    </footer>
  </div>
</template>

<style scoped>
.about-wrap{background:#0a0f0a;color:#f0faf0;font-family:'DM Sans','Segoe UI',sans-serif;}
.about-diag{height:110px;background:#0d1a0d;background-image:repeating-linear-gradient(135deg,transparent,transparent 18px,#22c55e06 18px,#22c55e06 20px);border-bottom:1px solid #1e2e1e;display:flex;align-items:center;justify-content:center;}
.about-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:#0f2d1a;border:1px solid #0f4c22;border-radius:20px;font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:600;color:#22c55e;}
.about-dot{width:7px;height:7px;border-radius:50%;background:#22c55e;animation:pulse 1.5s infinite;}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
.about-hero{max-width:700px;margin:0 auto;padding:52px 24px 44px;text-align:center;}
.about-title{font-family:'Space Grotesk',sans-serif;font-size:clamp(26px,4.5vw,46px);font-weight:700;line-height:1.15;letter-spacing:-1px;color:#f0faf0;margin-bottom:18px;}
.about-title em{color:#22c55e;font-style:normal;}
.about-sub{font-size:14px;color:#5a7560;line-height:1.75;}
.about-section{padding:64px 24px;}
.about-alt{background:#0d1a0d;}
.about-section-inner{max-width:1000px;margin:0 auto;text-align:center;}
.a-tag{font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#22c55e;margin-bottom:10px;}
.a-section-title{font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3.5vw,34px);font-weight:700;letter-spacing:-.5px;color:#f0faf0;margin-bottom:36px;line-height:1.2;}
.a-section-title em{color:#22c55e;font-style:normal;}
.about-values-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;}
.a-value-card{background:#111811;border:1px solid #1e2e1e;border-radius:12px;padding:20px;text-align:left;transition:.2s;}
.a-value-card:hover{border-color:#0f4c22;transform:translateY(-2px);}
.a-value-icon{font-size:24px;margin-bottom:10px;}
.a-value-title{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;color:#f0faf0;margin-bottom:5px;}
.a-value-desc{font-size:12px;color:#5a7560;line-height:1.6;}
.about-tech-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;}
.a-tech-card{background:#111811;border:1px solid #1e2e1e;border-radius:12px;padding:18px;text-align:center;transition:.2s;}
.a-tech-card:hover{border-color:#0f4c22;transform:translateY(-2px);}
.a-tech-icon{font-size:26px;margin-bottom:9px;}
.a-tech-name{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;color:#f0faf0;margin-bottom:3px;}
.a-tech-role{font-size:11px;color:#5a7560;margin-bottom:9px;}
.a-tech-badge{display:inline-block;padding:3px 10px;border-radius:20px;font-family:'Space Grotesk',sans-serif;font-size:10px;font-weight:600;background:#0f2d1a;color:#22c55e;border:1px solid #0f4c22;}
.a-faq-list{text-align:left;margin-top:0;}
.a-faq-item{border:1px solid #1e2e1e;border-radius:8px;margin-bottom:8px;overflow:hidden;background:#111811;transition:.15s;}
.a-faq-item:hover{border-color:#0f4c22;}
.a-faq-q{padding:14px 16px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-family:'Space Grotesk',sans-serif;font-size:13.5px;font-weight:600;color:#f0faf0;}
.a-faq-arrow{font-size:20px;color:#5a7560;transition:transform .2s;line-height:1;}
.a-faq-arrow.open{transform:rotate(90deg);color:#22c55e;}
.a-faq-a{padding:0 16px 14px;font-size:13px;color:#5a7560;line-height:1.7;border-top:1px solid #1e2e1e;}
.about-cta{padding:68px 24px;text-align:center;background:linear-gradient(135deg,#0d1f0d,#111811);border-top:1px solid #1e2e1e;position:relative;overflow:hidden;}
.about-cta-glow{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:500px;height:240px;background:radial-gradient(ellipse,#22c55e0d 0%,transparent 70%);pointer-events:none;}
.about-cta-title{font-family:'Space Grotesk',sans-serif;font-size:clamp(22px,3.5vw,36px);font-weight:700;color:#f0faf0;margin-bottom:10px;letter-spacing:-.5px;position:relative;}
.about-cta-sub{font-size:14px;color:#5a7560;margin-bottom:26px;position:relative;}
.about-cta-acts{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;position:relative;}
.a-btn-primary{padding:12px 30px;background:#22c55e;color:#0a0f0a;border:none;border-radius:10px;font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:.2s;box-shadow:0 4px 20px #22c55e30;}
.a-btn-primary:hover{background:#16d45d;transform:translateY(-1px);}
.a-btn-outline{padding:12px 26px;background:transparent;color:#5a7560;border:1px solid #1e2e1e;border-radius:10px;font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:.2s;}
.a-btn-outline:hover{border-color:#22c55e;color:#22c55e;}
.about-footer{padding:20px 24px;border-top:1px solid #1e2e1e;background:#0a0f0a;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}
</style>
