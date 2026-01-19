export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  price: number;
  currency: string;
  image: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface Benefit {
  icon: 'heart' | 'shield' | 'sparkle' | 'clock';
  title: string;
  description: string;
}

export interface PreorderFormData {
  name: string;
  email: string;
  phone: string;
  productId: string;
  quantity: number;
  notes: string;
}
