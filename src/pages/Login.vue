<template>
  <div class="container" style="padding:48px 0; background:var(--blue-600); padding: 32px; height:80vh; display:flex; align-items:center;">
    <div style="max-width:600px; margin:0 auto;">
      <div class="form-panel">
        <h2 style="margin:0 0 12px;color:var(--blue-600)">Welcome back</h2>
        <p style="margin:0 0 18px;color:var(--muted)">Sign in to manage your events and tickets.</p>

        <form @submit.prevent="onSubmit">
          <div style="margin-bottom:12px">
            <label class="sr-only">Email</label>
            <input v-model="email" type="email" placeholder="you@domain.com" />
            <div v-if="errors.email" style="color:#dc2626;font-size:13px;margin-top:6px">{{ errors.email }}</div>
          </div>
          <div style="margin-bottom:12px">
            <label class="sr-only">Password</label>
            <input v-model="password" type="password" placeholder="Password" />
            <div v-if="errors.password" style="color:#dc2626;font-size:13px;margin-top:6px">{{ errors.password }}</div>
          </div>

          <div style="display:flex;gap:10px;justify-content:center;margin-top:12px">
            <button class="btn btn-primary" type="submit">Sign in</button>
          </div>
          <p style="text-align:center; margin-top:32px;">
              Don't have an account?
              <router-link to="/signup" style="color:var(--blue-600); font-weight:600; margin-left:6px;">Sign up</router-link>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import auth from '../services/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const errors = reactive({email:null,password:null,form:null})

function toast(message,type='info',duration=3500){
  window.dispatchEvent(new CustomEvent('tixhub:toast',{detail:{message,type,duration}}))
}

function validate(){
  errors.email = null; errors.password = null; errors.form = null
  let ok = true
  if(!email.value) { errors.email = 'Email is required'; ok=false }
  if(!password.value) { errors.password = 'Password is required'; ok=false }
  return ok
}

function onSubmit(){
  if(!validate()) return
  const res = auth.login({email: email.value, password: password.value})
  if(!res.ok){
    errors.form = res.error
    toast(res.error,'error')
    return
  }
  toast('Signed in successfully','success')
  router.push('/dashboard')
}
</script>
