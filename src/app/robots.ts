import type { MetadataRoute } from 'next';
import { profileData } from '@/data/profile';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${profileData.domain}/sitemap.xml`,
    host: profileData.domain,
  };
}
