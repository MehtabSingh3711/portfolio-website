import type { MetadataRoute } from 'next'
import { profile } from '@/lib/profile'
import { getProjectUrl, projects } from '@/lib/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.url}/` },
    ...projects.map((project) => ({ url: `${profile.url}${getProjectUrl(project)}` })),
  ]
}
