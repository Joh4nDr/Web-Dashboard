<script setup>
import { Pie } from 'vue-chartjs'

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
      }
    })
  }
})
</script>

<template>
  <Pie :data="data" :options="options" />
</template>
