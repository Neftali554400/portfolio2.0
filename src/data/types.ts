export interface Link { label: string; href: string }
export interface Stat { value: number; prefix?: string; suffix?: string; label: string }
export interface Service {
  id: string; icon: "wrench" | "heart" | "spark" | "check"; title: string; text: string; skills: string[];
  /** Optional small pill, e.g. "Core" or "Growing skill" */
  badge?: string;
}
export interface CaseStudy { id: string; client: string; tag: string; title: string; problem: string; action: string; result: { value: string; label: string }; art: "health" | "flow" | "tests" }
export interface Step { title: string; text: string; points: string[] }
export interface Faq { q: string; a: string }
export interface Testimonial {
  quote: string; name: string; role: string; company: string; initials: string;
  /** Presented as a resolved support ticket with a CSAT reply */
  ticket: { id: string; subject: string; timeline: { time: string; text: string }[]; csat: number; meta: { k: string; v: string }[] };
}
