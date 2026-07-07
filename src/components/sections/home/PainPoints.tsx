"use client";

import { motion } from "framer-motion";
import {
  ClipboardPen,
  EyeOff,
  Link2Off,
  FileSpreadsheet,
  GraduationCap,
  Headset,
  type LucideIcon,
} from "lucide-react";
import { IconBox } from "@/components/shared/IconBox";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

const PAIN_POINT_ICONS: LucideIcon[] = [
  ClipboardPen,
  EyeOff,
  Link2Off,
  FileSpreadsheet,
  GraduationCap,
  Headset,
];

type PainPointItem = {
  text: string;
  icon?: string;
};

type PainPointsData = {
  topTitle: string;
  title: string;
  subtitle: string;
  items: PainPointItem[];
};

export const PainPointsSection = ({ data }: { data: PainPointsData }) => {
  return (
    <section className={cn("relative overflow-hidden bg-surface", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-primary">
            {data.topTitle}
          </span>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-text-main md:text-4xl">
            {ensurePeriod(data.title)}
          </h2>
          <p className="text-lg text-text-muted">{ensurePeriod(data.subtitle)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {data.items.map((item, idx) => {
            const Icon = PAIN_POINT_ICONS[idx] ?? ClipboardPen;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="group rounded-2xl border border-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/25 hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start gap-4">
                  <IconBox icon={Icon} variant="secondary" size="md" className="shrink-0" />
                  <p className="flex-1 leading-relaxed text-text-main">{ensurePeriod(item.text)}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
