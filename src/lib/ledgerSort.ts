import type { Entry } from "./summary";

export type SortKey = "date" | "amount" | "name" | "added";

export const SORT_LABELS: Record<SortKey, string> = {
  date: "Date",
  amount: "Amount",
  name: "A to Z",
  added: "Recently added",
};

// What the direction button says for each sort, so it names what you'll
// see at the top instead of an abstract "ascending/descending".
export const DIRECTION_LABELS: Record<SortKey, { normal: string; reversed: string }> = {
  date: { normal: "Newest first", reversed: "Oldest first" },
  amount: { normal: "Highest first", reversed: "Lowest first" },
  name: { normal: "A → Z", reversed: "Z → A" },
  added: { normal: "Latest first", reversed: "Earliest first" },
};

type Sortable = Pick<Entry, "date" | "amount" | "note" | "category" | "created_at">;

// "Normal" order is newest first for the two time sorts, biggest first
// for amounts, and A first for names. The name is the note, the bold line on each card, falling back
// to the category when there's no note.
function compare(a: Sortable, b: Sortable, key: SortKey) {
  const newestDate = b.date.localeCompare(a.date);
  const newestAdded = b.created_at.localeCompare(a.created_at);
  if (key === "date") return newestDate || newestAdded;
  if (key === "added") return newestAdded;
  if (key === "amount") return b.amount - a.amount || newestDate || newestAdded;
  const name = (e: Sortable) => e.note || e.category || "";
  return name(a).localeCompare(name(b), "en-GB", { sensitivity: "base" }) || newestDate || newestAdded;
}

export function sortEntries<T extends Sortable>(entries: T[], key: SortKey, reversed: boolean): T[] {
  const sorted = [...entries].sort((a, b) => compare(a, b, key));
  return reversed ? sorted.reverse() : sorted;
}
