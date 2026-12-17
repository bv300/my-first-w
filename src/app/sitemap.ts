import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.warabath.com';

  const routes = ['', '/about', '/products', '/contact'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: route === '/products' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/products' ? 0.9 : 0.8,
  }));
}
