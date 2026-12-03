import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://schnock.org',
  output: 'static',
  publicDir: './.generated/public',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
