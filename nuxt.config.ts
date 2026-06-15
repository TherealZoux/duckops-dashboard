import Aura from '@primeuix/themes/aura';


export default defineNuxtConfig({
  ssr: false,
  future: {
    compatibilityVersion: 4
  },
  ui: {
    colorMode: false
  },

  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},

    }
  },

  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
    'nuxt-echarts',
    '@primevue/nuxt-module',
    '@nuxt/fonts'
  ],
primevue: {
        options: {
            theme: {
                preset: Aura
            }
        }
    },

  fonts: {
    families: [
      { name: 'Inter', provider: 'google' }
    ]
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api/v1',
    },
  },
})
