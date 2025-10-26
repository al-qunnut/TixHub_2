
import { createRouter, createWebHistory } from 'vue-router'
import App from '../App.vue'
import Login from '../pages/Login.vue'
import Signup from '../pages/Signup.vue'
import Dashboard from '../pages/Dashboard.vue'
import Tickets from '../pages/Tickets.vue'
import auth from '../services/auth'

const requireAuth = (to, from, next) => {
  if(!auth.isAuthenticated()) return next('/login')
  next()
}

const routes = [
  { path: '/', name: 'Home', component: App },
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, beforeEnter: requireAuth },
  { path: '/tickets', name: 'Tickets', component: Tickets, beforeEnter: requireAuth },
  { path: '/get-started', redirect: '/signup' },
  // add more routes here as the app grows
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() { return { left: 0, top: 0 } }
})

export default router
