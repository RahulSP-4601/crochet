"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePreorderModal } from "@/context/PreorderModalContext";
import { PRODUCTS } from "@/lib/constants";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import GradientBlob from "../ui/GradientBlob";

// Simplified animations for better performance
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Default product fallback for defensive rendering
const DEFAULT_PRODUCT = {
  id: 'default',
  name: 'Handcrafted Crochet',
  tagline: 'Made with love',
  description: 'Beautiful handcrafted crochet pieces',
  highlights: [],
  price: 1999,
  currency: 'INR',
  image: '/images/artisan-purse.png'
};

export default function HeroSection() {
  const { openModal } = usePreorderModal();
  const heroProduct = PRODUCTS.find(p => p.id === 'artisan-purse') ?? PRODUCTS[0] ?? DEFAULT_PRODUCT;

  const scrollToProducts = () => {
    const element = document.querySelector("#products");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  if (!heroProduct) {
    return null;
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-ivory pt-20">
      {/* Background Gradient Blobs - reduced to 2 for performance */}
      <GradientBlob color="#F8B4B4" size="xl" className="top-10 -left-20" />
      <GradientBlob color="#C4B5FD" size="lg" className="bottom-10 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1 }}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeIn} transition={{ duration: 0.5 }}>
              <Badge variant="gradient" className="mb-6">
                <span className="mr-2">✨</span>
                Launching Soon
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeIn}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-charcoal leading-tight mb-6"
            >
              Handcrafted comfort.{" "}
              <span className="bg-gradient-to-r from-yarn-rose via-yarn-gold to-yarn-lavender bg-clip-text text-transparent">
                Made to be remembered.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Premium chunky crochet pieces crafted by hand — ultra-soft,
              photo-ready, and made to gift. Every stitch tells a story of love.
            </motion.p>

            <motion.div
              variants={fadeIn}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button variant="primary" size="lg" onClick={() => openModal()}>
                Pre-order Now
              </Button>
              <Button variant="outline" size="lg" onClick={scrollToProducts}>
                Explore Collection
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={fadeIn}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-muted"
            >
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-yarn-gold"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm">100% Handmade</span>
              </div>
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-yarn-sage"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span className="text-sm">Baby-Safe Materials</span>
              </div>
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-yarn-lavender"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
                <span className="text-sm">Gift-Ready</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative max-w-2xl mx-auto lg:max-w-6xl">
              {/* Most Popular Badge */}
              <motion.div
                className="absolute -top-3 -right-3 z-20 bg-linear-to-r from-yarn-rose to-yarn-gold text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
              >
                <span className="text-sm">⭐</span>
                Most Pre-ordered
              </motion.div>

              {/* Main Image Container */}
              <div className="relative w-full h-auto rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={heroProduct.image}
                  alt={heroProduct.name}
                  width={1152}
                  height={768}
                  className="w-full h-auto"
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              </div>

              {/* Floating Price Badge - Redesigned */}
              <motion.div
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-lg px-5 py-2.5 flex items-center gap-2 border border-gray-100"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-yarn-lavender" />
                <span className="text-xs text-muted">From</span>
                <span className="font-serif text-lg text-charcoal">₹{heroProduct.price.toLocaleString('en-IN')}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - CSS animation instead of Framer */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-charcoal/30 flex justify-center pt-2 animate-bounce">
          <div className="w-1.5 h-3 rounded-full bg-charcoal/30" />
        </div>
      </div>
    </section>
  );
}
