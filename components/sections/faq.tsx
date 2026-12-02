"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/constants/portfolio";
import { published } from "@/lib/draft";
import { DraftBadge } from "@/components/draft-badge";
import { SectionHeader } from "@/components/section-header";

export function FaqSection() {
  const items = published(faqs as { q: string; a: string; draft?: boolean }[]);
  const [open, setOpen] = React.useState<number | null>(0);
  if (!items.length) return null;

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="section-padding mx-auto grid max-w-[90rem] gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader index="09" title="FAQ" heading="Quick answers." />
        <ul className="border-t border-border">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex flex-wrap items-center gap-3 text-xl font-medium sm:text-2xl">
                    {f.q} <DraftBadge show={f.draft} />
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted-foreground">{f.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
