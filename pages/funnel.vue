<!-- pages/funnel.vue -->
<template>
  <main class="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
    <div class="p-6 space-y-6 overflow-y-auto">
      <!-- Título -->
      <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100">Funnel de ventas</h2>

      <!-- 2) KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(k, i) in kpis"
          :key="i"
          class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center space-y-3"
        >
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
            <component :is="k.icon" class="w-6 h-6 text-purple-600 dark:text-purple-300"/>
          </div>
          <!-- Valor destacado -->
          <p class="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
            {{ k.value }}
          </p>
          <!-- Título -->
          <p class="text-lg font-semibold text-gray-700 dark:text-gray-300">
            {{ k.title }}
          </p>
          <!-- Diferencia -->
          <p
            :class="[
              'font-medium text-base',
              k.diff.startsWith('+') ? 'text-green-600' : 'text-red-600'
            ]"
          >
            {{ k.diff }} desde ayer
          </p>
        </div>
      </div>

      <!-- 3) Funnel / Ranking / Canal -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Mini-Funnel -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Mini-Funnel</h3>
          <svg viewBox="0 0 400 250" class="w-full h-64">
            <polygon points="20,10 380,10 330,70 70,70" fill="rgba(147,51,234,0.8)" />
            <polygon points="70,70 330,70 300,130 100,130" fill="rgba(147,51,234,0.7)" />
            <polygon points="100,130 300,130 260,190 140,190" fill="rgba(147,51,234,0.6)" />
            <polygon points="140,190 260,190 240,240 160,240" fill="rgba(147,51,234,0.5)" />
            <text x="200" y="40"  text-anchor="middle" fill="white" font-size="18">Por contactar</text>
            <text x="200" y="100" text-anchor="middle" fill="white" font-size="18">En seguimiento</text>
            <text x="200" y="160" text-anchor="middle" fill="white" font-size="18">Cita agendada</text>
            <text x="200" y="220" text-anchor="middle" fill="white" font-size="18">Cierre</text>
          </svg>
          <div class="mt-4 text-sm text-gray-600 dark:text-gray-400">
            <span>Conversión total: 40%</span>
            <span class="ml-4">Tiempo promedio: 5 días</span>
          </div>
          <NuxtLink
            to="/funnel"
            class="mt-4 inline-block px-4 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full font-medium"
          >
            Ver todo
          </NuxtLink>
        </div>

        <!-- Ranking Asesores -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Ranking asesores</h3>
          <ul class="space-y-6 mb-6">
            <li
              v-for="(r, i) in ranking"
              :key="i"
              class="flex items-center space-x-6"
            >
              <!-- Avatar -->
              <div class="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                {{ r.name.split(' ').map(n => n[0]).join('') }}
              </div>
              <!-- Nombre + barra -->
              <div class="flex-1">
                <p class="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">{{ r.name }}</p>
                <div class="h-4 bg-purple-200 dark:bg-purple-700 rounded-full overflow-hidden">
                  <div
                    class="h-full bg-purple-600"
                    :style="{ width: r.score + '%' }"
                  ></div>
                </div>
              </div>
              <!-- Porcentaje -->
              <p class="text-lg font-semibold text-gray-900 dark:text-gray-100">{{ r.score }}%</p>
            </li>
          </ul>
          <NuxtLink
            to="/asesores"
            class="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full font-medium"
          >
            Ver todos
          </NuxtLink>
        </div>
        
        <!-- Top Canal -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Top Canal</h3>
          <div class="flex justify-center">
            <div class="w-full md:w-3/4 lg:w-1/2 h-64">
              <PieChart :data="channelData" />
            </div>
          </div>
          <NuxtLink
            to="/capacitacion"
            class="mt-6 block text-center px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full font-medium"
          >
            Ver más
          </NuxtLink>
        </div>
      </div>

      <!-- 4) Visitas y recorridos -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Próximas visitas</h3>
          <div class="h-64">
            <LineChart :data="visitsData" />
          </div>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Próximos recorridos</h3>
          <table class="w-full text-left text-gray-700 dark:text-gray-300">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="py-2">Fecha / Hora</th>
                <th class="py-2">Asesor</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr
                v-for="(t,i) in tours"
                :key="i"
                class="hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td class="py-2">{{ t.date }} · {{ t.time }}</td>
                <td class="py-2">{{ t.who }}</td>
              </tr>
            </tbody>
          </table>
          <NuxtLink
            to="/seguimiento"
            class="mt-4 inline-block px-4 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full font-medium"
          >
            Ver todos
          </NuxtLink>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { useHead } from '#imports'
import { ref } from 'vue'
import LineChart from '~/components/charts/LineChart.vue'
import PieChart  from '~/components/charts/PieChart.vue'
import {
  ChartBarIcon,
  PlusCircleIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from '@heroicons/vue/24/outline'

useHead({
  title: 'Funnel de ventas - Virture CRM',
  meta: [{ name: 'description', content: 'Análisis del funnel de ventas' }]
})

// KPIs con iconos adecuados
const kpis = [
  { title: 'Leads activos',  value: 100, diff: '+5%', icon: ChartBarIcon },
  { title: 'Leads nuevos',   value:  16, diff: '+2%', icon: PlusCircleIcon },
  { title: 'Leads cerrados', value:   4, diff: '-1%', icon: CheckCircleIcon },
  { title: 'Leads vencidos', value:   6, diff: '0%',  icon: ExclamationCircleIcon }
]

// Ranking de asesores
const ranking = [
  { name: 'Ana López',   score: 50 },
  { name: 'Juan Pérez',  score: 40 },
  { name: 'María Ruiz',  score: 30 },
  { name: 'Laura Gómez', score: 20 }
]

// Datos para el chart de canal
const channelData = ref({
  labels: ['Web','Google','Facebook'],
  datasets: [{
    data: [60,25,15],
    backgroundColor: ['#8B5CF6','#6366F1','#4ADE80']
  }]
})

// Datos de visitas
const visitsData = ref({
  labels: [0,1,2,3,4,5,6,7],
  datasets: [{
    label: 'Visitas',
    data: [1,0,9,6,8,4,9,7],
    borderColor: 'rgb(99,102,241)',
    backgroundColor: 'rgba(99,102,241,0.1)',
    tension: 0.4
  }]
})

// Lista de próximos recorridos
const tours = [
  { date: '20 jul', time: '12:30', who: 'Ana López' },
  { date: '20 jul', time: '15:00', who: 'Juan Pérez' },
  { date: '21 jul', time: '10:45', who: 'María Ruiz' },
  { date: '21 jul', time: '14:30', who: 'Ana López' }
]
</script>
