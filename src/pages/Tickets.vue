<template>
  <div class="tickets-wrapper">
    <div class="container" style="padding:48px 24px;">
      <!-- Header -->
      <div class="page-header">
        <div class="header-content">
          <h2 class="page-title">Ticket Management</h2>
          <p class="page-subtitle">Create, edit and manage your support tickets</p>
        </div>
        <div class="header-actions">
          <router-link to="/dashboard" class="btn btn-ghost">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Dashboard
          </router-link>
        </div>
      </div>

      <div class="tickets-layout">
        <!-- Create/Edit Form -->
        <div class="form-section">
          <form @submit.prevent="onSave" class="ticket-form">
            <div class="form-header">
              <h3 class="form-title">
                <svg v-if="!editId" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                {{ editId ? 'Edit Ticket' : 'Create New Ticket' }}
              </h3>
              <span v-if="editId" class="edit-badge">Editing</span>
            </div>

            <div class="form-group">
              <label for="title">Ticket Title</label>
              <input 
                id="title"
                v-model="title" 
                type="text"
                placeholder="Enter ticket title..." 
                :class="{'input-error': errors.title}"
              />
              <div v-if="errors.title" class="error-message">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {{ errors.title }}
              </div>
            </div>

            <div class="form-group">
              <label for="description">Description</label>
              <textarea 
                id="description"
                v-model="description" 
                placeholder="Describe the ticket details..." 
                rows="5"
                :class="{'input-error': errors.description}"
              ></textarea>
              <div v-if="errors.description" class="error-message">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {{ errors.description }}
              </div>
            </div>

            <div class="form-actions">
              <button v-if="editId" class="btn btn-ghost" type="button" @click="onCancelEdit">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                Cancel
              </button>
              <button class="btn btn-primary" type="submit">
                <svg v-if="!editId" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                  <polyline points="17 21 17 13 7 13 7 21"></polyline>
                  <polyline points="7 3 7 8 15 8"></polyline>
                </svg>
                {{ editId ? 'Save Changes' : 'Create Ticket' }}
              </button>
            </div>
          </form>
        </div>

        <!-- Tickets List -->
        <div class="list-section">
          <div class="list-header">
            <h3 class="list-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
              </svg>
              All Tickets
            </h3>
            <div class="ticket-count">{{ tickets.length }} {{ tickets.length === 1 ? 'ticket' : 'tickets' }}</div>
          </div>

          <!-- Empty State -->
          <div v-if="tickets.length === 0" class="empty-state">
            <div class="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="9" x2="15" y2="9"></line>
                <line x1="9" y1="15" x2="15" y2="15"></line>
              </svg>
            </div>
            <h4 class="empty-title">No tickets yet</h4>
            <p class="empty-text">Create your first ticket using the form on the left</p>
          </div>

          <!-- Tickets Grid -->
          <div v-else class="tickets-grid">
            <div v-for="t in tickets" :key="t.id" class="ticket-card">
              <div class="ticket-header">
                <div class="ticket-status">
                  <span :class="['status-badge', `status-badge--${t.status}`]">
                    <span class="status-indicator"></span>
                    {{ t.status }}
                  </span>
                </div>
                <div class="ticket-actions">
                  <button class="action-btn action-btn--edit" @click="onEdit(t)" title="Edit ticket">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button class="action-btn action-btn--delete" @click="onDelete(t)" title="Delete ticket">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </div>
              <div class="ticket-body">
                <h4 class="ticket-title">{{ t.title }}</h4>
                <p class="ticket-description">{{ t.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import ticketsService from '../services/tickets'

const tickets = ref([])
const title = ref('')
const description = ref('')
const editId = ref(null)
const errors = reactive({title:null, description:null})

function load(){ 
  tickets.value = ticketsService.getAll() 
}

function toast(message, type='info'){ 
  window.dispatchEvent(new CustomEvent('tixhub:toast', {detail:{message, type}})) 
}

function validate(){ 
  errors.title = null
  errors.description = null
  let ok = true
  
  if(!title.value.trim()){
    errors.title = 'Title is required'
    ok = false
  }
  
  if(!description.value.trim()){
    errors.description = 'Description is required'
    ok = false
  }
  
  return ok
}

function onSave(){
  if(!validate()) return
  
  if(editId.value){
    ticketsService.update(editId.value, {title: title.value, description: description.value})
    toast('Ticket updated successfully', 'success')
  } else {
    ticketsService.create({title: title.value, description: description.value})
    toast('Ticket created successfully', 'success')
  }
  
  resetForm()
  load()
}

function onEdit(t){ 
  editId.value = t.id
  title.value = t.title
  description.value = t.description
  
  // Scroll to form on mobile
  if(window.innerWidth < 992){
    document.querySelector('.ticket-form')?.scrollIntoView({behavior: 'smooth', block: 'start'})
  }
}

function onCancelEdit(){ 
  resetForm() 
}

function onDelete(t){
  if(!confirm('Are you sure you want to delete this ticket? This action cannot be undone.')) return
  
  ticketsService.remove(t.id)
  toast('Ticket deleted successfully', 'success')
  
  if(editId.value === t.id){
    resetForm()
  }
  
  load()
}

function resetForm(){ 
  editId.value = null
  title.value = ''
  description.value = ''
  errors.title = null
  errors.description = null
}

onMounted(load)
</script>

<style scoped>
.tickets-wrapper{
  min-height: calc(100vh - 200px);
  background: linear-gradient(180deg, rgba(11,110,246,0.02) 0%, transparent 30%);
}

/* Page Header */
.page-header{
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
}

/* Layout */
.tickets-layout{
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 32px;
  align-items: start;
}

/* Form Section */
.form-section{
  position: sticky;
  top: 100px;
}

.ticket-form{
  background: white;
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: 0 4px 16px rgba(2,6,23,0.06);
  border: 1px solid rgba(2,6,23,0.04);
}

.form-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 2px solid rgba(11,110,246,0.1);
}

.form-title{
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--dark);
}

.form-title svg{
  color: var(--blue-600);
}

.edit-badge{
  display: inline-flex;
  padding: 4px 12px;
  border-radius: 999px;
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  color: #92400e;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-group{
  margin-bottom: 20px;
}

.form-group label{
  display: block;
  font-weight: 600;
  font-size: 14px;
  color: var(--dark);
  margin-bottom: 8px;
}

.form-group input,
.form-group textarea{
  width: 100%;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: 1.5px solid var(--border);
  background: #ffffff;
  font-size: 15px;
  font-family: inherit;
  color: var(--dark);
  outline: none;
  transition: var(--transition);
}

.form-group input:hover,
.form-group textarea:hover{
  border-color: var(--blue);
}

.form-group input:focus,
.form-group textarea:focus{
  border-color: var(--blue-600);
  box-shadow: 0 0 0 3px rgba(11,110,246,0.1);
}

.form-group input.input-error,
.form-group textarea.input-error{
  border-color: #dc2626;
  background: #fef2f2;
}

.form-group input.input-error:focus,
.form-group textarea.input-error:focus{
  box-shadow: 0 0 0 3px rgba(220,38,38,0.1);
}

.form-group textarea{
  resize: vertical;
  min-height: 120px;
}

.error-message{
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding: 8px 12px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: var(--radius-sm);
  color: #dc2626;
  font-size: 13px;
  font-weight: 600;
}

.form-actions{
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(2,6,23,0.06);
}

/* List Section */
.list-section{
  min-height: 400px;
}

.list-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.list-title{
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--dark);
}

.list-title svg{
  color: var(--blue-600);
}

.ticket-count{
  padding: 6px 14px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--blue-50), var(--blue-100));
  color: var(--blue-600);
  font-size: 13px;
  font-weight: 700;
}

/* Empty State */
.empty-state{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 32px;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 16px rgba(2,6,23,0.06);
  border: 2px dashed rgba(11,110,246,0.2);
  text-align: center;
}

.empty-icon{
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--blue-50), var(--blue-100));
  color: var(--blue-600);
  margin-bottom: 20px;
}

.empty-title{
  margin: 0 0 8px;
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--dark);
}

.empty-text{
  margin: 0;
  color: var(--muted);
  font-size: 15px;
}

/* Tickets Grid */
.tickets-grid{
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ticket-card{
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 16px rgba(2,6,23,0.06);
  border: 1px solid rgba(2,6,23,0.04);
  overflow: hidden;
  transition: var(--transition);
}

.ticket-card:hover{
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(2,6,23,0.1);
  border-color: rgba(11,110,246,0.15);
}

.ticket-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(135deg, rgba(11,110,246,0.03), rgba(11,110,246,0.01));
  border-bottom: 1px solid rgba(2,6,23,0.04);
}

.status-badge{
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-badge--open{
  background: var(--info-bg);
  color: var(--info);
}

.status-badge--resolved{
  background: var(--success-bg);
  color: var(--success);
}

.status-indicator{
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: pulse 2s ease-in-out infinite;
}

.ticket-actions{
  display: flex;
  gap: 8px;
}

.action-btn{
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  cursor: pointer;
  transition: var(--transition);
}

.action-btn--edit{
  color: var(--blue-600);
}

.action-btn--edit:hover{
  background: var(--blue-50);
  transform: scale(1.1);
}

.action-btn--delete{
  color: #dc2626;
}

.action-btn--delete:hover{
  background: #fef2f2;
  transform: scale(1.1);
}

.ticket-body{
  padding: 20px;
}

.ticket-title{
  margin: 0 0 12px;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--dark);
  line-height: 1.4;
}

.ticket-description{
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
}

/* Responsive */
@media (max-width: 1200px){
  .tickets-layout{
    grid-template-columns: 1fr;
  }
  
  .form-section{
    position: static;
  }
}

@media (max-width: 768px){
  .page-header{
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
  
  .ticket-form{
    padding: 24px;
  }
  
  .form-actions{
    flex-direction: column-reverse;
  }
  
  .form-actions .btn{
    width: 100%;
    justify-content: center;
  }
  
  .ticket-header{
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .ticket-actions{
    width: 100%;
    justify-content: flex-end;
  }
}
</style>