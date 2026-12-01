'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FaqSectionContent } from '../../types/landingConfig.types';
import { Reveal, STRIPE_EASE } from '../motion/MotionPrimitives';

export interface FaqSectionProps {
  content: FaqSectionContent;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ content }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = content.items || [];

  if (items.length === 0) return null;

  return (
    <section
      id="faq"
      className="bg-white py-16 sm:py-20 border-b border-[#e3e8ee] scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10">
          {content.badge && (
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#533afd] mb-2">
              {content.badge}
            </span>
          )}
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0d253d] tracking-tight">
            {content.title || 'Giải Đáp Nhanh Trước Khi Bắt Đầu'}
          </h2>
          {content.subtitle && (
            <p className="text-sm sm:text-base text-[#64748d] mt-3 leading-relaxed">
              {content.subtitle}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <div className="divide-y divide-[#e3e8ee] border border-[#e3e8ee] rounded-2xl bg-white overflow-hidden shadow-stripe">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="relative">
                  {isOpen && (
                    <motion.span
                      layoutId="faq-active-bar"
                      transition={{ duration: 0.25, ease: STRIPE_EASE }}
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#533afd]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className={`w-full px-6 py-4 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isOpen ? 'bg-[#f6f9fc]/75' : 'hover:bg-[#f6f9fc]'
                    }`}
                  >
                    <span
                      className={`text-sm sm:text-base font-semibold transition-colors ${
                        isOpen ? 'text-[#4434d4]' : 'text-[#0d253d]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748d] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#533afd]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: STRIPE_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-sm text-[#273951] leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
