import type { FilterState, ResearchCategory, ResearchNote } from "./types";

/**
 * Filter research notes by category and case-insensitive text query across
 * title, summary, takeaways, and stack tags.
 */
export function filterResearchNotes(
  notes: readonly ResearchNote[],
  filter: FilterState
): ResearchNote[] {
  const normalizedQuery = filter.query.trim().toLowerCase();

  return notes.filter((note) => {
    if (filter.category !== "All" && note.category !== filter.category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      note.title,
      note.summary,
      note.category,
      ...note.stack,
      ...note.keyTakeaways,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Compute counts per research category for filter pills.
 */
export function countByCategory(
  notes: readonly ResearchNote[]
): Record<ResearchCategory, number> {
  const counts: Record<ResearchCategory, number> = {
    All: notes.length,
    "AI Agents": 0,
    Backend: 0,
    DevSecOps: 0,
    Infra: 0,
  };

  for (const note of notes) {
    counts[note.category] += 1;
  }

  return counts;
}

/**
 * Aggregate total estimated reading minutes for a list of notes.
 */
export function totalReadMinutes(notes: readonly ResearchNote[]): number {
  return notes.reduce((sum, note) => sum + Math.max(0, note.readMinutes), 0);
}
