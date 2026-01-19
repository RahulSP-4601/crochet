'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const faqs = [
  {
    question: 'How long does it take to receive my order?',
    answer: 'Each piece is handcrafted after your order is placed. Depending on the item, crafting takes 2-4 weeks. You\'ll receive tracking information once your piece ships.'
  },
  {
    question: 'What materials do you use?',
    answer: 'We use only premium, baby-safe yarns that are hypoallergenic, soft, and durable. All our materials meet international safety standards for children\'s products.'
  },
  {
    question: 'Can I request custom colors or sizes?',
    answer: 'Absolutely! We love creating custom pieces. Please mention your preferences in the special requests section when placing your pre-order, and we\'ll reach out to discuss details.'
  },
  {
    question: 'What is your return policy?',
    answer: 'Due to the handmade nature of our products, we don\'t accept returns. However, if there\'s any issue with your order, please contact us within 7 days and we\'ll make it right.'
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Currently, we ship within India only. International shipping will be available soon. Sign up for our newsletter to be notified when we expand!'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-pearl">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-yarn-lavender font-medium mb-4"
          >
            FAQ
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-6"
          >
            Questions & Answers
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-slate text-lg"
          >
            Everything you need to know about our products and process.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                id={`faq-question-${index}`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="font-serif text-lg text-charcoal pr-4">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5">
                      <p className="text-slate leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
