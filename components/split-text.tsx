"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { useIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** wait for the preloader to finish (hero only) */
  waitForIntro?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/** Masked word-by-word rise: each word slides up from behind a clipping line. */
export function SplitText({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  waitForIntro = false,
  as = "span",
}: SplitTextProps) {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const introDone = useIntroDone();
  const ready = inView && (!waitForIntro || introDone);
  const Tag = motion[as] as typeof motion.span;
  const words = text.split(" ");

  return (
    <Tag
      ref={ref as React.Ref<HTMLSpanElement>}
      className={cn("inline-block", className)}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className={cn("inline-block will-change-transform", wordClassName)}
            initial={{ y: "115%", rotate: 4 }}
            animate={ready ? { y: "0%", rotate: 0 } : undefined}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * stagger,
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
