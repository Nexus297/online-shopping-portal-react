import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/online-shopping-portal-react/",  // <--- REPLACE 'REPO_NAME' WITH YOUR GITHUB REPO NAME
})