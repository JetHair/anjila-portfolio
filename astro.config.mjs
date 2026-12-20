import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

const isBuild = process.argv.includes('build');

function keystaticStaticBuild() {
  return {
    name: 'keystatic-static-build',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        injectRoute({
          entrypoint: './src/keystatic-static/KeystaticStaticPage.astro',
          pattern: '/keystatic/[...params]',
          prerender: true,
        });
      },
    },
  };
}

export default defineConfig({
  site: 'https://jethair.github.io',
  output: 'static',
  integrations: [
    react(),
    isBuild ? keystaticStaticBuild() : keystatic(),
  ],
  vite: {
    optimizeDeps: {
      exclude: ['@keystatic/astro', '@keystatic/astro/api', 'astro:env/server'],
    },
  },
  build: {
    format: 'directory',
  },
});
