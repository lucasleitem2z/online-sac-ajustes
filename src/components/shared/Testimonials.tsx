"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { LAYOUT, formatSectionTitle, ensurePeriod } from "@/lib/utils";
import { PageSection } from "@/components/editor/PageSection";

interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
}

interface TestimonialsProps {
  data: {
    title: string;
    items: TestimonialItem[];
  };
}

export function TestimonialsSection({ data }: TestimonialsProps) {
  return (
    <PageSection sectionId="testimonials" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <h2 className={LAYOUT.sectionTitle}>{formatSectionTitle(data.title)}</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {data.items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-[var(--shadow-card)] border border-border flex flex-col hover:border-primary/25 hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
            >
              <Quote className="text-primary/20 w-10 h-10 mb-4 shrink-0" />
              <p className="text-lg text-text-main italic mb-6 flex-grow leading-relaxed">
                &ldquo;{ensurePeriod(item.quote)}&rdquo;
              </p>
              <div className="mt-auto border-t border-border pt-4">
                <p className="font-bold text-text-main">{item.author}</p>
                {item.role && (
                  <p className="text-sm text-text-muted mt-0.5">{item.role}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
