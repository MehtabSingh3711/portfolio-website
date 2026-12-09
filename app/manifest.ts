import type { MetadataRoute } from 'next'
import { profile } from '@/lib/profile'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name,
    short_name: profile.initials,
    start_url: '/',
    display: 'browser',
    theme_color: '#f5f4f0',
    background_color: '#f5f4f0',
    icons: [{ src: '/mark.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
