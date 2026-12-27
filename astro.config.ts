import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { expressiveCode } from '@parlajs/site-kit/expressiveCode.ts';
import grammar from '@parlajs/site-kit/grammar/blood.tmLanguage.json' with { type: 'json' };
import { baseLinks, localLinks } from '@parlajs/site-kit/links.ts';
import { defineConfig } from 'astro/config';
import starlightBlog from 'starlight-blog';
import starlightLinksValidator from 'starlight-links-validator';

import { base, description, site, socialImage, title } from './src/site.ts';

export default defineConfig({
  site,
  base,
  // The port Parla's other sites link in dev.
  server: { port: 4323 },
  markdown: {
    processor: unified({
      rehypePlugins: [
        [baseLinks, { base }],
        [localLinks, { dev: import.meta.env.DEV }],
      ],
    }),
  },
  integrations: [
    starlight({
      title,
      description,
      logo: { light: './public/logo.svg', dark: './public/logo-dark.svg', replacesTitle: true },
      favicon: '/icon.svg',
      head: Object.entries(socialImage).map(([property, content]) => ({
        tag: 'meta',
        attrs: { property, content },
      })),
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/parlajs/blog' }],
      expressiveCode: {
        ...expressiveCode,
        shiki: { langs: [{ ...grammar, name: 'blood' }] },
      },
      components: { ThemeSelect: './src/components/ThemeSelect.astro' },
      customCss: ['@parlajs/site-kit/starlight.css', './src/styles/theme.css'],
      routeMiddleware: './src/routeData.ts',
      plugins: [
        starlightLinksValidator(),
        starlightBlog({
          prefix: 'posts',
          navigation: 'none',
          authors: { marco: { name: 'Marco Pasqualetti', url: 'https://github.com/marcalexiei' } },
        }),
      ],
    }),
  ],
});
