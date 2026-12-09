"use client";

import Link from "next/link";
import { ArrowUpRight, Award, BadgeCheck } from "lucide-react";
import { achievements, certifications } from "@/constants/portfolio";
import { published } from "@/lib/draft";
import { DraftBadge } from "@/components/draft-badge";
import { Reveal } from "@/components/reveal";
import { ScrollWords } from "@/components/scroll-words";
import { SectionHeader } from "@/components/section-header";

export function CredentialsSection() {
  const wins = published(achievements);
  const certs = published(certifications);
  if (!wins.length && !certs.length) return null;

  return (
    <section id="credentials" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-14">
        <SectionHeader index="06" title="Credentials" heading="Wins and certifications." />

        <div className="grid gap-5">
          {wins.length ? (
            <Reveal delay={0.08} className="h-full">
              <div className="h-full rounded-3xl border border-border bg-card p-7 sm:p-10">
                <p className="label flex items-center gap-2 text-muted-foreground">
                  <Award className="h-4 w-4 text-accent" /> Achievements
                </p>
                <ul className="mt-8 divide-y divide-border">
                  {wins.map((a) => (
                    <li key={a.title} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl font-semibold">{a.title}</h3>
                        <span className="label text-muted-foreground">{a.year}</span>
                      </div>
                      <p className="mt-1 flex items-center gap-3 text-accent">
                        {a.event} <DraftBadge show={a.draft} />
                      </p>
                      <ScrollWords text={a.detail} className="mt-3 text-muted-foreground" dim={0.3} />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}
        </div>

        {certs.length ? (
          <div>
            <p className="label mb-6 flex items-center gap-2 text-muted-foreground">
              <BadgeCheck className="h-4 w-4 text-accent" /> Certifications
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((c, i) => {
                const body = (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted font-display text-lg font-bold text-accent">
                        {c.issuer.slice(0, 2).toUpperCase()}
                      </span>
                      {c.url ? (
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      ) : (
                        <DraftBadge show={c.draft} />
                      )}
                    </div>
                    <h3 className="font-display mt-8 text-xl font-semibold leading-snug">{c.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {c.issuer}
                      {c.date ? ` · ${c.date}` : ""}
                    </p>
                  </>
                );
                return (
                  <Reveal key={`${c.name}-${i}`} delay={(i % 3) * 0.06}>
                    {c.url ? (
                      <Link
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="Verify"
                        className="group block h-full rounded-3xl border border-border bg-card p-7 transition-colors hover:border-accent/50"
                      >
                        {body}
                      </Link>
                    ) : (
                      <div className="group h-full rounded-3xl border border-border bg-card p-7">{body}</div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
