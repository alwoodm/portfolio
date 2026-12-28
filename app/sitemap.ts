import { getSiteUrl } from '@/lib/seo';

import type { MetadataRoute } from 'next';

const PAGE_PATHS = ['/', '/about', '/skills', '/career', '/projects', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return PAGE_PATHS.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
