import cloudflare from '@astrojs/cloudflare';
import { defineConfig } from 'astro/config';

export default defineConfig({
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  integrations: [{
    name: 'sharedstate-design-specimen',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({
            pattern: '/dev/design',
            entrypoint: new URL('./src/dev/Design.astro', import.meta.url),
          });
        }
      },
    },
  }],
});
