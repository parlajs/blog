import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { siteLinks } from '@parlajs/site-kit/sites.js';

export const onRequest = defineRouteMiddleware(async ({ locals, url }, next) => {
  // starlight-blog replaces the sidebar.
  await next();
  const { parla, blood, showcase } = siteLinks({
    dev: import.meta.env.DEV,
    hostname: url.hostname,
  });
  const route = locals.starlightRoute;
  // The logo is Parla's, so it opens Parla's home, as the showcase's does.
  route.siteTitleHref = parla;
  // Where the header has no room for its links
  route.sidebar.push({
    type: 'group',
    label: 'Links',
    collapsed: false,
    badge: undefined,
    entries: [
      ['Parla', parla],
      ['Parla for Blood', blood],
      ['Showcase', showcase],
    ].map(([label = '', href = '']) => ({
      type: 'link',
      label,
      href,
      isCurrent: false,
      badge: undefined,
      attrs: {},
    })),
  });
});
