"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Star } from "lucide-react";
import type { GitHubStats } from "@/lib/github";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#663399",
  "Jupyter Notebook": "#DA5B0B",
  Solidity: "#AA6746",
  Java: "#b07219",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Shell: "#89e051",
};

function relative(date: string) {
  const days = Math.round((Date.now() - +new Date(date)) / 86_400_000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.round(days / 30)}mo ago`;
  return `${Math.round(days / 365)}y ago`;
}

function Calendar({ calendar }: { calendar: NonNullable<GitHubStats["calendar"]> }) {
  const max = Math.max(1, ...calendar.weeks.flat().map((d) => d.count));
  const level = (c: number) => (c === 0 ? 0 : Math.min(4, Math.ceil((c / max) * 4)));
  const alpha = [0, 0.25, 0.5, 0.75, 1];
  return (
    <div className="overflow-x-auto" data-lenis-prevent>
      <div className="flex min-w-max gap-[3px]">
        {calendar.weeks.map((w, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {w.map((d) => {
              const l = level(d.count);
              return (
                <motion.span
                  key={d.date}
                  title={`${d.count} contributions on ${d.date}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: wi * 0.008, duration: 0.3 }}
                  className="block h-[11px] w-[11px] rounded-[3px]"
                  style={{
                    background:
                      l === 0 ? "var(--muted)" : `color-mix(in srgb, var(--accent) ${alpha[l] * 100}%, var(--muted))`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function GitHubView({ stats, accounts }: { stats: GitHubStats | null; accounts: string[] }) {
  return (
    <section id="github" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader index="08" title="Open source" heading="Building in public on GitHub." />
          <div className="flex flex-wrap gap-3">
            {accounts.map((a) => (
              <Link
                key={a}
                href={`https://github.com/${a}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition hover:border-foreground"
              >
                <Github className="h-4 w-4" /> @{a}
              </Link>
            ))}
          </div>
        </div>

        {stats ? (
          <>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Public repos", value: stats.publicRepos },
                { label: "Stars earned", value: stats.stars },
                { label: "Followers", value: stats.followers },
                {
                  label: stats.calendar ? "Contributions (1y)" : "Accounts",
                  value: stats.calendar ? stats.calendar.total : accounts.length,
                },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 0.06} y={16} className="bg-background p-7">
                  <p className="label text-muted-foreground">{s.label}</p>
                  <p className="font-display mt-5 text-5xl font-semibold tabular-nums">{s.value}</p>
                </Reveal>
              ))}
            </div>

            {stats.calendar ? (
              <Reveal className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                <p className="label mb-6 text-muted-foreground">Contribution activity · last 12 months</p>
                <Calendar calendar={stats.calendar} />
              </Reveal>
            ) : null}

            <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
              <Reveal className="rounded-3xl border border-border bg-card p-7 sm:p-8">
                <p className="label text-muted-foreground">Languages across repos</p>
                <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-muted">
                  {stats.languages.map((l) => (
                    <motion.span
                      key={l.name}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.share * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                      style={{ background: LANG_COLORS[l.name] ?? "var(--accent)" }}
                    />
                  ))}
                </div>
                <ul className="mt-6 space-y-3">
                  {stats.languages.map((l) => (
                    <li key={l.name} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: LANG_COLORS[l.name] ?? "var(--accent)" }}
                        />
                        {l.name}
                      </span>
                      <span className="tabular-nums text-muted-foreground">{Math.round(l.share * 100)}%</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2">
                {stats.recent.map((r, i) => (
                  <Reveal key={`${r.owner}/${r.name}`} delay={(i % 2) * 0.06} y={16}>
                    <Link
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-colors hover:border-accent/50"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-display text-lg font-semibold leading-tight">{r.name}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                        {r.description ?? "No description"}
                      </p>
                      <div className="label mt-auto flex items-center gap-4 pt-5 !text-[0.62rem] text-muted-foreground">
                        {r.language ? (
                          <span className="flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ background: LANG_COLORS[r.language] ?? "var(--accent)" }}
                            />
                            {r.language}
                          </span>
                        ) : null}
                        {r.stars ? (
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" /> {r.stars}
                          </span>
                        ) : null}
                        <span>{relative(r.pushedAt)}</span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </>
        ) : (
          <p className="text-muted-foreground">Live GitHub stats are unavailable right now. Visit the profiles above.</p>
        )}
      </div>
    </section>
  );
}
