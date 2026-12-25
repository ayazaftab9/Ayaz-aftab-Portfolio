import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { pages } from './seo.mjs';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: { host: '0.0.0.0', port: 3000, allowedHosts: 'all' },
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    build: {
      rollupOptions: {
        input: { ...Object.fromEntries(Object.keys(pages).map(route => [route === '/' ? 'main' : route.slice(1).replaceAll('/', '-'), path.resolve(__dirname, route === '/' ? 'index.html' : route.slice(1) + '/index.html')])), notFound: path.resolve(__dirname, '404.html') }
      }
    }
  };
});
