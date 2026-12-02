"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";

function useHyderabadTime() {
  const [time, setTime] = React.useState("");
  React.useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Footer() {
  const time = useHyderabadTime();
  return (
    <footer className="section-padding border-t border-border py-8">
      <div className="label mx-auto flex max-w-[90rem] flex-col items-start justify-between gap-4 text-muted-foreground sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Jatin Panghal</span>
        <span>Hyderabad, IN {time ? `· ${time} IST` : ""}</span>
        <a href="#hero" className="flex items-center gap-2 transition-colors hover:text-accent">
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
