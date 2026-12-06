export type Topic = { id: number; category: string; title: string; description: string; progress: number; added: string };
export type TopicStatus = "Completed" | "In progress" | "Not started";
export const topicStatus = (t: Topic): TopicStatus => (t.progress === 100 ? "Completed" : t.progress === 0 ? "Not started" : "In progress");
export const categoriesOf = (l: Topic[]) => [...new Set(l.map((t) => t.category))];
export const categoryProgressOf = (l: Topic[]) => categoriesOf(l).map((c) => { const x = l.filter((t) => t.category === c); return { category: c, value: Math.round(x.reduce((a, t) => a + t.progress, 0) / x.length) }; });
export const averageOf = (l: Topic[]) => (l.length ? Math.round(l.reduce((a, t) => a + t.progress, 0) / l.length) : 0);

export type Assignment = { id: string; title: string; description: string; due: string };
export type AStatus = "Completed" | "Overdue" | "Due soon" | "Pending";
export const today = () => new Date().toISOString().slice(0, 10);
export function assignmentStatus(a: Assignment, done: boolean): AStatus {
  if (done) return "Completed";
  const days = (Date.parse(a.due) - Date.parse(today())) / 86400000;
  return days < 0 ? "Overdue" : days <= 3 ? "Due soon" : "Pending";
}
export const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const FREE_LIMIT = 5; // topics and assignments on the free plan
export const PRO_PRICE = 1500; // naira per month
