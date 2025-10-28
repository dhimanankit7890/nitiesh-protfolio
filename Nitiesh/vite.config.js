import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),        // Enables React Fast Refresh & JSX
    tailwindcss(),  // Integrates Tailwind CSS via Vite plugin
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // Allows '@' imports from /src
    },
  },
})
