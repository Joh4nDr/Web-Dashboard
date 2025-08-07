<template>
  <div class="w-full h-full flex items-center justify-center">
    <!-- Fallback with Chart.js error -->
    <div class="text-center" v-if="error">
      <div class="text-red-500 text-sm mb-2">⚠️ Error cargando gráfica</div>
      <div class="text-xs text-gray-500">{{ error }}</div>
    </div>
    
    <!-- Chart component with error handling -->
    <div v-else class="w-full h-full">
      <component 
        :is="chartComponent" 
        :data="data" 
        :options="options"
        @error="handleError"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  type: {
    type: String,
    required: true,
    validator: (value) => ['line', 'bar', 'doughnut', 'pie'].includes(value)
  },
  data: {
    type: Object,
    required: true
  },
  options: {
    type: Object,
    default: () => ({})
  }
})

const error = ref(null)

const chartComponent = computed(() => {
  try {
    switch (props.type) {
      case 'line':
        return resolveComponent('LineChart')
      case 'bar':
        return resolveComponent('BarChart')
      case 'doughnut':
        return resolveComponent('DoughnutChart')
      case 'pie':
        return resolveComponent('PieChart')
      default:
        return null
    }
  } catch (err) {
    error.value = `Componente ${props.type} no encontrado`
    return null
  }
})

const handleError = (err) => {
  error.value = err.message || 'Error desconocido'
  console.error('Chart error:', err)
}

onMounted(() => {
  // Verificar que Chart.js esté disponible
  if (typeof window !== 'undefined') {
    import('chart.js').then(() => {
      console.log('Chart.js cargado correctamente')
    }).catch((err) => {
      error.value = 'Chart.js no se pudo cargar'
      console.error('Chart.js load error:', err)
    })
  }
})
</script>
