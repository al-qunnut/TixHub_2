<template>
  <div class="dashboard-wrapper">
    <div class="container" style="padding:48px 24px;">
      <!-- Header -->
      <div class="dashboard-header">
        <div class="header-content">
          <h2 class="page-title">Dashboard</h2>
          <p class="page-subtitle">Welcome back! Here's your ticket overview</p>
        </div>
        <div class="header-actions">
          <router-link to="/tickets" class="btn btn-ghost">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            Manage Tickets
          </router-link>
          <button class="btn btn-ghost" @click="onLogout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card stat-card--total">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
              <polyline points="13 2 13 9 20 9"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.total }}</div>
            <div class="stat-label">Total Tickets</div>
          </div>
          <div class="stat-decoration"></div>
        </div>

        <div class="stat-card stat-card--open">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.open }}</div>
            <div class="stat-label">Open Tickets</div>
          </div>
          <div class="stat-decoration"></div>
        </div>

        <div class="stat-card stat-card--resolved">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.resolved }}</div>
            <div class="stat-label">Resolved Tickets</div>
          </div>
          <div class="stat-decoration"></div>
        </div>
      </div>

      <!-- Quick Insights -->
      <div class="insights-section">
        <h3 class="section-title">Quick Insights</h3>
        <div class="insights-grid">
          <div class="insight-card">
            <div class="insight-header">
              <span class="insight-badge">Success Rate</span>
            </div>
            <div class="insight-value">{{ successRate }}%</div>
            <div class="insight-description">
              Tickets successfully resolved
            </div>
          </div>

          <div class="insight-card">
            <div class="insight-header">
              <span class="insight-badge">In Progress</span>
            </div>
            <div class="insight-value">{{ stats.open }}</div>
            <div class="insight-description">
              Tickets awaiting resolution
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import tickets from '../services/tickets'
import auth from '../services/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const stats = ref({total:0, open:0, resolved:0})

const successRate = computed(() => {
  if (stats.value.total === 0) return 0
  return Math.round((stats.value.resolved / stats.value.total) * 100)
})

function load(){
  stats.value = tickets.stats()
}

function toast(message, type='info'){ 
  window.dispatchEvent(new CustomEvent('tixhub:toast', {detail:{message, type}})) 
}

function onLogout(){
  auth.logout()
  toast('Logged out successfully', 'info')
  router.push('/login')
}

onMounted(load)
</script>

<style scoped>
.dashboard-wrapper{
  min-height: calc(100vh - 200px);
  background: linear-gradient(180deg, rgba(11,110,246,0.02) 0%, transparent 50%);
}

.dashboard-header{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;
  gap: 24px;
}

.header-content{
  flex: 1;
}

.page-title{
  margin: 0;
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--dark);
  letter-spacing: -1px;
  background: linear-gradient(135deg, var(--blue-600), var(--blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-subtitle{
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 1.05rem;
}

.header-actions{
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.stats-grid{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 48px;
}

.stat-card{
  position: relative;
  background: white;
  padding: 32px;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 16px rgba(2,6,23,0.06);
  border: 1px solid rgba(2,6,23,0.04);
  display: flex;
  align-items: center;
  gap: 20px;
  overflow: hidden;
  transition: var(--transition);
}

.stat-card:hover{
  transform: translateY(-6px);
  box-shadow: 0 16px 48px rgba(2,6,23,0.12);
}

.stat-card::before{
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--blue), var(--blue-600));
}

.stat-card--open::before{
  background: linear-gradient(90deg, #3b82f6, #2563eb);
}

.stat-card--resolved::before{
  background: linear-gradient(90deg, #10b981, #059669);
}

.stat-icon{
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--blue-50), var(--blue-100));
  color: var(--blue-600);
  flex-shrink: 0;
}

.stat-card--open .stat-icon{
  background: linear-gradient(135deg, #dbeafe, #bfdbfe);
  color: #3b82f6;
}

.stat-card--resolved .stat-icon{
  background: linear-gradient(135deg, #d1fae5, #a7f3d0);
  color: #10b981;
}

.stat-content{
  flex: 1;
}

.stat-value{
  font-size: 3rem;
  font-weight: 900;
  color: var(--dark);
  line-height: 1;
  margin-bottom: 8px;
}

.stat-label{
  color: var(--muted);
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-decoration{
  position: absolute;
  right: -30px;
  bottom: -30px;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(11,110,246,0.05), transparent);
  filter: blur(30px);
  pointer-events: none;
}

.insights-section{
  margin-top: 48px;
}

.section-title{
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--dark);
  margin: 0 0 24px;
}

.insights-grid{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.insight-card{
  background: white;
  padding: 28px;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 16px rgba(2,6,23,0.06);
  border: 1px solid rgba(2,6,23,0.04);
  transition: var(--transition);
}

.insight-card:hover{
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(2,6,23,0.1);
  border-color: rgba(11,110,246,0.15);
}

.insight-header{
  margin-bottom: 16px;
}

.insight-badge{
  display: inline-flex;
  padding: 6px 12px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--blue-50), var(--blue-100));
  color: var(--blue-600);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.insight-value{
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--blue-600);
  margin-bottom: 8px;
}

.insight-description{
  color: var(--muted);
  font-size: 14px;
  line-height: 1.5;
}

@media (max-width: 768px){
  .dashboard-header{
    flex-direction: column;
    align-items: flex-start;
  }
  
  .page-title{
    font-size: 2rem;
  }
  
  .header-actions{
    width: 100%;
  }
  
  .header-actions .btn{
    flex: 1;
    justify-content: center;
  }
  
  .stats-grid{
    grid-template-columns: 1fr;
  }
  
  .insights-grid{
    grid-template-columns: 1fr;
  }
}
</style>