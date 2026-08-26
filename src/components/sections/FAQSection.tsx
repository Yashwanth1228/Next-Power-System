"use client";

import React, { useState } from "react";
import { FAQSectionContent, FAQItem } from "@/types/faq";
import { defaultFAQData } from "@/data/faqData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, HelpCircle, MessageSquare } from "lucide-react";

interface FAQSectionProps {
  content?: FAQSectionContent;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  content = defaultFAQData,
}) => {
  const [openId, setOpenId] = useState<string | null>(
    content.items && content.items.length > 0 ? content.items[0].id : null
  );

  if (!content || content.enabled === false) {
    return null;
  }

  const activeItems = (content.items || [])
    .filter((item) => item.active !== false)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light relative overflow-hidden">
      <Container size="xl">
        <SectionReveal>
          {/* Section Header */}
          <SectionHeader
            pill={content.eyebrow || "QUESTIONS & ANSWERS"}
            pillVariant="orange"
            title={content.title || "Frequently Asked Questions"}
            description={content.description}
            align="center"
          />

          {/* FAQ Accordion List */}
          <div className="max-w-3xl mx-auto space-y-4 pt-4">
            {activeItems.map((item) => {
              const isOpen = openId === item.id;
              const questionId = `faq-question-${item.id}`;
              const answerId = `faq-answer-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 shadow-2xs overflow-hidden ${
                    isOpen
                      ? "border-orange-300 ring-1 ring-orange-200 shadow-md"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleFAQ(item.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-inset rounded-2xl group cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`p-2 rounded-xl border transition-colors ${
                          isOpen
                            ? "bg-orange-50 text-orange-600 border-orange-200"
                            : "bg-slate-50 text-slate-500 border-slate-200 group-hover:text-slate-700"
                        }`}
                      >
                        <HelpCircle className="w-5 h-5 shrink-0" />
                      </div>

                      <span className="text-base font-bold text-[#0F172A] leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <div
                      className={`p-1.5 rounded-full border transition-transform duration-200 shrink-0 ${
                        isOpen
                          ? "bg-orange-50 text-orange-600 border-orange-200 rotate-180"
                          : "bg-slate-50 text-slate-400 border-slate-200"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        role="region"
                        aria-labelledby={questionId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-[#475569] leading-relaxed border-t border-slate-100 font-normal">
                          <p>{item.answer}</p>
                          {item.category && (
                            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
                              <Badge variant="outline" className="text-[10px] bg-slate-50 text-slate-500 border-slate-200">
                                {item.category}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
};
