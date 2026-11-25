import type { MetadataRoute } from 'next';
import { profileData } from '@/data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profileData.domain,
      lastModified: '2026-11-25T00:00:00.000Z',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
