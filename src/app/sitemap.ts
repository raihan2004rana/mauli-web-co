import { MetadataRoute } from 'next';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await ensureDbSeeded();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mauliweb.co';

  // Static routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Dynamic portfolio items
  try {
    const col = await getCollection('projects');
    const projects = await col.find({ status: 'published' });
    projects.forEach((p: any) => {
      routes.push({
        url: `${baseUrl}/portfolio/${p.slug}`,
        lastModified: new Date(p.updatedAt || p.createdAt || new Date()),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    });
  } catch (err) {
    console.error('Error compiling sitemap projects:', err);
  }

  return routes;
}
