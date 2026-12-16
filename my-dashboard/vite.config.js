import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
 
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
<<<<<<< Updated upstream
    host: '10.129.180.187',
=======
    host: '10.129.180.233',
>>>>>>> Stashed changes
    port: 5173,
    strictPort: true,
  },
})
