"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BadgeCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { featuredCredential, heroCopy } from "@/constants/portfolio";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { SplitText } from "@/components/split-text";
import { Magnetic } from "@/components/magnetic";
import { FollowText } from "@/components/effects/follow-text";
import { useIntroDone } from "@/lib/intro";

export function HeroSection() {
  const ref = React.useRef<HTMLElement>(null);
  const introDone = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: introDone ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-28"
    >
      <HeroCanvas />
      <FollowText text="Available for new work ✦" />

      <motion.div style={{ y, opacity }} className="section-padding relative z-10 mx-auto w-full max-w-[110rem]">
        <motion.div {...fade(1.0)} className="label mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            Available for new work
          </span>
          <span>{heroCopy.location}</span>
          <Link
            href="#credentials"
            className="group flex items-center gap-2 whitespace-nowrap rounded-full border border-accent/40 bg-background/40 px-3 py-1.5 text-foreground backdrop-blur-sm transition-colors hover:border-accent"
          >
            <BadgeCheck className="h-3.5 w-3.5 text-accent" />
            {featuredCredential.name}
            <span className="hidden text-muted-foreground sm:inline">· {featuredCredential.issuer}</span>
          </Link>
        </motion.div>

        <h1 className="font-display font-bold uppercase leading-[0.82] tracking-tighter text-[clamp(4.2rem,17.5vw,19rem)]">
          <span className="block">
            <SplitText text="Jatin" waitForIntro delay={0.1} stagger={0.1} />
          </span>
          <span className="block">
            <SplitText text="Panghal" waitForIntro delay={0.25} wordClassName="text-stroke" />
          </span>
        </h1>

        <div className="mt-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl space-y-5">
            <motion.p {...fade(1.1)} className="font-serif-italic text-3xl text-accent sm:text-4xl">
              {heroCopy.role}
            </motion.p>
            <motion.p {...fade(1.2)} className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {heroCopy.intro}
            </motion.p>
          </div>

          <motion.div {...fade(1.3)} className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link
                href="#projects"
                data-cursor="View"
                className="group flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-accent-foreground"
              >
                Selected work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="#contact"
                className="flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold transition hover:border-foreground"
              >
                Get in touch
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        {...fade(1.6)}
        className="label absolute bottom-6 right-6 hidden items-center gap-2 text-muted-foreground sm:flex lg:right-16"
      >
        Scroll <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </motion.div>
    </section>
  );
}
