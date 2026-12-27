/** @file Fails on a built post's link or social image from another of Parla's sites that is broken: the build checks only the blog's own. */

import { glob, readFile } from 'node:fs/promises';

const pages = new Map<string, Array<string>>();
for await (const file of glob('dist/**/*.html')) {
  const html = await readFile(file, 'utf8');
  const article = /<main[\s\S]*<\/main>/.exec(html)?.[0] ?? '';
  const image = /property="og:image" content="(?<src>[^"]*)"/.exec(html)?.groups?.src;
  if (image === undefined) {
    throw new Error(`${file} has no social image`);
  }
  pages.set(image, [...(pages.get(image) ?? []), file]);
  for (const { groups } of article.matchAll(
    /href="(?<href>https:\/\/parlajs\.github\.io\/[^"]*)"/g,
  )) {
    const href = groups?.href ?? '';
    if (!href.startsWith('https://parlajs.github.io/blog/')) {
      pages.set(href, [...(pages.get(href) ?? []), file]);
    }
  }
}

const problem = async (href: string): Promise<string | undefined> => {
  const { hash } = new URL(href);
  const response = await fetch(href);
  if (!response.ok) {
    return `answers ${response.status}`;
  }
  const html = await response.text();
  return hash === '' || html.includes(`id="${hash.slice(1)}"`) ? undefined : `has no ${hash}`;
};

const broken = await Promise.all(
  [...pages].map(async ([href, files]) => {
    const reason = await problem(href);
    return reason === undefined ? [] : [`${href} ${reason}, linked from ${files.join(', ')}`];
  }),
);
if (broken.flat().length > 0) {
  throw new Error(`Broken links:\n${broken.flat().join('\n')}`);
}
process.stdout.write(`${pages.size} links to Parla's other sites work.\n`);
