
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Injecting process.env for compatibility with the Gemini SDK instructions
    'process.env': process.env
  }
});
