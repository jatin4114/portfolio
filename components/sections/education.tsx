"use client";

import { GraduationCap } from "lucide-react";
import { education } from "@/constants/portfolio";
import { published } from "@/lib/draft";
import { DraftBadge } from "@/components/draft-badge";
import { Reveal } from "@/components/reveal";
import { ScrollWords } from "@/components/scroll-words";
import { SectionHeader } from "@/components/section-header";

/** Last section on the page, after Contact. */
export function EducationSection() {
  const edu = published(education);
  if (!edu.length) return null;

  return (
    <section id="education" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem] space-y-14">
        <SectionHeader index="10" title="Education" heading="Where it started." />

        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-7 sm:p-10">
            <p className="label flex items-center gap-2 text-muted-foreground">
              <GraduationCap className="h-4 w-4 text-accent" /> Education
            </p>
            <ul className="mt-8 space-y-8">
              {edu.map((e) => (
                <li key={e.degree + e.school}>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl font-semibold sm:text-3xl">{e.degree}</h3>
                    <DraftBadge show={e.draft} />
                  </div>
                  <p className="font-serif-italic mt-2 text-xl text-accent">{e.school}</p>
                  <p className="label mt-3 text-muted-foreground">{e.period}</p>
                  {e.detail ? (
                    <ScrollWords text={e.detail} className="mt-4 text-muted-foreground" dim={0.3} />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
