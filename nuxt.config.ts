// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      API_BASE_URL: process.env.API_BASE_URL
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ja' },
      title: 'SW | Nuxt-WordPress',
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap',
        },
      ],
    },
  },
  router: {
    options: { scrollBehaviorType: 'smooth' },
  },
  devtools: { enabled: true },
  // 同梱の WordPress 本体を型チェック対象から外す
  typescript: { tsConfig: { exclude: ['../wordpress'] } },
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: { cssPath: '~/assets/css/main.css' },
})
