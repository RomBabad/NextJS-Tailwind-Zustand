import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const isDev = process.env.NEXT_PUBLIC_ENV === 'dev';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    rules: isDev ? { userAgent: '*', disallow: '/' } : { userAgent: '*', allow: '/' },
    sitemap: isDev ? undefined : `${baseUrl}/sitemap.xml`,
  };
}
