/** Draft content shows in dev (with a badge) and stays hidden in production until filled in. */
export const SHOW_DRAFTS =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";

// `T extends object` (not `{ draft?: boolean }`) so lists with no drafts left still type-check
export function published<T extends object>(items: T[]): T[] {
  return items.filter((i) => !("draft" in i && i.draft) || SHOW_DRAFTS);
}
