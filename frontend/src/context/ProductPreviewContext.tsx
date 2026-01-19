'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/types';

interface ProductPreviewContextType {
  isOpen: boolean;
  product: Product | null;
  openPreview: (product: Product) => void;
  closePreview: () => void;
}

const ProductPreviewContext = createContext<ProductPreviewContextType | undefined>(undefined);

export function ProductPreviewProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  // Cleanup body scroll lock on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const openPreview = (product: Product) => {
    setProduct(product);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closePreview = () => {
    setIsOpen(false);
    setProduct(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <ProductPreviewContext.Provider value={{ isOpen, product, openPreview, closePreview }}>
      {children}
    </ProductPreviewContext.Provider>
  );
}

export function useProductPreview() {
  const context = useContext(ProductPreviewContext);
  if (context === undefined) {
    throw new Error('useProductPreview must be used within a ProductPreviewProvider');
  }
  return context;
}
