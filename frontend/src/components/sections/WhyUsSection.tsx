'use client';

import { BENEFITS } from '@/lib/constants';
import BenefitTile from '../ui/BenefitTile';

export default function WhyUsSection() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-yarn-lavender font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-6">
            The Crochet Difference
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto">
            Every piece we create is more than just a product — it&apos;s a labor of love,
            crafted with care and designed to become a cherished part of your family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((benefit, index) => (
            <BenefitTile key={benefit.title} benefit={benefit} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
