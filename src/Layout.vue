<template>
  <div class="site-root">
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand" style="display:flex; align-items:center; text-align:center;">
          <span class="logo-mark">T</span>
          <span class="app-name">tixhub</span>
        </div>
        <nav class="nav-actions">
          <template v-if="authed">
            <router-link to="/dashboard" class="btn btn-ghost">Dashboard</router-link>
            <router-link to="/tickets" class="btn btn-ghost">Tickets</router-link>
          </template>
        </nav>
      </div>
    </header>

    <main>
      <router-view />
    </main>

  <ComponentsToast />

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="brand small">
          <span class="logo-mark">T</span>
          <span class="app-name">tixhub</span>
        </div>
        <div class="footer-links">© <span id="year">2025</span> tixhub — All rights reserved</div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import auth from './services/auth'
import ComponentsToast from './components/Toast.vue'

const authed = ref(false)
const route = useRoute()

function refreshAuth(){ authed.value = auth.isAuthenticated() }

onMounted(()=>{
  refreshAuth()
  // listen to storage changes (other tabs) to update nav
  window.addEventListener('storage', refreshAuth)
  // listen to explicit auth events dispatched after login/logout
  window.addEventListener('tixhub:auth', refreshAuth)
})

onBeforeUnmount(()=>{
  window.removeEventListener('storage', refreshAuth)
  window.removeEventListener('tixhub:auth', refreshAuth)
})

// also refresh when route changes (helps after redirects)
watch(()=>route.fullPath, ()=> refreshAuth())
</script>
