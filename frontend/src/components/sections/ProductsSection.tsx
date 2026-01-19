'use client';

import { PRODUCTS } from '@/lib/constants';
import ProductCard from '../ui/ProductCard';

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-yarn-lavender font-medium mb-4">
            Our Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-6">
            Crafted with Love
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto">
            Each piece takes 30-50 hours of dedicated craftsmanship.
            Discover our signature creations, designed to become treasured keepsakes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
