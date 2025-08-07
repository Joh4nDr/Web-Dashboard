<!-- pages/asesores.vue -->
<template>
  <div class="p-6 space-y-8">
    <!-- Título -->
    <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100">Asesores</h2>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="(k,i) in kpis"
        :key="i"
        class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center space-y-3"
      >
        <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
          <component :is="k.icon" class="w-6 h-6 text-purple-600 dark:text-purple-300"/>
        </div>
        <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">{{ k.value }}</p>
        <p class="text-lg font-medium text-gray-700 dark:text-gray-300 text-center">{{ k.title }}</p>
      </div>
    </div>

    <!-- Desempeño y Distribución lado a lado -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Desempeño por asesor -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Desempeño por asesor</h3>
        <ul class="space-y-4">
          <li
            v-for="(p,i) in performance"
            :key="i"
            class="flex items-center space-x-4"
          >
            <div class="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              {{ p.name.split(' ').map(n=>n[0]).join('') }}
            </div>
            <div class="flex-1">
              <p class="font-medium text-gray-900 dark:text-gray-100">{{ p.name }}</p>
              <div class="h-3 bg-purple-200 dark:bg-purple-700 rounded mt-1 overflow-hidden">
                <div class="h-full bg-purple-600" :style="{ width: p.score + '%' }"></div>
              </div>
            </div>
            <p class="font-semibold text-gray-900 dark:text-gray-100">{{ p.score }}%</p>
          </li>
        </ul>
      </div>

      <!-- Distribución de conversión -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Distribución de conversión</h3>
        <div class="h-64">
          <DoughnutChart :data="convData" />
        </div>
      </div>
    </div>

    <!-- Tabla de asesores -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 overflow-auto">
      <table class="min-w-full text-sm text-left text-gray-700 dark:text-gray-300">
        <thead>
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <th class="px-4 py-2">Asesor</th>
            <th class="px-4 py-2">Leads</th>
            <th class="px-4 py-2">Conversión</th>
            <th class="px-4 py-2">Citas agendadas</th>
            <th class="px-4 py-2">Última actividad</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
          <tr
            v-for="(r,i) in table"
            :key="i"
            class="hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <td class="px-4 py-2">{{ r.name }}</td>
            <td class="px-4 py-2">{{ r.leads }}</td>
            <td class="px-4 py-2">{{ r.conv }}</td>
            <td class="px-4 py-2">{{ r.citas }}</td>
            <td class="px-4 py-2">{{ r.last }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useHead } from '#imports'
import DoughnutChart from '~/components/charts/DoughnutChart.vue'
import {
  UserGroupIcon,
  ChartBarIcon,
  StarIcon,
  UserPlusIcon
} from '@heroicons/vue/24/outline'

useHead({
  title: 'Asesores - Virture CRM',
  meta: [{ name: 'description', content: 'Desempeño de asesores' }]
})

// KPI Cards
const kpis = [
  {
    title: 'Total de asesores',
    value: 120,
    icon: UserGroupIcon
  },
  {
    title: 'Promedio de conversión',
    value: '28%',
    icon: ChartBarIcon
  },
  {
    title: 'Asesor top',
    value: 'Irene',
    icon: StarIcon
  },
  {
    title: 'Más leads',
    value: 'Carlos',
    icon: UserPlusIcon
  }
]

// Desempeño por asesor
const performance = [
  { name: 'Ana López',   score: 75 },
  { name: 'Juan Pérez',  score: 60 },
  { name: 'María Ruiz',  score: 85 },
  { name: 'Laura Gómez', score: 50 }
]

// Distribución de conversión
const convData = ref({
  labels: ['Alto','Medio','Bajo'],
  datasets: [{
    data: [40, 35, 25],
    backgroundColor: [
      'rgba(147,51,234,0.8)',
      'rgba(59,130,246,0.8)',
      'rgba(34,197,94,0.8)'
    ]
  }]
})

// Tabla de asesores
const table = [
  { name: 'Ana López',    leads: 45, conv: '28%', citas: 12, last: '21 jul 2025 · 15:30' },
  { name: 'Juan Pérez',   leads: 38, conv: '24%', citas:  8, last: '20 jul 2025 · 11:10' },
  { name: 'María Ruiz',   leads: 50, conv: '32%', citas: 15, last: '22 jul 2025 · 09:40' },
  { name: 'Laura Gómez',  leads: 30, conv: '20%', citas:  7, last: '19 jul 2025 · 14:30' },
  { name: 'Mateo Ruiz',   leads: 42, conv: '26%', citas: 10, last: '21 jul 2025 · 13:00' }
]
</script>
