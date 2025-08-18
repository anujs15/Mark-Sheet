import { defineConfig } from 'vite' // Import Vite's configuration function
import react from '@vitejs/plugin-react' // Import React plugin for Vite

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()], // Use the React plugin
  server: {
    open: true, // Automatically open the browser when starting the dev server
    port: 3000 // Set the development server port to 3000
  }
})
