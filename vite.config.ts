import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/t7/' : '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return
          if (id.includes('@dimforge/rapier') || id.includes('@react-three/rapier')) return 'physics'
          if (id.includes('/node_modules/three/')) return 'three'
          if (id.includes('@react-three/fiber') || id.includes('@react-three/drei')) return 'r3f'
          if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
          if (id.includes('/node_modules/gsap/')) return 'gsap'
          if (id.includes('/node_modules/react-dom/') || id.includes('/node_modules/react/')) return 'react'
        },
      },
    },
  },
}))
