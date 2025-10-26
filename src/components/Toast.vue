<template>
  <div class="toast-wrap" v-if="visible" :class="type">
    <div class="toast">{{ message }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const visible = ref(false)
const message = ref('')
const type = ref('')
let timeoutId = null

function show(msg, t='info', duration=3500){
  message.value = msg
  type.value = t
  visible.value = true
  clearTimeout(timeoutId)
  timeoutId = setTimeout(()=> visible.value = false, duration)
}

onMounted(()=>{
  window.addEventListener('tixhub:toast', (e)=>{
    const d = e.detail || {}
    show(d.message || 'Notification', d.type || 'info', d.duration || 3500)
  })
})
</script>

<style>
.toast-wrap{position:fixed;right:20px;top:20px;z-index:9999;pointer-events:none}
.toast{padding:12px 16px;border-radius:10px;color:white;box-shadow:0 12px 30px rgba(2,6,23,0.12);transform-origin:right top;animation:toast-in .28s ease forwards}
.toast-wrap.info .toast{background:linear-gradient(90deg,var(--blue),var(--blue-600))}
.toast-wrap.success .toast{background:#16a34a}
.toast-wrap.error .toast{background:#dc2626}

@keyframes toast-in{
  from{opacity:0;transform:translateX(12px) scale(.98)}
  to{opacity:1;transform:translateX(0) scale(1)}
}
</style>
