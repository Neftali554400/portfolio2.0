/** Illustrative time-savings model for proactive WordPress care — assumptions are spelled out in the on-page disclaimer. */
export type Mode = "sites" | "fixes";
export const modes = {
  sites: { label: "WordPress sites", min: 1, max: 100, step: 1, initial: 15, unit: "sites under care" },
  fixes: { label: "Fix requests", min: 10, max: 500, step: 10, initial: 80, unit: "fix requests / month" },
} as const;

export function estimate(mode: Mode, volume: number) {
  // sites: ~2.5 h/site/month — fewer emergencies (≈1 incident/quarter × 4 h avoided), tested batch updates, faster reporting
  // fixes: ~20 min/request — faster diagnosis, restore-from-backup, templated client updates
  const minutesEach = mode === "sites" ? 150 : 20;
  const monthly = Math.round((volume * minutesEach) / 60);
  return { monthly, yearly: monthly * 12, days: Math.round((monthly * 12) / 8) };
}
