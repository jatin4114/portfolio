export function DraftBadge({ show }: { show?: boolean }) {
  if (!show) return null;
  return (
    <span
      title="Placeholder content: hidden in production until you replace it in constants/portfolio.ts"
      className="label inline-flex items-center rounded-full border border-dashed border-amber-400/70 px-2 py-0.5 !text-[0.6rem] text-amber-400"
    >
      Draft
    </span>
  );
}
