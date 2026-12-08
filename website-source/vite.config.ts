import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Glisse samples this image as a same-origin WebGL texture.
    assetsInlineLimit: file => file.endsWith('/paper-field.svg') ? false : undefined,
  },
});
