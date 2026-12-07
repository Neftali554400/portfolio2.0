/** Illustrative time-savings model — assumptions are spelled out in the on-page disclaimer. */
export type Mode = "tickets" | "onboardings";
export const modes = {
  tickets: { label: "Support tickets", min: 100, max: 5000, step: 100, initial: 1200, unit: "tickets / month" },
  onboardings: { label: "Onboardings", min: 5, max: 200, step: 5, initial: 40, unit: "onboardings / month" },
} as const;

export function estimate(mode: Mode, volume: number) {
  // tickets: ~4 min AI triage/drafting + bug-ticket prevention (15% bug-related × 40% prevented × 30 min)
  // onboardings: ~90 min automated setup/emails + ~30 min fewer follow-ups from a tested flow
  const minutesEach = mode === "tickets" ? 4 + 0.15 * 0.4 * 30 : 90 + 30;
  const monthly = Math.round((volume * minutesEach) / 60);
  return { monthly, yearly: monthly * 12, days: Math.round((monthly * 12) / 8) };
}
