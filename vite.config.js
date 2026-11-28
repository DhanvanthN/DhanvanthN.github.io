import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// User site: https://dhanvanthn.github.io/ → base must be '/'
// https://vite.dev/config/shared-options.html#base
export default defineConfig({
  base: '/',
  plugins: [react()],
})