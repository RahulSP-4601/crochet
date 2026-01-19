'use client';

import { PreorderModalProvider } from '@/context/PreorderModalContext';
import { ProductPreviewProvider } from '@/context/ProductPreviewContext';
import { PRODUCTS } from '@/lib/constants';

// Layout Components
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// Section Components
import HeroSection from '@/components/sections/HeroSection';
import ProductsSection from '@/components/sections/ProductsSection';
import SpotlightSection from '@/components/sections/SpotlightSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import PreorderSection from '@/components/sections/PreorderSection';
import FAQSection from '@/components/sections/FAQSection';
import LaunchingBanner from '@/components/sections/LaunchingBanner';

// UI Components
import StitchDivider from '@/components/ui/StitchDivider';

// Modal Components
import PreorderModal from '@/components/modals/PreorderModal';
import ProductPreviewModal from '@/components/modals/ProductPreviewModal';

export default function Home() {
  return (
    <PreorderModalProvider>
      <ProductPreviewProvider>
        <main className="min-h-screen bg-ivory">
          {/* Navigation */}
          <Navbar />

          {/* Hero Section */}
          <HeroSection />

          {/* Decorative Divider */}
          <StitchDivider />

          {/* Products Grid */}
          <ProductsSection />

          {/* Product Spotlights - Alternating Layout */}
          {PRODUCTS.map((product, index) => (
            <div key={product.id}>
              <StitchDivider />
              <SpotlightSection product={product} reversed={index % 2 === 1} />
            </div>
          ))}

          {/* Decorative Divider */}
          <StitchDivider />

          {/* Why Us Section */}
          <WhyUsSection />

          {/* Decorative Divider */}
          <StitchDivider />

          {/* Pre-order CTA Section */}
          <PreorderSection />

          {/* Decorative Divider */}
          <StitchDivider />

          {/* FAQ Section */}
          <FAQSection />

          {/* Footer */}
          <Footer />

          {/* Fixed Launching Soon Banner */}
          <LaunchingBanner />

          {/* Modals */}
          <PreorderModal />
          <ProductPreviewModal />

          {/* Spacer for fixed banner */}
          <div className="h-12" />
        </main>
      </ProductPreviewProvider>
    </PreorderModalProvider>
  );
}
