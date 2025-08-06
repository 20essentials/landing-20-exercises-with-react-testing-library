// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },

  //Deploy normal project
  // base: '/project-1117/',

  //Deploy 20 Projects
  base: '/landing-20-exercises-with-react-testing-library/',
  site: 'https://20essentials.github.io/landing-20-exercises-with-react-testing-library/',
  //Localhost
  // site: 'http://localhost:4321/',
  // site: 'https://20essentials.github.io/project-1117/',

  integrations: [react()]
});