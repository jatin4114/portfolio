"use client";

import * as React from "react";
import Image from "next/image";
import type { Project } from "@/constants/portfolio";
import { cn } from "@/lib/utils";

type ProjectMediaProps = {
  project: Project;
  /** show native controls + sound toggle (case-study view) */
  controls?: boolean;
  /** with `controls`: start muted when scrolled into view and pause when it leaves (inline case study) */
  playInView?: boolean;
  priority?: boolean;
  className?: string;
};

/**
 * Video-first media. Plays muted + looped only while at least 40% visible
 * (saves battery and bandwidth), falls back to the poster when there is no
 * video yet or the user prefers reduced motion.
 */
export function ProjectMedia({ project, controls = false, playInView = false, priority, className }: ProjectMediaProps) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = React.useState(false);

  React.useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  React.useEffect(() => {
    const v = ref.current;
    if (!v || (controls && !playInView) || reduce) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: playInView ? 0.55 : 0.4 }
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, [controls, playInView, reduce, project.video, project.preview]);

  // case study: play with sound; if the browser blocks audible autoplay, fall back to muted
  React.useEffect(() => {
    const v = ref.current;
    if (!v || !controls || playInView) return;
    v.volume = 0.8;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }, [controls, playInView, project.video]);

  const src = controls ? project.video : project.preview ?? project.video;
  if (src) {
    return (
      <video
        ref={ref}
        className={cn("absolute inset-0 h-full w-full", controls ? "bg-black object-contain" : "object-cover", className)}
        src={src}
        poster={project.poster}
        muted={!controls || playInView}
        loop={!controls || playInView}
        playsInline
        preload="metadata"
        controls={controls}
        aria-label={`${project.title} walkthrough video`}
      />
    );
  }

  return (
    <Image
      src={project.poster}
      alt={`${project.title} preview`}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 60vw, 100vw"
      className={cn("object-cover", className)}
    />
  );
}
