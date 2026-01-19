'use client';

import { motion } from 'framer-motion';

export default function LaunchingBanner() {
  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-yarn-rose via-yarn-gold to-yarn-lavender py-3"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center font-serif text-charcoal font-medium text-sm sm:text-base">
          <span className="mr-2">✨</span>
          Launching Soon — Pre-orders Now Open!
          <span className="ml-2">✨</span>
        </p>
      </div>
    </motion.div>
  );
}
