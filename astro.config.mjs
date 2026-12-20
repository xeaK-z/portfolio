// @ts-check
import { defineConfig } from 'astro/config';

// The repo is named "portfolio", so GitHub Pages serves the site at
// https://xeaK-z.github.io/portfolio/ — `base` makes every link respect that.
export default defineConfig({
  site: 'https://xeaK-z.github.io',
  base: '/portfolio',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
