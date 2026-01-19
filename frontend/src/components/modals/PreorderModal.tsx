'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePreorderModal } from '@/context/PreorderModalContext';
import { PRODUCTS } from '@/lib/constants';
import { PreorderFormData } from '@/types';
import { modalBackdrop, modalContent } from '@/lib/animations';
import Button from '../ui/Button';

// Helper to get initial form data
const getInitialFormData = (productId: string | null): PreorderFormData => ({
  name: '',
  email: '',
  phone: '',
  productId: productId || '',
  quantity: 1,
  notes: ''
});

// Inner form component that resets when key changes
function PreorderForm({
  selectedProductId,
  onSuccess
}: {
  selectedProductId: string | null;
  onSuccess: (productId: string, quantity: number) => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<PreorderFormData>(
    () => getInitialFormData(selectedProductId)
  );
  const firstInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Focus first input on mount
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      firstInputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timeoutId);
  }, []);

  // Cleanup abort controller on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Abort any previous in-flight request before starting a new one
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller for this request
    abortControllerRef.current = new AbortController();
    const currentController = abortControllerRef.current;

    try {
      // Simulate API call
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, 1500);
        currentController.signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new Error('Aborted'));
        });
      });

      // Only update state if this request wasn't aborted
      if (!currentController.signal.aborted) {
        setIsSubmitting(false);
        onSuccess(formData.productId, formData.quantity);
      }
    } catch {
      // Request was aborted, don't update state
      return;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 1 : value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1.5">
          Full Name <span className="text-yarn-rose">*</span>
        </label>
        <input
          ref={firstInputRef}
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-cream bg-pearl/50 focus:outline-none focus:ring-2 focus:ring-yarn-lavender/50 focus:border-yarn-lavender transition-all"
          placeholder="Your full name"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1.5">
          Email <span className="text-yarn-rose">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-cream bg-pearl/50 focus:outline-none focus:ring-2 focus:ring-yarn-lavender/50 focus:border-yarn-lavender transition-all"
          placeholder="your@email.com"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1.5">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-cream bg-pearl/50 focus:outline-none focus:ring-2 focus:ring-yarn-lavender/50 focus:border-yarn-lavender transition-all"
          placeholder="+91 98765 43210"
        />
      </div>

      {/* Product Selection */}
      <div>
        <label htmlFor="productId" className="block text-sm font-medium text-charcoal mb-1.5">
          Select Product <span className="text-yarn-rose">*</span>
        </label>
        <select
          id="productId"
          name="productId"
          value={formData.productId}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-cream bg-pearl/50 focus:outline-none focus:ring-2 focus:ring-yarn-lavender/50 focus:border-yarn-lavender transition-all appearance-none cursor-pointer"
        >
          <option value="">Choose a product...</option>
          {PRODUCTS.map(product => (
            <option key={product.id} value={product.id}>
              {product.name} - ₹{product.price.toLocaleString('en-IN')}
            </option>
          ))}
        </select>
      </div>

      {/* Quantity */}
      <div>
        <label htmlFor="quantity" className="block text-sm font-medium text-charcoal mb-1.5">
          Quantity
        </label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          min="1"
          max="5"
          className="w-full px-4 py-3 rounded-xl border border-cream bg-pearl/50 focus:outline-none focus:ring-2 focus:ring-yarn-lavender/50 focus:border-yarn-lavender transition-all"
        />
      </div>

      {/* Special Requests */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-charcoal mb-1.5">
          Special Requests
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-cream bg-pearl/50 focus:outline-none focus:ring-2 focus:ring-yarn-lavender/50 focus:border-yarn-lavender transition-all resize-none"
          placeholder="Custom colors, sizes, or any other preferences..."
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Submitting...
          </span>
        ) : (
          'Submit Pre-order'
        )}
      </Button>

      <p className="text-xs text-muted text-center">
        By submitting, you agree to be contacted regarding your pre-order.
        No payment required now.
      </p>
    </form>
  );
}

export default function PreorderModal() {
  const { isOpen, selectedProductId, totalOpens, closeModal } = usePreorderModal();
  const [successData, setSuccessData] = useState<{ productId: string; quantity: number } | null>(null);

  // Escape key handler
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  }, [closeModal]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  // Reset success data when modal closes (via closeModal callback wrapper)
  const handleClose = useCallback(() => {
    setSuccessData(null);
    closeModal();
  }, [closeModal]);

  const handleSuccess = useCallback((productId: string, quantity: number) => {
    setSuccessData({ productId, quantity });
  }, []);

  const selectedProduct = successData ? PRODUCTS.find(p => p.id === successData.productId) : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preorder-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            variants={modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal Content */}
          <motion.div
            variants={modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-cream transition-colors z-10"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {successData ? (
              /* Success State */
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-yarn-sage to-yarn-sky mx-auto mb-6 flex items-center justify-center"
                >
                  <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>

                <h3 className="font-serif text-2xl text-charcoal mb-3">
                  Thank You!
                </h3>
                <p className="text-slate mb-6">
                  Your pre-order request has been received. We&apos;ll send you a confirmation
                  email with payment details shortly.
                </p>

                {selectedProduct && (
                  <div className="bg-cream rounded-xl p-4 mb-6">
                    <p className="text-sm text-muted mb-1">You pre-ordered</p>
                    <p className="font-serif text-lg text-charcoal">{selectedProduct.name}</p>
                    <p className="text-slate">Quantity: {successData.quantity}</p>
                  </div>
                )}

                <Button variant="primary" onClick={handleClose}>
                  Close
                </Button>
              </div>
            ) : (
              /* Form State */
              <div className="p-8">
                <div className="mb-6">
                  <h3 id="preorder-modal-title" className="font-serif text-2xl text-charcoal mb-2">
                    Pre-order Now
                  </h3>
                  <p className="text-slate">
                    Fill in your details and we&apos;ll reach out to confirm your order.
                  </p>
                </div>

                <PreorderForm
                  key={totalOpens}
                  selectedProductId={selectedProductId}
                  onSuccess={handleSuccess}
                />
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
