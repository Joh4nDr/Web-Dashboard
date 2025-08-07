<!-- pages/capacitacion.vue -->
<template>
  <div class="p-6 space-y-6 bg-gray-50 dark:bg-gray-900">
    <!-- 1) Título -->
    <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100">
      Medios de capacitación
    </h2>

    <!-- 2) Filtros -->
    <div class="flex flex-wrap items-center gap-4 mb-6">
      <select
        v-model="selectedRange"
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
      >
        <option>Rango de fechas</option>
      </select>
      <select
        v-model="selectedAdvisor"
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
      >
        <option>Asesor</option>
      </select>
      <select
        v-model="selectedChannel"
        class="px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
      >
        <option>Canal</option>
      </select>
    </div>

    <!-- 3) Top cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Leads totales
        </p>
        <p class="text-5xl font-bold text-gray-900 dark:text-gray-100">
          {{ leadsTotal }}
        </p>
      </div>
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Canal más efectivo
        </p>
        <p class="text-5xl font-bold text-gray-900 dark:text-gray-100">
          {{ topChannel }}
        </p>
      </div>
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Cambio vs previa
        </p>
        <p class="text-5xl font-bold text-green-500">
          {{ changePercent }}
        </p>
      </div>
    </div>

    <!-- 4) Charts row 1 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Leads por canal
        </p>
        <div class="flex items-center">
          <div class="w-2/3 h-64">
            <PieChart :data="pieData" />
          </div>
          <ul class="ml-6 space-y-2 text-lg text-gray-900 dark:text-gray-100">
            <li v-for="(lbl,i) in pieData.labels" :key="i">{{ lbl }}</li>
          </ul>
        </div>
      </div>
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Leads por desarrollo
        </p>
        <div class="h-64">
          <BarChart :data="barData" />
        </div>
      </div>
    </div>

    <!-- 5) Charts row 2 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <p class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Leads por fecha
      </p>
      <div class="h-64">
        <LineChart :data="lineData" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useHead } from '#imports'
import PieChart from '~/components/charts/PieChart.vue'
import BarChart from '~/components/charts/BarChart.vue'
import LineChart from '~/components/charts/LineChart.vue'

useHead({
  title: 'Medios de capacitación - Virture CRM',
  meta: [{ name: 'description', content: 'Análisis de medios de capacitación' }]
})

// Filtros
const selectedRange   = ref('Rango de fechas')
const selectedAdvisor = ref('Asesor')
const selectedChannel = ref('Canal')

// Métricas top
const leadsTotal    = ref(120)
const topChannel    = ref('Web')
const changePercent = ref('+5%')

// Datos para gráficas
const pieData = ref({
  labels: ['Web', 'Google', 'Facebook', 'YouTube'],
  datasets: [{
    data: [45, 25, 20, 10],
    backgroundColor: ['#8B5CF6','#6366F1','#4ADE80','#FBBF24']
  }]
})

const barData = ref({
  labels: ['Desarrollo A','Desarrollo B','Desarrollo C','Desarrollo D','Desarrollo E'],
  datasets: [{
    label: 'Leads',
    data: [10, 90, 50, 100, 95],
    backgroundColor: 'rgba(147,51,234,0.8)',
    borderColor: 'rgba(147,51,234,1)',
    borderWidth: 1
  }]
})

const lineData = ref({
  labels: Array.from({length:12}, (_,i) => i + 1),
  datasets: [{
    label: 'Leads',
    data: [5, 95, 55, 50, 60, 95, 80, 60, 30, 75, 25, 120],
    borderColor: 'rgba(147,51,234,1)',
    backgroundColor: 'rgba(147,51,234,0.1)',
    tension: 0.4,
    fill: true
  }]
})
</script>
