import { SplitText } from "@/components/split-text";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  index: string;
  title: string;
  heading: string;
  className?: string;
};

export function SectionHeader({ index, title, heading, className }: SectionHeaderProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <p className="label flex items-center gap-3 text-muted-foreground">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-border" />
        {title}
      </p>
      <h2 className="font-display text-4xl font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
        <SplitText text={heading} as="span" stagger={0.045} />
      </h2>
    </div>
  );
}
