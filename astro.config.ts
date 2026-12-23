import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { expressiveCode } from '@parlajs/site-kit/expressiveCode.ts';
import grammar from '@parlajs/site-kit/grammar/blood.tmLanguage.json' with { type: 'json' };
import { baseLinks, localLinks } from '@parlajs/site-kit/links.ts';
import { defineConfig } from 'astro/config';
import starlightBlog from 'starlight-blog';
import starlightLinksValidator from 'starlight-links-validator';

const base = '/blog';

export default defineConfig({
  site: 'https://parlajs.github.io',
  base,
  // The port Parla's other sites link in dev.
  server: { port: 4323 },
  // starlight-blog needs a folder: the posts' is the home.
  redirects: { '/': `${base}/posts/` },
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
      title: 'Parla blog',
      description: 'News of Parla, for TypeScript and for Blood.',
      logo: { light: './public/logo.svg', dark: './public/logo-dark.svg', replacesTitle: true },
      favicon: '/icon.svg',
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
