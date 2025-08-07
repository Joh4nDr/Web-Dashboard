<!-- pages/seguimiento.vue -->
<template>
  <div class="p-6 space-y-6 bg-gray-50 dark:bg-gray-900">
    <!-- 1) Título -->
    <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100">Seguimiento</h2>

    <!-- 2) Pills -->
    <div class="bg-white dark:bg-gray-800 rounded-full shadow flex w-full max-w-md mx-auto mb-6">
      <button
        @click="viewType = 'comentarios'; selectedThird = 'Lead'"
        :class="viewType==='comentarios'
          ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300'
          : 'text-gray-600 dark:text-gray-300'"
        class="flex-1 py-2 rounded-full font-medium transition-colors"
      >
        Comentarios
      </button>
      <button
        @click="viewType = 'recorridos'; selectedThird = 'Cliente'"
        :class="viewType==='recorridos'
          ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300'
          : 'text-gray-600 dark:text-gray-300'"
        class="flex-1 py-2 rounded-full font-medium transition-colors"
      >
        Recorridos
      </button>
    </div>

    <!-- 3) Filtros -->
    <div class="flex flex-wrap items-center gap-4 mb-6">
      <select
        v-model="selectedDate"
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
      >
        <option>Fecha</option>
      </select>
      <select
        v-model="selectedAdvisor"
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
      >
        <option>Asesor</option>
      </select>
      <select
        v-model="selectedThird"
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
      >
        <option v-if="viewType==='comentarios'">Lead</option>
        <option v-else>Cliente</option>
      </select>
    </div>

    <!-- 4) Cards -->
    <template v-if="viewType==='comentarios'">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(c, i) in comments"
          :key="i"
          class="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6"
        >
          <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Comentario de {{ c.author }}
          </h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Asesor: {{ c.advisor }} &nbsp;|&nbsp;
            Lead: {{ c.lead }} &nbsp;|&nbsp;
            Fecha: {{ c.datetime }}
          </p>
          <p class="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3 overflow-hidden">
            {{ c.text }}
          </p>
          <button
            @click="openDetail(c)"
            class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
          >
            Ver detalle
          </button>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(r, i) in recorridos"
          :key="i"
          class="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6"
        >
          <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Recorrido con {{ r.client }}
          </h3>
          <p class="text-sm text-gray-700 dark:text-gray-300 mb-1">
            <span class="font-medium">Cliente:</span> {{ r.client }}
          </p>
          <p class="text-sm text-gray-700 dark:text-gray-300 mb-1">
            <span class="font-medium">Propiedad:</span> {{ r.property }}
          </p>
          <p class="text-sm text-gray-700 dark:text-gray-300 mb-1">
            <span class="font-medium">Fecha:</span> {{ r.date }}
          </p>
          <p class="text-sm text-gray-700 dark:text-gray-300 mb-4">
            <span class="font-medium">Hora:</span> {{ r.time }}
          </p>
          <button
            @click="openDetail(r)"
            class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
          >
            Ver detalle
          </button>
        </div>
      </div>
    </template>

    <!-- 5) Modal detalle -->
    <div
      v-if="showDetailModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-2xl p-6 text-gray-900 dark:text-gray-100">
        <!-- Header -->
        <div class="flex items-center space-x-3 mb-4">
          <div class="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                v-if="viewType==='comentarios'"
                d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z"
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              />
              <path
                v-else
                d="M17 8h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V10a2 2 0 012-2h2"
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              />
              <circle
                v-else
                cx="12" cy="13" r="3"
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              />
            </svg>
          </div>
          <h3 class="text-xl font-bold">
            {{ viewType==='comentarios'
               ? `Comentario de ${selectedComment.author}`
               : 'Detalle de recorrido' }}
          </h3>
        </div>
        <hr class="border-gray-300 dark:border-gray-700 mb-4"/>

        <!-- Metadatos -->
        <div
          v-if="viewType==='comentarios'"
          class="grid grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300 mb-4"
        >
          <div><span class="font-medium">Asesor:</span> {{ selectedComment.advisor }}</div>
          <div><span class="font-medium">Lead:</span> {{ selectedComment.lead }}</div>
          <div class="col-span-2"><span class="font-medium">Fecha:</span> {{ selectedComment.datetime }}</div>
        </div>
        <div
          v-else
          class="grid grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300 mb-4"
        >
          <div><span class="font-medium">Cliente:</span> {{ selectedComment.client }}</div>
          <div><span class="font-medium">Asesor:</span> {{ selectedComment.advisor }}</div>
          <div><span class="font-medium">Propiedad:</span> {{ selectedComment.property }}</div>
          <div><span class="font-medium">Fecha:</span> {{ selectedComment.date }}</div>
          <div><span class="font-medium">Hora:</span> {{ selectedComment.time }}</div>
        </div>
        <hr class="border-gray-300 dark:border-gray-700 mb-4"/>

        <!-- Contenido completo -->
        <div
          v-if="viewType==='comentarios'"
          class="text-gray-800 dark:text-gray-200 whitespace-pre-wrap overflow-y-auto mb-6"
        >
          {{ selectedComment.text }}
        </div>
        <div v-else class="text-gray-800 dark:text-gray-200 mb-6">
          <p class="font-semibold mb-2">Notas del recorrido:</p>
          <ul class="list-disc list-inside space-y-1">
            <li v-for="(n, idx) in selectedComment.notes" :key="idx">{{ n }}</li>
          </ul>
        </div>

        <!-- Botones -->
        <div class="flex justify-end space-x-3">
          <button
            class="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-lg transition-colors"
          >
            {{ viewType==='comentarios' ? 'Editar comentario' : 'Reagendar' }}
          </button>
          <button
            @click="viewType==='comentarios' ? deleteComment() : deleteRecorrido()"
            class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            {{ viewType==='comentarios' ? 'Eliminar' : 'Cancelar' }}
          </button>
          <button
            @click="closeDetail"
            class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useHead } from '#imports'

useHead({
  title: 'Seguimiento - Virture CRM',
  meta: [{ name: 'description', content: 'Comentarios y recorridos de leads' }]
})

// Vista activa y filtros
const viewType        = ref('comentarios') // 'comentarios' | 'recorridos'
const selectedDate    = ref('Fecha')
const selectedAdvisor = ref('Asesor')
const selectedThird   = ref('Lead')

// Datos de ejemplo
const comments = ref([
  {
    author:   'Ana López',
    advisor:  'Ana López',
    lead:     'Carlos Moza',
    datetime: '10 jul 2025 · 13:40',
    text: `Hola Carlos, estuve revisando tu solicitud y veo que necesitas más información sobre los acabados de la sala de juntas...

1. Piso: mármol travertino, madera de nogal.
2. Muros: pintura vinílica blanca o revestimiento texturizado.

Quedo atento a tus comentarios.`
  }
])

const recorridos = ref([
  {
    client:   'Ale Sergi',
    advisor:  'Ana López',
    property: 'Residencial Uno1',
    date:     '14 jul 2025',
    time:     '5:00 p.m.',
    notes: [
      'Revisar acabados',
      'Mostrar sala de juntas',
      'Confirmar fecha de entrega'
    ]
  }
])

// Modal detalle
const showDetailModal = ref(false)
const selectedComment  = ref(null)

function openDetail(item) {
  selectedComment.value = item
  showDetailModal.value = true
}

function closeDetail() {
  showDetailModal.value = false
  selectedComment.value = null
}

function deleteComment() {
  comments.value = comments.value.filter(c => c !== selectedComment.value)
  closeDetail()
}

function deleteRecorrido() {
  if (confirm('¿Seguro que deseas cancelar este recorrido?')) {
    recorridos.value = recorridos.value.filter(r => r !== selectedComment.value)
    closeDetail()
  }
}
</script>
