<script setup>
import { Line } from 'vue-chartjs'

const props = defineProps({
  data: {
    type: Object,
    required: true
  },
  options: {
    type: Object,
    default: () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    })
  }
})
</script>

<template>
  <Line :data="data" :options="options" />
</template>
