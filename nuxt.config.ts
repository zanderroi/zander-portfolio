export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: {
    cssPath: '~/assets/css/global.css'
  },
  compatibilityDate: '2024-04-03',
  css: ['lenis/dist/lenis.css'],
  plugins: ['~/plugins/fontawesome.js'],
  devtools: { enabled: true },
  // Bundle Font Awesome into the server build so SSR and the client share one icon library
  // (otherwise icons render empty on the server and cause hydration mismatches).
  build: {
    transpile: [
      '@fortawesome/fontawesome-svg-core',
      '@fortawesome/vue-fontawesome',
      '@fortawesome/free-solid-svg-icons',
      '@fortawesome/free-brands-svg-icons'
    ]
  },

  app: {
    head: {
      title: 'Zander Roi Tabelona — IT Project Manager & Developer',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        {
          name: 'description',
          content: 'Portfolio of Zander Roi Tabelona, an IT Project Manager who turns complex business requirements into high-impact digital solutions.'
        },
        { name: 'theme-color', content: '#0a0a0b' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap'
        }
      ],
      script: [
        {
          // Hide the hero's intro elements before first paint so they can animate in,
          // but only when the visitor allows motion. Fails open after 4s if JS never boots.
          innerHTML:
            "(function(){var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion-ok');setTimeout(function(){if(!window.__motionReady)d.classList.remove('motion-ok')},4000)}})();",
          tagPosition: 'head'
        }
      ]
    }
  }
})
