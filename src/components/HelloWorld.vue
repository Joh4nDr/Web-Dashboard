<script setup>
import { ref } from 'vue'

defineProps({
  msg: String,
})

const count = ref(0)
</script>

<template>
  <div class="bg-white rounded-xl p-8 shadow-lg max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold text-gray-800 mb-6">{{ msg }}</h1>

    <div class="space-y-6">
      <!-- Counter Button -->
      <div class="bg-gray-50 rounded-lg p-6">
        <button 
          type="button" 
          @click="count++" 
          class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
        >
          El contador va en {{ count }}
        </button>
        <p class="mt-4 text-gray-600">
          Edita 
          <code class="bg-gray-200 px-2 py-1 rounded text-sm font-mono">components/HelloWorld.vue</code> 
          para probar HMR (Hot Module Replacement)
        </p>
      </div>

      <!-- Links Section -->
      <div class="space-y-3 text-center">
        <p class="text-gray-700">
          Consulta la documentación de
          <a 
            href="https://vuejs.org/guide/quick-start.html#local" 
            target="_blank"
            class="text-blue-500 hover:text-blue-700 font-medium underline"
          >
            create-vue
          </a>, 
          el starter oficial de Vue + Vite
        </p>
        
        <p class="text-gray-700">
          Aprende más sobre el soporte de IDE para Vue en la
          <a
            href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
            target="_blank"
            class="text-blue-500 hover:text-blue-700 font-medium underline"
          >
            Guía de Vue Docs
          </a>
        </p>
        
        <p class="text-gray-500 text-sm mt-6">
          Haz clic en los logos de Vite y Vue para aprender más
        </p>
      </div>
    </div>
  </div>
</template>
