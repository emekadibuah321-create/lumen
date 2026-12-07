import { AnimatedBackground } from "@/components/animated-background";
import { BookOpenCheck, ClipboardList, MessagesSquare, TrendingUp } from "lucide-react";
import { AuthCta } from "@/components/auth-cta";
import { Logo } from "@/components/logo";
import { FREE_LIMIT, PRO_PRICE } from "@/lib/data";

const features = [
  [BookOpenCheck, "Topics with progress", "List everything you are learning, group it by category and watch each progress bar fill up."],
  [ClipboardList, "Assignments with deadlines", "Add the work you owe, see what is due soon or overdue, and tick it off when it is submitted."],
  [TrendingUp, "A dashboard that tells you where you stand", "Average progress, work done and your next deadlines on one screen."],
  [MessagesSquare, "Study groups", "Add partners by username, chat in real time and send photos of your notes or PDFs."],
] as const;
const steps = [["1", "Create your account", "Sign in with Google or an email and password, then pick a username."], ["2", "Set up your study space", "Add your own topics and assignments. Nothing is pre-filled, because it is yours."], ["3", "Study together", "Invite partners by username and keep notes and questions in one chat."]];

export default function Landing() {
  return (
    <AnimatedBackground>
      <section className="relative isolate overflow-hidden bg-forest text-white">
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
    <div className="blob absolute -left-20 -top-20 h-80 w-80 rounded-full bg-primary/60 blur-3xl" />
    <div className="blob blob-delay absolute -right-16 top-10 h-96 w-96 rounded-full bg-gold/30 blur-3xl" />
    <div className="blob blob-slow absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-teal/50 blur-3xl" />
  </div>
<div className="mx-auto max-w-6xl px-6 pb-24 pt-16">

        <p className="fade-up inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold text-forest">For students and bootcamp learners</p>
        <h1 className="fade-up mt-6 max-w-3xl text-5xl font-bold leading-tight sm:text-6xl" style={{ animationDelay: "80ms" }}>See what to study, what is due and how far you have come.</h1>
        <p className="fade-up mt-6 max-w-xl text-lg text-white/80" style={{ animationDelay: "160ms" }}>Lumen is a small learning platform. You set up your own topics and assignments, track your progress, and study with partners in group chats where you can share your notes.</p>
        <div className="fade-up mt-8" style={{ animationDelay: "240ms" }}><AuthCta /></div>
      </div></section>
      <section className="mx-auto max-w-6xl px-6 py-20"><h2 className="text-3xl font-bold">What you get</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">{features.map(([Icon, t, d], i) => (
          <div key={t} className="fade-up rounded-xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md" style={{ animationDelay: `${i * 80}ms` }}>
            <span className="grid size-10 place-items-center rounded-lg bg-tint text-teal"><Icon size={20} /></span><h3 className="mt-4 text-lg font-semibold font-sans">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
        ))}</div></section>
      <section className="bg-tint/70 py-20"><div className="mx-auto max-w-6xl px-6"><h2 className="text-3xl font-bold">How it works</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{steps.map(([n, t, d]) => <div key={n} className="rounded-xl bg-white p-6 shadow-sm"><span className="grid size-9 place-items-center rounded-full bg-forest font-bold text-white">{n}</span><h3 className="mt-4 text-lg font-semibold font-sans">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>)}</div></div></section>
      <section className="mx-auto max-w-6xl px-6 py-20"><h2 className="text-3xl font-bold">Simple pricing</h2>
        <div className="mt-8 grid max-w-3xl gap-5 md:grid-cols-2">
          <div className="rounded-xl border bg-white p-6"><h3 className="font-semibold">Free</h3><p className="mt-2 text-3xl font-bold">₦0</p><p className="mt-2 text-sm text-muted-foreground">Up to {FREE_LIMIT} topics and {FREE_LIMIT} assignments, plus study groups.</p></div>
          <div className="rounded-xl border-2 border-teal bg-white p-6"><h3 className="font-semibold">Lumen Pro</h3><p className="mt-2 text-3xl font-bold">₦{PRO_PRICE.toLocaleString()}<span className="text-sm font-normal text-muted-foreground"> / month</span></p><p className="mt-2 text-sm text-muted-foreground">Unlimited topics and assignments.</p></div>
        </div></section>
      <section className="mx-auto max-w-6xl px-6 pb-20"><div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest p-8 text-white"><div><h2 className="text-3xl font-bold">Ready to plan your study?</h2><p className="mt-1 text-white/80">It takes a minute to set up.</p></div><AuthCta label="Sign in or sign up" /></div></section>
      <footer className="border-t"><p className="mx-auto max-w-6xl px-6 py-6 text-sm text-muted-foreground">Lumen. A coursework project built with Next.js, Firebase and shadcn/ui.</p></footer>
   </AnimatedBackground>
  );
}
