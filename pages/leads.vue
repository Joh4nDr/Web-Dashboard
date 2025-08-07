<!-- pages/leads.vue -->
<template>
  <div class="p-6 overflow-y-auto space-y-6">
    <!-- 1) Título + Botón -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
      <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100">Leads</h2>
      <button
        @click="openModal"
        class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2"
      >
        <span>Nuevo lead</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
        </svg>
      </button>
    </div>

    <!-- 2) Filtros -->
    <div class="flex flex-col md:flex-row items-start md:items-center md:space-x-4 space-y-2 md:space-y-0 mb-6">
      <input
        type="text"
        placeholder="Buscar"
        class="w-full md:w-64 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 placeholder-purple-600 dark:placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-300 dark:focus:ring-purple-600 border-none"
      />
      <select
        v-model="selectedFilter"
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
      >
        <option>Últimos 7 días</option>
        <option>Últimos 30 días</option>
        <option>Últimos 90 días</option>
      </select>
      <select
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
      >
        <option>Asesor</option>
        <option>Todos</option>
      </select>
      <select
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
      >
        <option>Estado</option>
        <option>En seguimiento</option>
        <option>Cerrado</option>
      </select>
    </div>

    <!-- 3) Modal "Nuevo lead" -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full sm:w-2/3 md:w-1/2 lg:w-1/3">
        <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">Añadir lead</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Nombre</label>
            <input
              v-model="newLead.name"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
            />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Correo electrónico</label>
            <input
              v-model="newLead.email"
              type="email"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
            />
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Teléfono</label>
              <input
                v-model="newLead.phone"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Origen</label>
              <select
                v-model="newLead.origin"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
              >
                <option value="" disabled>Selecciona origen</option>
                <option>Web</option>
                <option>Facebook</option>
                <option>YouTube</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Asesor</label>
            <select
              v-model="newLead.advisor"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
            >
              <option value="" disabled>Selecciona asesor</option>
              <option>Asesor 1</option>
              <option>Asesor 2</option>
            </select>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Propiedad de interés</label>
              <select
                v-model="newLead.interested"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
              >
                <option value="" disabled>Selecciona propiedad</option>
                <option>Casa 1</option>
                <option>Casa 2</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Estado Inicial</label>
              <select
                v-model="newLead.status"
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-300"
              >
                <option value="" disabled>Selecciona estado</option>
                <option>En seguimiento</option>
                <option>Cerrado</option>
                <option>Perdido</option>
              </select>
            </div>
          </div>
        </div>
        <div class="mt-6 flex justify-end space-x-3">
          <button
            @click="closeModal"
            class="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
          >Cancelar</button>
          <button
            @click="addLead"
            class="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white"
          >Crear Lead</button>
        </div>
      </div>
    </div>

    <!-- 4) Grid de Leads -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="lead in leads"
        :key="lead.id"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center space-x-3">
            <div
              class="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold"
            >{{ lead.initials }}</div>
            <div>
              <h3 class="font-semibold text-gray-900 dark:text-gray-100">{{ lead.name }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">Origen: {{ lead.origin }}</p>
            </div>
          </div>
          <div v-if="lead.broker">
            <span class="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 text-xs px-2 py-1 rounded font-medium">Broker</span>
          </div>
        </div>
        <div class="space-y-2 mb-4">
          <div>
            <span class="text-sm font-medium text-gray-500 dark:text-gray-400">Asesor</span>
            <p class="text-sm text-gray-900 dark:text-gray-100">{{ lead.advisor }}</p>
          </div>
          <div>
            <span class="text-sm font-medium text-gray-500 dark:text-gray-400">Último comentario</span>
            <p class="text-sm text-gray-900 dark:text-gray-100">{{ lead.lastComment }}</p>
          </div>
          <div>
            <span class="text-sm font-medium text-gray-500 dark:text-gray-400">Interesado en</span>
            <p class="text-sm text-gray-900 dark:text-gray-100">{{ lead.interested }}</p>
          </div>
          <div>
            <span class="text-sm font-medium text-gray-500 dark:text-gray-400">Estado</span>
            <p class="text-sm text-gray-900 dark:text-gray-100">{{ lead.status }}</p>
          </div>
        </div>
        <div class="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
          <div class="flex items-center space-x-1">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span>Perfil app</span>
            <span class="font-medium">{{ lead.perfil }}</span>
          </div>
          <div class="flex items-center space-x-1">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 0 0 6 0zm5 2a2 2 0 11-4 0 2 2 0 0 0 4 0zm-4 5a4 4 0 0 0-8 0v3h8v-3z"/>
            </svg>
            <span>Cultivo</span>
            <span class="font-medium">{{ lead.cultivo }}</span>
          </div>
          <div class="flex items-center space-x-1">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6 2a1 1 0...
            "/>
            </svg>
            <span>Agenda</span>
            <span class="font-medium">{{ lead.agenda }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useHead } from '#imports'

useHead({
  title: 'Leads - Virture CRM',
  meta: [{ name: 'description', content: 'Gestión de leads' }]
})

// Filtros y lista
const selectedFilter = ref('Últimos 7 días')
const leads = ref([
  {
    id: 1,
    name: 'Jorge',
    initials: 'MH',
    origin: 'Web',
    advisor: 'Nombre asesor',
    lastComment: 'Comentario',
    interested: 'Casa 3',
    status: 'En seguimiento',
    perfil: '20%',
    cultivo: '8 sms',
    agenda: '4 días',
    broker: true
  }
])

// Modal y creación
const showModal = ref(false)
const newLead = reactive({
  name: '',
  email: '',
  phone: '',
  origin: '',
  advisor: '',
  interested: '',
  status: ''
})

function openModal() { showModal.value = true }
function closeModal() {
  showModal.value = false
  Object.assign(newLead, {
    name: '', email: '', phone: '',
    origin: '', advisor: '',
    interested: '', status: ''
  })
}
function addLead() {
  const id = leads.value.length + 1
  const initials = newLead.name
    .split(' ')
    .map(w => w[0]?.toUpperCase())
    .join('')
    .slice(0, 2)

  leads.value.push({
    id,
    name: newLead.name,
    initials,
    origin: newLead.origin,
    advisor: newLead.advisor,
    lastComment: '',
    interested: newLead.interested,
    status: newLead.status,
    perfil: '0%',
    cultivo: '0 sms',
    agenda: '0 días',
    broker: false
  })
  closeModal()
}
</script>
