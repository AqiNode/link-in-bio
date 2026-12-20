export type ProductIcon = 'plorpy' | 'pingix' | 'relayr' | 'aqilink'
export type ProductStatus = 'available' | 'building' | 'experiment'

export interface Product {
  id: string
  name: string
  description: string
  status: ProductStatus
  url?: string
  icon: ProductIcon
  /** Featured products render large at the top of the list with accent emphasis. */
  featured?: boolean
}

export type PlatformIcon = 'x' | 'github' | 'globe'

export interface Platform {
  id: string
  label: string
  handle: string
  url: string
  icon: PlatformIcon
}

export const products: Product[] = [
  {
    id: 'pingix',
    name: 'Pingix',
    description: 'Website audits for search and AI. Free up to 10 pages, no card required. Pro from $5/month.',
    status: 'available',
    url: 'https://pingix.aqinode.com.ng',
    icon: 'pingix',
    featured: true,
  },
  {
    id: 'plorpy',
    name: 'Plorpy',
    description: 'Type an idea. Get a real site. On build, early access only.',
    status: 'building',
    icon: 'plorpy',
  },
  {
    id: 'relayr',
    name: 'Relayr',
    description: 'Pick the job, not the provider. OpenAI-compatible AI gateway in development.',
    status: 'building',
    icon: 'relayr',
  },
  {
    id: 'aqilink',
    name: 'Aqilink',
    description: 'Plug coding-agent sessions into each other. Open source.',
    status: 'experiment',
    url: 'https://github.com/AqiNode/aqilink',
    icon: 'aqilink',
  },
]

export const platforms: Platform[] = [
  {
    id: 'x',
    label: 'X',
    handle: '@aqinode_hq',
    url: 'https://x.com/aqinode_hq',
    icon: 'x',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@aqinode',
    url: 'https://github.com/aqinode',
    icon: 'github',
  },
  {
    id: 'website',
    label: 'Website',
    handle: 'aqinode.com.ng',
    url: 'https://aqinode.com.ng',
    icon: 'globe',
  },
]
