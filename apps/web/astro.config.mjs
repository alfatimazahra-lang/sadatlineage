import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sadatlineage.in',
  outDir: 'dist',
  vite: {
    build: {
      rollupOptions: {
        output: {
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]',
        }
      }
    }
  }
});
