export default defineNuxtPlugin(async (nuxtApp) => {
  // Importar dinámicamente los componentes solo en el cliente
  if (process.client) {
    const { default: LineChart } = await import('~/components/charts/LineChart.vue')
    const { default: BarChart } = await import('~/components/charts/BarChart.vue')
    const { default: DoughnutChart } = await import('~/components/charts/DoughnutChart.vue')
    const { default: PieChart } = await import('~/components/charts/PieChart.vue')
    const { default: ChartWrapper } = await import('~/components/ChartWrapper.vue')

    // Registrar componentes globalmente
    nuxtApp.vueApp.component('LineChart', LineChart)
    nuxtApp.vueApp.component('BarChart', BarChart)
    nuxtApp.vueApp.component('DoughnutChart', DoughnutChart)
    nuxtApp.vueApp.component('PieChart', PieChart)
    nuxtApp.vueApp.component('ChartWrapper', ChartWrapper)
  }
})
