import type { WPSite } from '@/types/content'
import { asset } from '@/lib/asset'
import { isShown } from '@/lib/site-settings'

/**
 * WordPress and WooCommerce work. To add a site: put home.webp, thumb.webp and full.webp
 * (full-page, 1200px wide) in public/wordpress/<slug>/ and add an entry here.
 */
export const allWordpressSites: WPSite[] = [
  {
    slug: 'johar',
    name: 'Johar Collections',
    industry: 'Handmade bags',
    summary:
      'A WooCommerce store for crochet and hand-stitched bags: a sliding hero, featured products, product variants, colour and price filters, and WhatsApp chat for orders.',
    features: ['Product variants', 'Colour and price filters', 'WhatsApp ordering', 'Contact form'],
    stack: ['WordPress', 'WooCommerce', 'WoodMart', 'Elementor'],
    year: '2024',
    thumb: asset('/wordpress/johar/thumb.webp'),
    fullShot: asset('/wordpress/johar/full.webp'),
    placeholder: false,
  },
]

export const wordpressSites = allWordpressSites.filter((w) => isShown(w.slug))
