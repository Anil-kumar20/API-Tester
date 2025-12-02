import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite must be pure ESM in Node 22
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});
