import React, { useState } from'react';
import { ArrowRight, ChevronDown, ChevronUp } from'lucide-react';
import { faqs } from'../../data/faqs';

export const FAQSection = ({ onNavigate }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section className="py-12 sm:py-16 bg-transparent border-b border-[#E5D9C5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-[#8C5E35] mb-1.5">
            Questions & Answers
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F110B] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#5A493F] mt-2">
            Everything you need to know about our sun-cooked pickles, natural preservation, and shipping
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#FFFDF9] rounded-2xl border border-[#E2D6C3] overflow-hidden transition-colors duration-200"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-serif font-semibold text-base sm:text-lg text-[#1F110B] hover:text-[#1E5631] transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <div className="w-8 h-8 rounded-lg bg-[#FAF4E6] flex items-center justify-center shrink-0">
                  {openIndex === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#2D1810]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#2D1810]" />
                  )}
                </div>
              </button>

              {openIndex === idx && (
                <div className="px-4 sm:px-5 pb-5 pt-3 text-sm sm:text-base text-[#5A493F] leading-relaxed border-t border-[#E2D6C3]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => onNavigate('faq')}
            className="text-sm font-semibold text-[#1E5631] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Have more questions? Visit our complete FAQ Center</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
