import type { MetadataRoute } from 'next';
import { tools } from '@/lib/tools';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';return [{url:base,lastModified:new Date(),changeFrequency:'weekly',priority:1},...tools.map(t=>({url:`${base}/tools/${t.slug}`,lastModified:new Date(),changeFrequency:'monthly' as const,priority:.75})),{url:`${base}/privacy`,lastModified:new Date(),changeFrequency:'yearly',priority:.3}];}
