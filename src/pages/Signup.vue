<template>
  <div class="container" style="padding:48px 0; background:var(--blue-600); padding: 32px; height:80vh; display:flex; align-items:center;">
    <div style="max-width:480px;margin:0 auto;">
      <div class="form-panel">
        <h2 style="margin:0 0 12px;color:var(--blue-600)">Create an account</h2>
        <p style="margin:0 0 18px;color:var(--muted)">Sign up to start creating and managing tickets.</p>

        <form @submit.prevent="onSubmit">
          <div style="margin-bottom:12px">
            <input v-model="name" type="text" placeholder="Full name" />
            <div v-if="errors.name" style="color:#dc2626;font-size:13px; padding:4px; margin-top:6px">{{ errors.name }}</div>
          </div>
          <div style="margin-bottom:12px">
            <input v-model="email" type="email" placeholder="you@domain.com" />
            <div v-if="errors.email" style="color:#dc2626;font-size:13px;margin-top:6px">{{ errors.email }}</div>
          </div>
          <div style="margin-bottom:12px">
            <input v-model="password" type="password" placeholder="Password" />
            <div v-if="errors.password" style="color:#dc2626;font-size:13px;margin-top:6px">{{ errors.password }}</div>
          </div>

          <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:12px">
            <router-link to="/login" class="btn btn-ghost">Back</router-link>
            <button class="btn btn-primary" type="submit">Create account</button>
          </div>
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
const name = ref('')
const email = ref('')
const password = ref('')
const errors = reactive({name:null,email:null,password:null})

function toast(message,type='info',duration=3500){
  window.dispatchEvent(new CustomEvent('tixhub:toast',{detail:{message,type,duration}}))
}

function validate(){
  errors.name=null;errors.email=null;errors.password=null
  let ok=true
  if(!name.value){errors.name='Name is required';ok=false}
  if(!email.value){errors.email='Email is required';ok=false}
  if(!password.value || password.value.length<6){errors.password='Password must be at least 6 characters';ok=false}
  return ok
}

function onSubmit(){
  if(!validate()) return
  const res = auth.signup({name: name.value, email: email.value, password: password.value})
  if(!res.ok){
    toast(res.error,'error')
    return
  }
  toast('Account created and signed in','success')
  router.push('/dashboard')
}
</script>
