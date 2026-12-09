"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { linkedin, type LinkedInPost } from "@/constants/portfolio";
import { published } from "@/lib/draft";
import { DraftBadge } from "@/components/draft-badge";
import { Magnetic } from "@/components/magnetic";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const PAPER = { background: "#f3efe5", color: "#17140f" };

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** One issue, printed on paper. */
function Letter({ post, issue, active }: { post: LinkedInPost; issue: number; active: boolean }) {
  const first = post.excerpt.charAt(0);
  return (
    <article
      style={PAPER}
      className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] ring-1 ring-black/10 sm:p-10"
    >
      {/* paper grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.4 0 0 0 0 0.32 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <header className="relative flex items-center justify-between gap-4 border-b-2 border-current pb-4">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em]">
          <span className="rounded bg-accent px-1.5 py-0.5 text-accent-foreground">No. {String(issue).padStart(2, "0")}</span>
          <span className="ml-3 opacity-60">{post.kind}</span>
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] opacity-60">{post.date}</span>
      </header>

      <h3 className="font-display relative mt-7 text-3xl font-semibold leading-[1.02] tracking-tight sm:text-[2.6rem]">
        {post.title}
      </h3>
      <DraftBadge show={post.draft} />

      <p className="relative mt-6 line-clamp-5 text-base leading-relaxed opacity-80 sm:text-lg">
        <span className="font-serif-italic float-left mr-2 mt-1 text-[3.6rem] leading-[0.8]">{first}</span>
        {post.excerpt.slice(1)}
      </p>

      <footer className="relative mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-current/20 pt-5">
        <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs opacity-60">
          {post.tags.map((t) => (
            <li key={t}>#{t.replace(/\s+/g, "")}</li>
          ))}
        </ul>
        {post.url ? (
          <Link
            href={post.url}
            target="_blank"
            rel="noreferrer"
            tabIndex={active ? 0 : -1}
            data-cursor="Read"
            className="group inline-flex items-center gap-2 rounded-full bg-[#17140f] px-5 py-2.5 text-sm font-semibold text-[#f3efe5]"
          >
            Read on LinkedIn
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        ) : null}
      </footer>
    </article>
  );
}

const PIN_QUERY = "(min-width: 1024px) and (min-height: 760px)";
/** Big enough for the book to stay pinned while the page scrolls past. */
function usePinned() {
  return React.useSyncExternalStore(
    (cb) => {
      const q = window.matchMedia(PIN_QUERY);
      q.addEventListener("change", cb);
      return () => q.removeEventListener("change", cb);
    },
    () => window.matchMedia(PIN_QUERY).matches,
    () => false
  );
}

/** Scroll distance (in screens) it takes to turn from one issue to the next. */
const SCREENS_PER_ISSUE = 0.7;

export function WritingSection() {
  const posts = published(linkedin.posts);
  const n = posts.length;
  const reduce = useReducedMotion();
  const pinned = usePinned() && !reduce;
  const track = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.1", "end end"] });
  const [want, setWant] = React.useState(0);
  const [top, setTop] = React.useState(0);
  const [dir, setDir] = React.useState(1);
  /** the page being turned, if any */
  const [flip, setFlip] = React.useState<{ from: number; to: number; dir: number; fast: boolean } | null>(null);

  // the page you have scrolled to
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pinned && n) setWant(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });

  const turnTo = (to: number, step: number, fast = false) => {
    if (flip || to === top) return;
    setDir(step);
    if (reduce) setTop(to);
    else setFlip({ from: top, to, dir: step, fast });
  };

  // turn one page at a time towards the scrolled-to page (quicker when it is further away)
  React.useEffect(() => {
    if (!pinned || flip || want === top) return;
    const step = want > top ? 1 : -1;
    turnTo(top + step, step, Math.abs(want - top) > 1);
  });

  if (!n) return null;

  // buttons, the contents list and swipes: remember the choice so the scroll-driven turning does not undo it
  const pick = (to: number, step: number) => {
    setWant(to);
    turnTo(to, step);
  };
  const go = (step: number) => pick((top + step + n) % n, step);
  const endFlip = () => {
    if (!flip) return;
    setTop(flip.to);
    setFlip(null);
  };
  const onPanEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 70) go(info.offset.x < 0 ? 1 : -1);
  };
  const issueOf = (i: number) => n - i; // newest first, numbered from the oldest

  return (
    <section id="writing" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-14">
        <SectionHeader index="07" title="Writing" heading="Dispatches on building with AI." />

        <div
          ref={track}
          style={pinned ? { height: `calc(100vh + ${(n - 1) * SCREENS_PER_ISSUE * 100}vh)` } : undefined}
        >
        <div className={cn("grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16", pinned && "sticky top-24")}>
          {/* masthead + contents */}
          <Reveal>
            <p className="label flex items-center gap-2 text-muted-foreground">
              <LinkedinIcon className="h-3.5 w-3.5 text-accent" /> The newsletter, via LinkedIn
            </p>
            <p className="font-serif-italic mt-6 text-3xl leading-snug sm:text-4xl">{linkedin.blurb}</p>

            <ol className="mt-10 border-t border-border">
              {posts.map((p, i) => {
                const on = i === (flip ? flip.to : top);
                return (
                  <li key={p.title + i}>
                    <button
                      type="button"
                      onClick={() => pick(i, i > top ? 1 : -1)}
                      aria-current={on ? "true" : undefined}
                      className="group flex w-full items-baseline gap-5 border-b border-border py-4 text-left"
                    >
                      <span className={cn("label w-16 shrink-0 whitespace-nowrap tabular-nums transition-colors", on ? "text-accent" : "text-muted-foreground")}>
                        No. {String(issueOf(i)).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "line-clamp-1 flex-1 text-lg transition-colors",
                          on ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                        )}
                      >
                        {p.title}
                      </span>
                      <span className="label hidden shrink-0 text-muted-foreground sm:inline">{p.date.slice(-4)}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Magnetic>
                <Link
                  href={linkedin.profile}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <LinkedinIcon className="h-4 w-4" /> Follow on LinkedIn
                </Link>
              </Magnetic>
              <Link
                href={linkedin.activity}
                target="_blank"
                rel="noreferrer"
                className="label text-muted-foreground transition-colors hover:text-accent"
              >
                All posts ↗
              </Link>
            </div>
          </Reveal>

          {/* the book */}
          <Reveal delay={0.08}>
            <motion.div
              className="relative mx-auto h-[33rem] w-full max-w-2xl cursor-grab touch-pan-y select-none sm:h-[34rem]"
              style={{ perspective: 2200 }}
              role="region"
              aria-roledescription="carousel"
              aria-label="LinkedIn posts"
              tabIndex={0}
              data-cursor="Flip"
              onPanEnd={onPanEnd}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(1);
                if (e.key === "ArrowLeft") go(-1);
              }}
            >
              {/* the thickness of the remaining pages */}
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] bg-[#bdb6a4]" />
              <div aria-hidden className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[1.75rem] bg-[#dcd6c6]" />

              {/* the page lying flat underneath */}
              {(() => {
                const i = flip ? (flip.dir > 0 ? flip.to : flip.from) : top;
                return (
                  <div key={`flat-${i}`} className="absolute inset-0">
                    <Letter post={posts[i]} issue={issueOf(i)} active={!flip} />
                  </div>
                );
              })()}

              {/* the page in the air */}
              {flip ? (
                <motion.div
                  key={`leaf-${flip.from}-${flip.to}`}
                  className="absolute inset-0 z-10"
                  style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                  initial={{ rotateY: flip.dir > 0 ? 0 : -180 }}
                  animate={{ rotateY: flip.dir > 0 ? -180 : 0 }}
                  transition={{ duration: flip.fast ? 0.5 : 0.95, ease: [0.45, 0.05, 0.25, 1] }}
                  onAnimationComplete={endFlip}
                >
                  <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                    <Letter
                      post={posts[flip.dir > 0 ? flip.from : flip.to]}
                      issue={issueOf(flip.dir > 0 ? flip.from : flip.to)}
                      active={false}
                    />
                  </div>
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 rounded-[1.75rem] shadow-2xl"
                    // the turned page fades as it lands, so it never sits on the contents list
                    initial={{ opacity: flip.dir > 0 ? 1 : 0 }}
                    animate={{ opacity: flip.dir > 0 ? [1, 1, 0] : [0, 1, 1] }}
                    transition={{ duration: flip.fast ? 0.5 : 0.95, times: flip.dir > 0 ? [0, 0.65, 1] : [0, 0.35, 1] }}
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      background: "linear-gradient(90deg, #f3efe5 55%, #cfc8b5)",
                    }}
                  />
                </motion.div>
              ) : null}

              {/* spine */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 rounded-l-[1.75rem] bg-gradient-to-r from-black/30 to-transparent"
              />
            </motion.div>

            <div className="mx-auto mt-8 flex max-w-2xl items-center justify-between">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous issue"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition hover:border-accent hover:text-accent"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="label flex items-center gap-3 text-muted-foreground">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={top}
                    initial={{ y: dir * 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -dir * 14, opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="tabular-nums text-foreground"
                  >
                    {String(top + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
                / {String(n).padStart(2, "0")}
                <span className="hidden sm:inline">· {pinned ? "scroll to turn the page" : "swipe to turn the page"}</span>
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next issue"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition hover:border-accent hover:text-accent"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </Reveal>
        </div>
        </div>
      </div>
    </section>
  );
}
