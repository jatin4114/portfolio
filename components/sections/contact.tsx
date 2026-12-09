"use client";

import Link from "next/link";
import * as React from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight } from "lucide-react";
import { contactLinks } from "@/constants/portfolio";
import { Magnetic } from "@/components/magnetic";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";

const fieldClass =
  "w-full border-0 border-b border-border bg-transparent px-0 py-4 text-lg text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-accent";

export function ContactSection() {
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const autoReplyTemplateId = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setErrorMessage("Email service is not configured yet.");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.get("name"),
          from_email: formData.get("email"),
          message: formData.get("message"),
          to_email: "info@jatinpanghal.com",
        },
        publicKey
      );
      if (autoReplyTemplateId) {
        await emailjs.send(
          serviceId,
          autoReplyTemplateId,
          {
            from_name: formData.get("name"),
            from_email: formData.get("email"),
            message: formData.get("message"),
            to_email: formData.get("email"),
          },
          publicKey
        );
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="section-padding mx-auto max-w-[90rem]">
        <p className="label mb-8 flex items-center gap-3 text-muted-foreground">
          <span className="text-accent">10</span>
          <span className="h-px w-10 bg-border" />
          Contact
        </p>

        <h2 className="font-display text-[clamp(3rem,10vw,10rem)] font-bold uppercase leading-[0.88] tracking-tighter">
          <SplitText text="Let's build" stagger={0.08} />
          <br />
          <SplitText text="something" stagger={0.08} delay={0.15} wordClassName="text-stroke" />
          <br />
          <SplitText text="ambitious." stagger={0.08} delay={0.3} wordClassName="font-serif-italic !normal-case text-accent" />
        </h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <ul className="divide-y divide-border border-y border-border">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Go"
                    className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-accent"
                  >
                    <span>
                      <span className="label block text-muted-foreground">{link.label}</span>
                      <span className="mt-1 block text-lg font-medium sm:text-xl">{link.value}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block">
                  <span className="label text-muted-foreground">Name</span>
                  <input type="text" name="name" required placeholder="Your name" className={fieldClass} />
                </label>
                <label className="block">
                  <span className="label text-muted-foreground">Email</span>
                  <input type="email" name="email" required placeholder="you@email.com" className={fieldClass} />
                </label>
              </div>
              <label className="block">
                <span className="label text-muted-foreground">Project details</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about the product, timeline, and goals."
                  className={fieldClass + " resize-none"}
                />
              </label>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    data-cursor="Send"
                    className="rounded-full bg-accent px-10 py-5 text-sm font-semibold text-accent-foreground disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </Magnetic>
                <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                  {status === "sent" ? "Message sent — talk soon." : null}
                  {status === "error" ? errorMessage ?? "Unable to send message." : null}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
