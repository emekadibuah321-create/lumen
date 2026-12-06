import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
const items = [["Topics", "A categorised syllabus with a status and progress bar for every topic."], ["Assignments", "Deadlines, status labels and a one-click way to mark work as completed."], ["Dashboard", "Totals, recent topics and category progress gathered on one screen."]];
export default function About() {
  return (
    <div>
      <h1 className="text-4xl font-bold">About Lumen</h1>
      <p className="mt-2 max-w-md text-muted-foreground">A small learning platform that helps students see what to study, what is due and how far they have come.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-3">{items.map(([t, d]) => <Card key={t}><CardHeader><CardTitle className="serif text-xl">{t}</CardTitle><CardDescription>{d}</CardDescription></CardHeader></Card>)}</div>
      <hr className="my-8" />
      <Card><CardHeader><CardTitle className="serif text-xl">Platform notes</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Built with Next.js App Router, React, TypeScript, Tailwind CSS and shadcn/ui.</p>
          <p>Sign-in uses Firebase Authentication, and your completed assignments are saved to Firestore.</p>
          <p>Created as a coursework project for the React and Next.js module.</p></CardContent></Card>
    </div>
  );
}
