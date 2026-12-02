import type { Project } from '@/types/content'

export const fashion: Project = {
  slug: 'fashion',
  title: 'Nazimsfix Fashion',
  tagline:
    'A 3D boutique for Pakistani bridal couture. Scroll through a curtain into a hall of garments, then shop from a headless WordPress store.',
  outcome: 'A portfolio concept: a 3D storefront on Next.js, with products edited in WordPress.',
  year: '2026',
  role: 'Sole developer: design, 3D scenes, front end, WordPress plugin',
  type: '3D storefront for bridal couture',
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'React Three Fiber',
    'GSAP and Lenis',
    'Tailwind 4',
    'WordPress',
    'WooCommerce',
  ],
  links: {
    live: 'https://nazimsfix-fashion.vercel.app',
    liveLabel: 'Visit the store',
    liveNote: 'Best on a desktop browser.',
  },
  featured: true,
  cover: {
    src: '/projects/fashion/curtain.webp',
    thumb: '/projects/fashion/curtain-thumb.webp',
    alt: 'A 3D boutique hall with garments on display and the headline Stitched for forever',
    w: 1440,
    h: 900,
  },
  stats: [
    { value: 10, label: 'homepage sections' },
    { value: 33, label: 'products in the sample catalog' },
    { value: 5, label: 'color themes' },
    { value: 3, label: '3D quality tiers' },
  ],
  problem: [
    'A bridal boutique sells something people want to touch: heavy silk, hand embroidery, the way a dupatta falls. A grid of flat product photos hides all of that. Brides also shop by occasion (nikah, mehndi, walima) more than by garment type.',
    'This is a portfolio concept, not a real client. I set myself the brief of a boutique site that feels like walking into a shop, while the owner can still manage products, stock and copy without a developer.',
  ],
  goals: [
    'Open the site like a boutique door: a curtain that parts as you scroll.',
    'Let shoppers browse by occasion, fabric and garment, not only by list.',
    'Keep products, stock, orders and page copy editable in WordPress.',
    'Fall back to a plain page when a device cannot run WebGL.',
  ],
  solution: [
    'The storefront is a Next.js app. A scroll-driven silk curtain opens into a 3D boutique hall built with React Three Fiber. Below it, 10 sections cover occasions, fabrics, a garment rail with quick view, a silk drape, story reels and a thread weave builder.',
    'WordPress with WooCommerce holds the products and orders. A small plugin I wrote serves the homepage copy as JSON and tells the storefront when something changed, so edits show up without a redeploy.',
  ],
  features: [
    {
      title: 'Curtain into a 3D hall',
      body: 'A silk curtain made of two halves opens as you scroll and reveals a 3D boutique hallway that ends at a wardrobe of hanging garments.',
    },
    {
      title: 'Shop by occasion and fabric',
      body: 'Occasion arches filter the catalog. Fabric cards are 3D and respond to the pointer.',
    },
    {
      title: 'The Rail with quick view',
      body: 'Garments hang on a rail and can be filtered by type. Click one to open a quick view with photos, colorways and a size choice.',
    },
    {
      title: 'Feel the drape',
      body: 'A simulated silk cloth moves with the pointer, so a visitor can see how the fabric falls before opening a product.',
    },
    {
      title: 'Weave builder and bag',
      body: 'Pick pieces in the Three threads builder and add the set to the bag. The bag lives in a cart drawer and hands off to WooCommerce checkout.',
    },
    {
      title: 'Story reels and themes',
      body: 'Brides in motion plays short story reels in a full-screen viewer. A theme picker in the navbar switches between 5 color palettes and remembers the choice.',
    },
  ],
  gallery: [
    {
      src: '/projects/fashion/hero.webp',
      thumb: '/projects/fashion/hero-thumb.webp',
      alt: 'Closed silk curtain at the top of the home page before the scroll begins',
      w: 1440,
      h: 900,
      caption: 'The first screen. A closed silk curtain; scrolling opens it.',
    },
    {
      src: '/projects/fashion/occasions.webp',
      thumb: '/projects/fashion/occasions-thumb.webp',
      alt: 'Occasions section with arched cards for wedding events',
      w: 1440,
      h: 900,
      caption: 'Occasions. Arches group the catalog by event, not by garment.',
    },
    {
      src: '/projects/fashion/fabrics.webp',
      thumb: '/projects/fashion/fabrics-thumb.webp',
      alt: 'Pick a fabric section with 3D fabric cards',
      w: 1440,
      h: 900,
      caption: 'Pick a fabric. The cards are 3D and respond to the pointer.',
    },
    {
      src: '/projects/fashion/rail.webp',
      thumb: '/projects/fashion/rail-thumb.webp',
      alt: 'Garments hanging on a rail with filter chips above',
      w: 1440,
      h: 900,
      caption: 'The Rail. Garments hang side by side; click one for a quick view.',
    },
    {
      src: '/projects/fashion/drape.webp',
      thumb: '/projects/fashion/drape-thumb.webp',
      alt: 'Feel the drape section with a moving silk cloth',
      w: 1440,
      h: 900,
      caption: 'Feel the drape. A silk cloth that moves with the pointer.',
    },
    {
      src: '/projects/fashion/weave.webp',
      thumb: '/projects/fashion/weave-thumb.webp',
      alt: 'Three threads weave builder with ribbons and piece slots',
      w: 1440,
      h: 900,
      caption: 'Three threads. Build a set from three pieces, with woven ribbons behind it.',
    },
    {
      src: '/projects/fashion/motion.webp',
      thumb: '/projects/fashion/motion-thumb.webp',
      alt: 'Brides in motion section with story reel cards',
      w: 1440,
      h: 900,
      caption: 'Brides in motion. Story reels open in a full-screen viewer.',
    },
    {
      src: '/projects/fashion/mobile.webp',
      thumb: '/projects/fashion/mobile-thumb.webp',
      alt: 'Phone view of the storefront',
      w: 780,
      h: 1688,
      caption: 'On a phone. The same storefront, laid out for touch.',
    },
  ],
  architecture: {
    summary:
      'Shoppers load a Next.js storefront. Server components fetch products and page copy from WordPress and cache them with tags. When an editor saves a change, the WordPress plugin calls a webhook that clears the matching tag.',
    layers: [
      {
        name: 'Storefront',
        nodes: [
          {
            id: 'next',
            label: 'Next.js 16',
            detail: 'App Router, server components, cached fetches',
          },
          {
            id: 'wp-lib',
            label: 'lib/wp.ts',
            detail: 'Only file that talks to WordPress; mock data when empty',
          },
          { id: 'cart', label: 'Cart drawer', detail: 'Bag kept in localStorage' },
        ],
      },
      {
        name: '3D and motion',
        nodes: [
          {
            id: 'r3f',
            label: 'React Three Fiber',
            detail: 'Curtain, boutique hall, weave ribbons',
          },
          { id: 'gsap', label: 'GSAP ScrollTrigger', detail: 'Scroll-driven sections' },
          { id: 'lenis', label: 'Lenis', detail: 'Smooth scroll on the GSAP ticker' },
          {
            id: 'quality',
            label: 'Quality tiers',
            detail: 'Low, medium or high, picked per visit',
          },
        ],
      },
      {
        name: 'Headless WordPress',
        nodes: [
          {
            id: 'woo',
            label: 'WooCommerce',
            detail: 'Products, stock and orders through the Store API',
          },
          { id: 'plugin', label: 'Custom plugin', detail: 'Homepage copy as JSON, cart handoff' },
        ],
      },
      {
        name: 'Revalidation',
        nodes: [
          { id: 'hook', label: 'Webhook', detail: 'Plugin posts the changed tags with a secret' },
          {
            id: 'route',
            label: 'Revalidate route',
            detail: 'Checks the secret, clears products or home',
          },
        ],
      },
    ],
  },
  decisions: [
    {
      title: 'Headless WordPress',
      problem:
        'A boutique owner needs to edit products and copy, and a 3D page is hard to edit in a theme.',
      choice:
        'Keep WooCommerce as the back office and read it through the public Store API. The Next.js app owns the look.',
      tradeoff:
        'Two systems to run. There are no product or category pages yet, so items are bought from homepage sections.',
    },
    {
      title: 'Tagged cache with a webhook',
      problem: 'Cached pages are fast, but a price change should show quickly.',
      choice:
        'Cache products and home content with tags. The plugin calls a secret-protected route that clears the tag when something is saved.',
      tradeoff:
        'The plugin and the storefront must agree on tag names, so I keep them in one list on each side.',
    },
    {
      title: 'Quality tiers and a WebGL fallback',
      problem: 'A full 3D hall will stall on weak or integrated graphics.',
      choice:
        'Pick low, medium or high once per visit from the GPU name and device hints. Low skips shadows and heavy effects. A boundary component catches WebGL errors so a failed canvas cannot break the section.',
      tradeoff:
        'Low-tier visitors see a simpler hall. The tiers are tuned by rule, not by a benchmark.',
    },
    {
      title: 'Mock data when WordPress is off',
      problem: 'Building the UI should not depend on a running WordPress server.',
      choice:
        'When the WordPress URL is empty, the data layer returns a built-in catalog of 33 sample products. The live demo uses that catalog.',
      tradeoff:
        'The WordPress path is less tested than the mock path. Some product field mappings are still unverified.',
    },
  ],
  results: [
    'The storefront is live as a working demo with 10 homepage sections and 33 sample products. It is a portfolio concept, so there are no client or sales figures.',
    'The WordPress plugin and the revalidation webhook are built, so products and stock can be managed from WP admin. The public demo runs on the sample catalog.',
    'Quality tiers, pausing off-screen animation and a WebGL error boundary keep the page usable on weaker devices.',
    'Next step: lazy-load the photo-heavy sections to cut the first load on mobile data.',
  ],
  lessons: [
    'Heavy 3D needs a budget from day one. I added quality tiers after the first scenes were built, and it is easier to design for them early.',
    'One file that talks to the backend keeps a headless site simple to test, and makes a mock mode almost free.',
    'A page this large needs a page weight target. Measuring it late showed that images, not code, are the main cost.',
  ],
}
