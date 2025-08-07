<!-- pages/dashboard.vue -->
<template>
  <div class="p-6 space-y-6">
    <!-- 1) Tarjetas resumen -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <!-- Leads abiertos -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
        <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
          <InboxIcon class="w-6 h-6 text-purple-600 dark:text-purple-300"/>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-300">Leads abiertos</p>
        <p class="text-3xl font-bold text-gray-900 dark:text-gray-300">{{ openLeads }}</p>
      </div>

      <!-- Nuevos leads -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
        <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
          <PlusCircleIcon class="w-6 h-6 text-purple-600 dark:text-purple-300"/>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-300">Nuevos leads</p>
        <p class="text-3xl font-bold text-gray-900 dark:text-gray-300">{{ newLeads }}</p>
      </div>

      <!-- Leads cerrados -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
        <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
          <CheckCircleIcon class="w-6 h-6 text-purple-600 dark:text-purple-300"/>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-300">Leads cerrados</p>
        <p class="text-3xl font-bold text-gray-900 dark:text-gray-300">{{ closedLeads }}</p>
      </div>

      <!-- Conversión global -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
        <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
          <ArrowTrendingUpIcon class="w-6 h-6 text-purple-600 dark:text-purple-300"/>
        </div>
        <p class="text-2xl font-semibold text-gray-900 dark:text-gray-300">Conversión global</p>
        <p class="text-3xl font-bold text-gray-900 dark:text-gray-300">{{ globalConversion }}</p>
      </div>
    </div>

    <!-- 2) Funnel / Top 3 Asesores / Top Canal -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Mini-Funnel estilizado -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-300 mb-4">Mini-Funnel</h3>
        <svg viewBox="0 0 400 200" class="w-full h-48">
          <polygon points="20,10 380,10 320,60 80,60" fill="rgba(147,51,234,0.8)" />
          <polygon points="80,60 320,60 300,110 100,110" fill="rgba(147,51,234,0.7)" />
          <polygon points="100,110 300,110 280,160 120,160" fill="rgba(147,51,234,0.6)" />
          <polygon points="120,160 280,160 260,190 140,190" fill="rgba(147,51,234,0.5)" />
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

      <!-- Top 3 Asesores -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-300 mb-4">Top 3 asesores</h3>
        <div class="space-y-6 mb-4">
          <div v-for="(a, i) in topAsesores" :key="i">
            <p class="text-lg font-medium text-gray-900 dark:text-gray-300 mb-2">{{ a.name }}</p>
            <div class="w-full bg-purple-100 dark:bg-purple-900 rounded-full h-5 overflow-hidden">
              <div
                class="bg-purple-600 dark:bg-purple-400 h-5 rounded-full"
                :style="{ width: a.percent + '%' }"
              ></div>
            </div>
          </div>
        </div>
        <NuxtLink
          to="/asesores"
          class="inline-block px-4 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full font-medium"
        >
          Ver todos
        </NuxtLink>
      </div>

      <!-- Top Canal -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-300 mb-4">Top Canal</h3>
        <div class="flex items-start">
          <div class="w-2/3 h-64">
            <PieChart :data="topCanalData" />
          </div>
          <ul class="ml-4 space-y-2 text-lg text-gray-900 dark:text-gray-300">
            <li v-for="(lbl, i) in topCanalData.labels" :key="i">{{ lbl }}</li>
          </ul>
        </div>
        <NuxtLink
          to="/capacitacion"
          class="mt-4 inline-block px-4 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full font-medium"
        >
          Ver todos
        </NuxtLink>
      </div>
    </div>

    <!-- 3+4) Próximas visitas y recorridos -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Próximas visitas -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-300 mb-4">Próximas visitas</h3>
        <div class="h-72">
          <LineChart :data="visitsData" />
        </div>
      </div>

      <!-- Próximos recorridos -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-300 mb-4">Próximos recorridos</h3>
        <table class="w-full text-left">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
              <th class="py-2 text-gray-900 dark:text-gray-300">Fecha / Hora</th>
              <th class="py-2 text-gray-900 dark:text-gray-300">Asesor</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(t, i) in upcomingTours"
              :key="i"
              class="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <td class="py-2 text-lg text-gray-900 dark:text-gray-300">{{ t.datetime }}</td>
              <td class="py-2 text-lg text-gray-900 dark:text-gray-300">{{ t.advisor }}</td>
            </tr>
          </tbody>
        </table>
        <NuxtLink
          to="/seguimiento?tab=recorridos"
          class="mt-4 inline-block px-4 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full font-medium"
        >
          Ver todos
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import LineChart  from '~/components/charts/LineChart.vue'
import PieChart   from '~/components/charts/PieChart.vue'
import {
  InboxIcon,
  PlusCircleIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon
} from '@heroicons/vue/24/outline'

const openLeads        = ref(100)
const newLeads         = ref(16)
const closedLeads      = ref(4)
const globalConversion = ref('+6,2%')

const topAsesores = ref([
  { name: 'Ana López',  percent: 75 },
  { name: 'Juan Pérez', percent: 60 },
  { name: 'María Ruiz',  percent: 45 }
])

const topCanalData = ref({
  labels: ['Web','Google','Facebook'],
  datasets: [{
    data: [55,30,15],
    backgroundColor: ['#8B5CF6','#6366F1','#4ADE80']
  }]
})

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

const upcomingTours = ref([
  { datetime: '20 jul · 12:30', advisor: 'Ana López' },
  { datetime: '20 jul · 15:00', advisor: 'Juan Pérez' },
  { datetime: '21 jul · 10:45', advisor: 'Laura Gómez' },
  { datetime: '21 jul · 14:30', advisor: 'Ana López' }
])
</script>
