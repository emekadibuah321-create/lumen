"use client";
import Image from "next/image";
import { DashboardHero } from "@/components/dashboard-hero";
import Link from "next/link";
import { BookOpen, CheckCheck, ClipboardList, TrendingUp } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { useUsername } from "@/components/profile-gate";
import { useStudy } from "@/components/study-provider";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { averageOf, categoriesOf, categoryProgressOf, fmt, topicStatus } from "@/lib/data";

export default function Dashboard() {
  const { user } = useAuth();
  const username = useUsername();
  const { done, topics, assignments, pro } = useStudy();
  const average = averageOf(topics);
  const first = (user?.displayName || username || "there").split(" ")[0];
  const recent = [...topics].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 3);
  const upcoming = assignments.filter((a) => !done.includes(a.id)).sort((a, b) => a.due.localeCompare(b.due));
  const fresh = topics.length === 0 && assignments.length === 0;
  const empty = (t: string) => <p className="py-6 text-sm text-muted-foreground">{t}</p>;
  return (
    <div className="space-y-6">
      <section className="relative isolate overflow-hidden fade-up flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-forest p-8 text-white">
        <Image
          src="/book.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 1000px, 100vw"
          className="-z-10 object-cover object-[50%_72%]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/90 via-forest/70 to-forest/40" />
        <div className="max-w-md"><h1 className="text-4xl font-bold">{fresh ? `Welcome, ${first}` : `Welcome back, ${first}`}</h1>
          <p className="mt-3 text-white/80">{fresh ? "Your study space is empty, and that's the point. Start by adding a topic you are learning or an assignment you need to finish." : `You are ${average}% through your topics. Pick up where you left off.`}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild className="bg-gold text-forest hover:bg-gold/90 font-semibold"><Link href={fresh ? "/topics" : "/assignments"}>{fresh ? "Add your first topic" : "Go to assignments"}</Link></Button>
            {fresh && <Button asChild variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10"><Link href="/assignments">Add an assignment</Link></Button>}
          </div></div>
        <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5">
          <span className="grid size-14 place-items-center rounded-full bg-gold text-lg font-bold text-forest">{(user?.displayName || username || "S").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}</span>
          <div><p className="font-semibold">{user?.displayName || `@${username}`}</p><p className="text-sm text-white/70">@{username}</p><span className="mt-2 inline-block rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-forest">{pro ? "Lumen Pro" : "Free plan"}</span></div>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[<StatCard key="a" title="Learning topics" value={String(topics.length)} description={`Across ${categoriesOf(topics).length} categories`} icon={BookOpen} />,
          <StatCard key="b" title="Assignments" value={String(assignments.length)} description="On your list" icon={ClipboardList} />,
          <StatCard key="c" title="Assignments done" value={`${assignments.filter((a) => done.includes(a.id)).length}/${assignments.length}`} description="Marked as completed" icon={CheckCheck} />,
          <StatCard key="d" title="Average progress" value={`${average}%`} description="Across all topics" icon={TrendingUp} />].map((c, i) => <div key={i} className="fade-up" style={{ animationDelay: `${i * 70}ms` }}>{c}</div>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <Card className="fade-up"><CardHeader><CardTitle className="serif text-xl">Recently added topics</CardTitle><CardDescription>The newest material on your syllabus.</CardDescription></CardHeader>
          <CardContent className="divide-y">{recent.length === 0 ? empty("No topics yet. Add one on the Topics page.") : recent.map((t) => (
            <div key={t.id} className="flex items-center justify-between py-4 first:pt-0"><div><p className="font-medium">{t.title}</p><p className="text-sm text-muted-foreground">{t.category} · added {fmt(t.added)}</p></div><StatusBadge status={topicStatus(t)} /></div>
          ))}</CardContent></Card>
        <Card className="fade-up"><CardHeader><CardTitle className="serif text-xl">Learning progress</CardTitle><CardDescription>Average completion by category.</CardDescription></CardHeader>
          <CardContent className="space-y-3">{topics.length === 0 ? empty("Progress appears here once you add topics.") : categoryProgressOf(topics).map((c) => (
            <div key={c.category}><div className="mb-1 flex justify-between text-sm"><span>{c.category}</span><span className="text-muted-foreground">{c.value}%</span></div><Progress value={c.value} className="h-1.5" /></div>
          ))}</CardContent></Card>
      </div>
      <Card className="fade-up"><CardHeader><CardTitle className="serif text-xl">Upcoming deadlines</CardTitle><CardDescription>Your next pending assignments, soonest first.</CardDescription></CardHeader>
        <CardContent>{upcoming.length === 0 ? empty(assignments.length ? "Nothing pending. Nice work." : "No assignments yet. Add one on the Assignments page.") : (
          <table className="w-full text-sm"><thead><tr className="border-b text-left"><th className="px-2 py-3 font-medium">Assignment</th><th className="px-2 text-right font-medium">Due</th></tr></thead>
            <tbody>{upcoming.map((a) => <tr key={a.id} className="border-b last:border-0"><td className="px-2 py-2.5">{a.title}</td><td className="px-2 text-right">{fmt(a.due)}</td></tr>)}</tbody></table>)}</CardContent></Card>
    </div>
  );
}
