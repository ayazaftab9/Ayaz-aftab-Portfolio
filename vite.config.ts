import path from 'path';
import { defineConfig } from 'vite';
import { pages } from './seo.mjs';

export default defineConfig(() => {
  return {
    server: { host: '0.0.0.0', port: 3000, allowedHosts: 'all' },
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
