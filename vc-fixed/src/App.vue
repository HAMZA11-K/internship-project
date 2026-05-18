<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { ref, onMounted, onUnmounted } from 'vue'

const isOnline = ref(navigator.onLine)
function handleOnline()  { isOnline.value = true  }
function handleOffline() { isOnline.value = false }
onMounted(()   => { window.addEventListener('online',  handleOnline);  window.addEventListener('offline', handleOffline) })
onUnmounted(() => { window.removeEventListener('online', handleOnline); window.removeEventListener('offline', handleOffline) })
</script>

<template>
  <div class="vc-app">

    <!-- OFFLINE BANNER -->
    <div v-if="!isOnline" class="vc-offline-banner">
      <span class="vc-offline-dot"></span>
      📡 You're offline — AI replies unavailable. Messages saved locally.
    </div>

    <!-- NAVBAR -->
    <nav class="vc-navbar">
      <div class="vc-navbar-inner">
        <RouterLink to="/" class="vc-logo">
          <div class="vc-logo-icon">💬</div>
          <span class="vc-logo-text">Virtual<em>Chat</em></span>
        </RouterLink>
        <div class="vc-nav-links">
          <RouterLink to="/"        class="vc-nav-link">Home</RouterLink>
          <span class="vc-nav-sep">|</span>
          <RouterLink to="/about"   class="vc-nav-link">About</RouterLink>
          <span class="vc-nav-sep">|</span>
          <RouterLink to="/login"   class="vc-nav-link">Login</RouterLink>
        </div>
      </div>
    </nav>

    <!-- PAGES -->
    <RouterView />

  </div>
</template>

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: #0a0f0a;
  color: #f0faf0;
  font-family: 'DM Sans', 'Segoe UI', sans-serif;
  min-height: 100vh;
}

.vc-app { min-height: 100vh; display: flex; flex-direction: column; }

/* OFFLINE BANNER */
.vc-offline-banner {
  background: linear-gradient(90deg, #7f1d1d, #991b1b);
  border-bottom: 1px solid #ef4444;
  padding: 8px 20px;
  display: flex; align-items: center; gap: 10px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 12px; font-weight: 600; color: #fca5a5;
  animation: slideDown .3s ease;
}
.vc-offline-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #ef4444; animation: pulse 1.5s infinite; flex-shrink: 0;
}

/* NAVBAR */
.vc-navbar {
  background: #0a0f0aee;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid #1e2e1e;
  position: sticky; top: 0; z-index: 100;
}
.vc-navbar-inner {
  max-width: 1100px; margin: 0 auto;
  padding: 14px 24px;
  display: flex; align-items: center; justify-content: space-between; gap: 24px;
}
.vc-logo {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; flex-shrink: 0;
}
.vc-logo-icon {
  width: 36px; height: 36px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  border-radius: 9px; display: flex; align-items: center;
  justify-content: center; font-size: 17px;
  box-shadow: 0 0 14px #22c55e30; flex-shrink: 0;
}
.vc-logo-text {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 18px; font-weight: 700; color: #f0faf0; letter-spacing: -.3px;
}
.vc-logo-text em { color: #22c55e; font-style: normal; }
.vc-nav-links { display: flex; align-items: center; gap: 12px; }
.vc-nav-sep { color: #2a3d2a; font-size: 14px; user-select: none; }
.vc-nav-link {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 14px; font-weight: 600; color: #5a7560;
  text-decoration: none; transition: color .15s;
  padding: 4px 2px; position: relative;
}
.vc-nav-link:hover { color: #f0faf0; }
.vc-nav-link.router-link-exact-active { color: #22c55e; }
.vc-nav-link.router-link-exact-active::after {
  content: ''; position: absolute; bottom: -2px;
  left: 0; right: 0; height: 2px;
  background: #22c55e; border-radius: 2px;
}

@keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.3} }
@keyframes slideDown{ from{transform:translateY(-100%)} to{transform:translateY(0)} }

@media (max-width: 500px) {
  .vc-navbar-inner { padding: 12px 16px; }
  .vc-logo-text    { font-size: 15px; }
  .vc-nav-link     { font-size: 13px; }
}
</style>
