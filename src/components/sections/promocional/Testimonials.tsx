"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { PROMOCIONAL_CONTENT } from "@/data/promocional-content";

const { testimonials } = PROMOCIONAL_CONTENT;
const ITEM_COUNT = testimonials.items.length;

export const PromoTestimonials = () => {
  return (
    <PageSection sectionId="testimonials" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <Copy
          path="testimonials.title"
          fallback={testimonials.title}
          viewClassName="mb-12 block text-center text-3xl font-bold"
        />

        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {Array.from({ length: ITEM_COUNT }, (_, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:-translate-y-1 transition-transform duration-300"
            >
              <Quote className="text-primary/20 w-10 h-10 mb-4" />
              <div className="mb-6 flex-grow text-lg italic text-gray-700">
                &ldquo;
                <Copy
                  path={`testimonials.items[${idx}].quote`}
                  fallback={testimonials.items[idx]?.quote ?? ""}
                  viewClassName="inline text-lg italic text-gray-700"
                />
                &rdquo;
              </div>
              <div className="mt-auto border-t border-gray-100 pt-4">
                <Copy
                  path={`testimonials.items[${idx}].author`}
                  fallback={testimonials.items[idx]?.author ?? ""}
                  viewClassName="block font-bold text-text-main"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageSection>
  );
};
