import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project sites, set base to '/YOUR-REPOSITORY-NAME/'.
// Example: if your repository is https://github.com/you/puppy-cafe,
// use base: '/puppy-cafe/'
export default defineConfig({
  plugins: [react()],
  base: './'
})