import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist'
  },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Travila',
        short_name: 'Travila',
        description: 'Travel website',
        theme_color: '#405FF2',
        icons: [
          {
            src: 'assests/images/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'assests/images/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})