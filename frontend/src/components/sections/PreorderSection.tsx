'use client';

import { usePreorderModal } from '@/context/PreorderModalContext';
import Button from '../ui/Button';
import GradientBlob from '../ui/GradientBlob';

export default function PreorderSection() {
  const { openModal } = usePreorderModal();

  return (
    <section id="preorder" className="relative py-24 bg-ivory overflow-hidden">
      {/* Background Blobs - static for performance */}
      <GradientBlob color="#F8B4B4" size="lg" className="top-0 left-0" />
      <GradientBlob color="#C4B5FD" size="xl" className="bottom-0 right-0" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-yarn-lavender font-medium mb-4">
          Limited Pre-orders
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-6">
          Reserve Your{' '}
          <span className="bg-linear-to-r from-yarn-rose via-yarn-gold to-yarn-lavender bg-clip-text text-transparent">
            Handcrafted Piece
          </span>
        </h2>

        <p className="text-slate text-lg max-w-2xl mx-auto mb-8">
          Due to the handcrafted nature of our products, we can only take a limited
          number of orders each month. Pre-order now to secure your spot and receive
          exclusive early-bird pricing.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button variant="primary" size="lg" onClick={() => openModal()}>
            Pre-order Now
          </Button>
          <Button variant="outline" size="lg" onClick={() => {
            const element = document.querySelector('#products');
            element?.scrollIntoView({ behavior: 'smooth' });
          }}>
            View Products
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-yarn-rose/20 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-yarn-rose" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-serif text-lg text-charcoal mb-1">Early Bird Discount</h4>
            <p className="text-muted text-sm">10% off for pre-orders</p>
          </div>

{/* Free Shipping - Commented out for now, will decide later
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-yarn-gold/20 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-yarn-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h4 className="font-serif text-lg text-charcoal mb-1">Free Shipping</h4>
            <p className="text-muted text-sm">On all pre-orders</p>
          </div>
*/}

          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-yarn-lavender/20 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-yarn-lavender" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
            </div>
            <h4 className="font-serif text-lg text-charcoal mb-1">Gift Packaging</h4>
            <p className="text-muted text-sm">Premium gift wrap included</p>
          </div>
        </div>
      </div>
    </section>
  );
}
