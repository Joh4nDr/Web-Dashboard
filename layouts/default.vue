<!-- layouts/default.vue -->
<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <!-- SIDEBAR -->
    <aside
      :class="[
        'bg-white dark:bg-gray-800 shadow-sm border-r dark:border-gray-700 transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      ]"
    >
      <!-- Usuario clickeable -->
      <button
        type="button"
        class="w-full text-left p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer focus:outline-none flex items-center space-x-3"
        @click.prevent
      >
        <div
          class="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold"
        >RR</div>
        <div v-if="!collapsed" class="flex flex-col">
          <p class="font-semibold text-gray-900 dark:text-gray-100">Ronald Richards</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">rr@virture.com</p>
        </div>
      </button>

      <!-- Navegación -->
      <nav class="p-4 overflow-y-auto">
        <p v-if="!collapsed" class="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-3">
          PÁGINAS
        </p>
        <ul class="space-y-1">
          <li>
            <NuxtLink
              to="/dashboard"
              class="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
            >
              <ChartBarIcon class="w-5 h-5"/>
              <span v-if="!collapsed" class="ml-3">Dashboard</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/leads"
              class="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
            >
              <FolderIcon class="w-5 h-5"/>
              <span v-if="!collapsed" class="ml-3">Leads</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/asesores"
              class="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
            >
              <UserGroupIcon class="w-5 h-5"/>
              <span v-if="!collapsed" class="ml-3">Asesores</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/funnel"
              class="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
            >
              <FunnelIcon class="w-5 h-5"/>
              <span v-if="!collapsed" class="ml-3">Funnel</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/seguimiento"
              class="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
            >
              <MagnifyingGlassIcon class="w-5 h-5"/>
              <span v-if="!collapsed" class="ml-3">Seguimiento</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/capacitacion"
              class="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
            >
              <AcademicCapIcon class="w-5 h-5"/>
              <span v-if="!collapsed" class="ml-3">Capacitación</span>
            </NuxtLink>
          </li>
        </ul>

        <div class="mt-8 pt-4 border-t dark:border-gray-700">
          <button
            class="w-full flex items-center px-3 py-2 space-x-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-700 rounded-lg"
          >
            <ArrowRightOnRectangleIcon class="w-5 h-5"/>
            <span v-if="!collapsed">Cerrar sesión</span>
          </button>
        </div>
      </nav>
    </aside>

    <!-- MAIN -->
    <main class="flex-1 flex flex-col">
      <!-- HEADER -->
      <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div class="grid grid-cols-3 items-center">
          <!-- Botón de colapso en el header -->
          <div class="flex items-center">
            <Bars3Icon
              class="w-6 h-6 text-gray-600 dark:text-gray-300 cursor-pointer"
              @click="collapsed = !collapsed"
            />
          </div>
          <!-- Título con Tex Me One -->
          <h1 class="text-4xl font-texmeone text-purple-600 dark:text-purple-400 text-center">
            Virture
          </h1>
          <div class="flex justify-end items-center space-x-4">
            <!-- Toggle dark/light -->
            <button
              @click="toggleDark"
              class="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
            >
              <MoonIcon v-if="!isDark" class="w-6 h-6 text-gray-600 dark:text-gray-300"/>
              <SunIcon  v-else        class="w-6 h-6 text-yellow-500"/>
            </button>
            <button class="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <BellIcon class="w-6 h-6 text-gray-600 dark:text-gray-300"/>
            </button>
            <div
              class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold"
            >
              JC
            </div>
          </div>
        </div>
      </header>

      <!-- Contenido de cada página -->
      <div class="flex-1 overflow-y-auto">
        <NuxtPage/>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useHead } from '#imports'
import {
  ChartBarIcon,
  FolderIcon,
  UserGroupIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  AcademicCapIcon,
  ArrowRightOnRectangleIcon,
  MoonIcon,
  SunIcon,
  BellIcon,
  Bars3Icon
} from '@heroicons/vue/24/outline'

useHead({ title: 'Virture CRM' })

// Dark mode state
const isDark = ref(false)
onMounted(() => {
  isDark.value = localStorage.getItem('dark') === 'true'
  document.documentElement.classList.toggle('dark', isDark.value)
})
function toggleDark() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('dark', isDark.value)
}

// Sidebar collapse state
const collapsed = ref(false)
</script>
