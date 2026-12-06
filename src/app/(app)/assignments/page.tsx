"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarClock, CircleCheck, ClipboardList, Pencil, Plus, RotateCcw, Trash2, TriangleAlert, X } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/empty-state";
import { AssignmentForm } from "@/components/item-forms";
import { StatusBadge } from "@/components/status-badge";
import { useStudy } from "@/components/study-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FREE_LIMIT, assignmentStatus, fmt } from "@/lib/data";

export default function Assignments() {
  const router = useRouter();
  const { done, toggle, assignments, addAssignment, editAssignment, removeAssignment, pro } = useStudy();
  const [f, setF] = useState("All");
  const [form, setForm] = useState<"new" | string | null>(null);
  const doneCount = assignments.filter((a) => done.includes(a.id)).length;
  const pct = assignments.length ? Math.round((doneCount / assignments.length) * 100) : 0;
  const overdue = assignments.filter((a) => assignmentStatus(a, done.includes(a.id)) === "Overdue").length;
  const shown = assignments.filter((a) => f === "All" || (f === "Completed") === done.includes(a.id));
  const editing = form && form !== "new" ? assignments.find((a) => a.id === form) : undefined;
  const openNew = () => {
    if (!pro && assignments.length >= FREE_LIMIT) return toast.error(`The free plan holds ${FREE_LIMIT} assignments.`, { action: { label: "Upgrade", onClick: () => router.push("/upgrade") } });
    setForm("new");
  };
  return (
    <div>
      <div className="fade-up flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="text-4xl font-bold">Assignments</h1><p className="mt-2 text-muted-foreground">Track deadlines and mark work as completed when you submit it.</p></div>
        <Button onClick={() => (form === null ? openNew() : setForm(null))}>{form === null ? <Plus size={16} /> : <X size={16} />}{form === null ? "Add assignment" : "Close"}</Button>
      </div>
      {form !== null && <AssignmentForm key={form} initial={editing} onCancel={() => setForm(null)}
        onSubmit={(a) => { if (editing) { editAssignment(editing.id, a); toast.success("Assignment updated"); } else { addAssignment(a); toast.success("Assignment added"); } setForm(null); }} />}
      {assignments.length === 0 && form === null ? <EmptyState icon={ClipboardList} title="No assignments yet" text="Add the work you need to hand in, with its due date, and tick it off when it's done." action="Add your first assignment" onAction={openNew} /> : assignments.length > 0 && (
        <>
          <Card className="fade-up mt-6 gap-3 p-5"><div className="flex justify-between text-sm"><span className="font-medium">{doneCount} of {assignments.length} completed</span><span className="text-muted-foreground">{pct}%</span></div><Progress value={pct} /></Card>
          {overdue > 0 && <Card className="fade-up mt-4 flex-row gap-3 p-5 text-sm text-red-600"><TriangleAlert size={16} className="mt-0.5" /><div><p className="font-medium">{overdue} overdue assignment{overdue > 1 ? "s" : ""}</p><p>Finish these first, then mark them as completed.</p></div></Card>}
          <Tabs value={f} onValueChange={setF} className="mt-6"><TabsList>{["All", "Pending", "Completed"].map((x) => <TabsTrigger key={x} value={x}>{x}</TabsTrigger>)}</TabsList></Tabs>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {shown.map((a, i) => {
              const isDone = done.includes(a.id);
              return (
                <Card key={a.id} style={{ animationDelay: `${i * 60}ms` }} className={`fade-up gap-3 p-6 transition hover:-translate-y-0.5 hover:shadow-md ${isDone ? "bg-tint/60" : ""}`}>
                  <div className="flex items-start justify-between gap-3"><h2 className={`font-semibold ${isDone ? "line-through text-muted-foreground" : ""}`}>{a.title}</h2><StatusBadge status={assignmentStatus(a, isDone)} /></div>
                  <p className="text-sm text-muted-foreground">{a.description}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-2 text-sm text-muted-foreground"><CalendarClock size={14} />Due {fmt(a.due)}</span>
                    <div className="flex items-center gap-3">
                      <button aria-label={`Edit ${a.title}`} onClick={() => setForm(a.id)} className="text-muted-foreground hover:text-teal"><Pencil size={14} /></button>
                      <button aria-label={`Delete ${a.title}`} onClick={() => { removeAssignment(a.id); toast("Assignment deleted"); }} className="text-muted-foreground hover:text-red-600"><Trash2 size={14} /></button>
                      {isDone ? <Button size="sm" variant="outline" onClick={() => { toggle(a.id); toast("Marked as pending"); }}><RotateCcw size={14} />Mark as pending</Button>
                        : <Button size="sm" onClick={() => { toggle(a.id); toast.success("Nice work! Marked as completed."); }}><CircleCheck size={14} />Mark as completed</Button>}
                    </div></div>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
