import { Product, NavLink, Benefit } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: 'rainbow-blanket',
    name: '"Rainbow Dreams" Baby Blanket',
    tagline: 'Wrap your little one in a rainbow of love',
    description: 'A stunning handcrafted baby blanket featuring soft pastel rainbow colors. Made with premium baby-soft chunky yarn, this blanket provides ultra-thick weighted comfort that\'s gentle on delicate skin and perfect for cuddling.',
    highlights: [
      'Ultra-thick weighted comfort',
      'Breathable chunky weave',
      'Vibrant rainbow palette',
      'Perfect for newborn photos & baby shower gifts'
    ],
    price: 2499,
    currency: 'INR',
    image: '/images/rainbow-blanket.png'
  },
  {
    id: 'baby-nest',
    name: '"Divine Comfort" Rainbow Baby Nest',
    tagline: 'Ganesha-inspired blessings for your newborn',
    description: 'A unique baby nest combining the comfort of premium crochet with Ganesha-inspired design elements. The rainbow color scheme brings joy while the cozy nest provides a secure, blessed space for your little one.',
    highlights: [
      'Spiritual Ganesha-inspired motif',
      'Premium 3D texture',
      'Hypoallergenic baby-safe yarn',
      'Ideal for ceremonies & newborn photography'
    ],
    price: 3499,
    currency: 'INR',
    image: '/images/baby-nest.png'
  },
  {
    id: 'artisan-purse',
    name: '"The Artisan Purse"',
    tagline: 'Where traditional craft meets modern style',
    description: 'A beautifully crafted crochet purse that bridges traditional artistry with contemporary fashion. Each purse features intricate stitch patterns and sturdy construction for everyday elegance.',
    highlights: [
      'Dense shape-holding crochet',
      'Reinforced base & handles',
      'Roomy everyday carry',
      'Optional inner lining',
      'One-of-one handmade look'
    ],
    price: 1999,
    currency: 'INR',
    image: '/images/artisan-purse.png'
  }
];

export const NAV_LINKS: NavLink[] = [
  { name: 'Products', href: '#products' },
  { name: 'Story', href: '#story' },
  { name: 'Pre-order', href: '#preorder' },
  { name: 'FAQ', href: '#faq' }
];

export const BENEFITS: Benefit[] = [
  {
    icon: 'heart',
    title: 'Handcrafted Excellence',
    description: 'Every piece is lovingly made by hand, ensuring unique quality in each creation.'
  },
  {
    icon: 'shield',
    title: 'Premium Materials',
    description: 'We use only the softest, baby-safe yarns that are gentle on delicate skin.'
  },
  {
    icon: 'sparkle',
    title: 'Unique Designs',
    description: 'Original patterns you won\'t find anywhere else, designed with care and creativity.'
  },
  {
    icon: 'clock',
    title: 'Made to Last',
    description: 'Heirloom quality pieces that can be passed down through generations.'
  }
];

export const BRAND_NAME = 'Crochet';
