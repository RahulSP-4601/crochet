'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface PreorderModalContextType {
  isOpen: boolean;
  selectedProductId: string | null;
  /** Cumulative count of times modal has been opened - used as key for form reset */
  totalOpens: number;
  openModal: (productId?: string) => void;
  closeModal: () => void;
}

const PreorderModalContext = createContext<PreorderModalContextType | undefined>(undefined);

export function PreorderModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [totalOpens, setTotalOpens] = useState(0);

  // Cleanup body scroll lock on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const openModal = useCallback((productId?: string) => {
    setSelectedProductId(productId || null);
    setIsOpen(true);
    setTotalOpens(c => c + 1);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSelectedProductId(null);
    document.body.style.overflow = 'unset';
  }, []);

  return (
    <PreorderModalContext.Provider value={{ isOpen, selectedProductId, totalOpens, openModal, closeModal }}>
      {children}
    </PreorderModalContext.Provider>
  );
}

export function usePreorderModal() {
  const context = useContext(PreorderModalContext);
  if (context === undefined) {
    throw new Error('usePreorderModal must be used within a PreorderModalProvider');
  }
  return context;
}
