// nuxt.config.ts
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  css: ['~/assets/css/main.css'],
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    }
  ],
  app: {
    head: {
      title: 'Virture CRM Dashboard',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Dashboard CRM con Vue.js 3, Nuxt.js 3 y Tailwind CSS' }
      ],
      link: [
        // Importar la fuente Tex Me One
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Tex+Me+One&display=swap' }
      ]
    }
  }
})
