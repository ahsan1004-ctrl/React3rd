import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // Node.js utility for handling file paths

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Maps '@' to the 'src' directory relative to the current file
      '@': path.resolve(__dirname, './src'),
    },
  },
});
