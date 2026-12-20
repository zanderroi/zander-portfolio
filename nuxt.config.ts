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
        { name: 'theme-color', content: '#0a0a0b' }
      ],
      link: [
        // Favicons in multiples of 48px, which Google prefers for the icon beside search results
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192x192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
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
