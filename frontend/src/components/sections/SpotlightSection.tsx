'use client';

import Image from 'next/image';
import { Product } from '@/types';
import { usePreorderModal } from '@/context/PreorderModalContext';
import Button from '../ui/Button';

interface SpotlightSectionProps {
  product: Product;
  reversed?: boolean;
}

export default function SpotlightSection({ product, reversed = false }: SpotlightSectionProps) {
  const { openModal } = usePreorderModal();

  const formatPrice = (price: number, currency: string = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section className="py-24 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
          {/* Image */}
          <div className={`relative ${reversed ? 'lg:order-2' : ''}`}>
            <div className="relative max-w-md mx-auto lg:max-w-lg">
              {/* Background decoration */}
              <div className="absolute -inset-4 bg-linear-to-br from-yarn-rose/15 via-yarn-gold/10 to-yarn-lavender/15 rounded-3xl blur-xl" />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={reversed ? 'lg:order-1' : ''}>
            <span className="inline-block text-yarn-lavender font-medium mb-4">
              Featured Product
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-4">
              {product.name}
            </h2>

            <p className="text-xl text-slate mb-6 italic">
              {product.tagline}
            </p>

            <p className="text-muted leading-relaxed mb-8">
              {product.description}
            </p>

            <ul className="space-y-3 mb-8">
              {product.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-linear-to-r from-yarn-rose to-yarn-lavender flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-slate">{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-sm text-muted mb-1">Price</p>
                <p className="font-serif text-3xl text-charcoal">{formatPrice(product.price, product.currency)}</p>
              </div>
              <Button variant="primary" size="lg" onClick={() => openModal(product.id)}>
                Pre-order Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
