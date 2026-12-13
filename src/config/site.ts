// Used for canonical URLs, the sitemap, robots.txt and social previews.
// NEXT_PUBLIC_SITE_URL wins when set. On Vercel, fall back to the project's
// production domain so metadata never points at localhost.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;
  return 'http://localhost:3000';
}

export const siteConfig = {
  name: 'David Khadka',
  title: 'Full Stack Developer',
  description:
    'David Khadka builds digital experiences, explores emerging technology, and develops ideas into products.',
  url: resolveSiteUrl(),
  ogImage: '/og-image.png',
  github: 'https://github.com/davidkhadka5555-lgtm',
  linkedin: 'https://www.linkedin.com/in/david-khadka-233922452/',
};

export type SiteConfig = typeof siteConfig;
