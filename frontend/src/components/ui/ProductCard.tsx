'use client';

import Image from 'next/image';
import { Product } from '@/types';
import { usePreorderModal } from '@/context/PreorderModalContext';
import { useProductPreview } from '@/context/ProductPreviewContext';
import Button from './Button';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { openModal } = usePreorderModal();
  const { openPreview } = useProductPreview();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      {/* Clickable Image Area */}
      <button
        type="button"
        onClick={() => openPreview(product)}
        className="relative aspect-4/3 overflow-hidden bg-cream group w-full cursor-pointer"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* View overlay on hover */}
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 px-4 py-2 rounded-full text-sm font-medium text-charcoal">
            Quick View
          </span>
        </div>
      </button>

      <div className="p-6">
        {/* Clickable Title */}
        <button
          type="button"
          onClick={() => openPreview(product)}
          className="text-left w-full hover:text-yarn-lavender transition-colors"
        >
          <h3 className="font-serif text-xl text-charcoal mb-2 leading-tight">
            {product.name}
          </h3>
        </button>
        <p className="text-muted text-sm mb-4 line-clamp-2">
          {product.tagline}
        </p>

        <ul className="space-y-1.5 mb-4">
          {product.highlights.slice(0, 3).map((highlight, index) => (
            <li key={index} className="flex items-start text-sm text-slate">
              <span className="w-1.5 h-1.5 rounded-full bg-yarn-lavender mt-1.5 mr-2 shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between">
          <span className="font-serif text-2xl text-charcoal">
            {formatPrice(product.price)}
          </span>
          <Button
            variant="primary"
            size="sm"
            onClick={() => openModal(product.id)}
          >
            Pre-order
          </Button>
        </div>
      </div>
    </div>
  );
}
