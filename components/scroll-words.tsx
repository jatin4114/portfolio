"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

function Word({
  word,
  range,
  progress,
  dim,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  dim: number;
}) {
  const opacity = useTransform(progress, range, [dim, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

/**
 * Paragraph whose words light up one by one as you scroll through it.
 * `dim` is how faded a word starts (smaller text reads better with a higher value).
 */
export function ScrollWords({
  text,
  className,
  dim = 0.14,
}: {
  text: string;
  className?: string;
  dim?: number;
}) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} word={w} range={[start, end]} progress={scrollYProgress} dim={dim} />
        );
      })}
    </p>
  );
}
