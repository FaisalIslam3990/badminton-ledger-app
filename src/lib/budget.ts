// The grant is the hard cap — nothing can be drawn beyond it.
export const GRANT_AWARDED = 4999.62;

const roundToPence = (n: number) => Math.round(n * 100) / 100;

// Compost, the club's third-party banker, charges 3% of the whole grant
// (not of what's spent, so it's the same even on an underspend) and
// deducts it from the last 25% instalment. That leaves £4,849.63 to spend.
export const COMPOST_LEAGUE_FEE_RATE = 0.03;
export const COMPOST_LEAGUE_FEE = roundToPence(GRANT_AWARDED * COMPOST_LEAGUE_FEE_RATE);
export const AVAILABLE_BUDGET = roundToPence(GRANT_AWARDED - COMPOST_LEAGUE_FEE);

// Fixed facts from the signed grant agreement — not derived from
// ledger entries. `status: "received"` is set by hand as each tranche
// actually lands; everything else (cumulative totals, which milestone
// is "next", overdue state) is computed from this and today's date.
export type GrantMilestone = {
  name: string;
  amount: number;
  status?: "received";
  /** Taken out of this instalment before it reaches the club. */
  fee?: number;
  /** ISO date (YYYY-MM-DD). Absent for a milestone with no deadline. */
  deadline?: string;
};

export const GRANT_MILESTONES: GrantMilestone[] = [
  { name: "Advance", amount: 2499.81, status: "received" },
  { name: "Phase One", amount: 1249.9, deadline: "2026-11-29" },
  { name: "Phase Two", amount: 1249.91, deadline: "2027-02-27", fee: COMPOST_LEAGUE_FEE },
];

export const PROJECT_DEADLINE = "2027-05-31";
