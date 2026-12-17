import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'Google-Extended',
          'PerplexityBot',
          'Omgilibot',
          'anthropic-ai',
          'cohere-ai',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://www.warabath.com/sitemap.xml',
  };
}
