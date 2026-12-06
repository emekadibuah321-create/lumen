"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Assignment, Topic } from "@/lib/data";

export function TopicForm({ initial, categories, onSubmit, onCancel }: { initial?: Topic; categories: string[]; onSubmit: (t: Omit<Topic, "id" | "added">) => void; onCancel: () => void }) {
  const go = (fd: FormData) => onSubmit({ title: String(fd.get("title")).trim(), category: String(fd.get("category")).trim(), description: String(fd.get("description")).trim(), progress: Math.min(100, Math.max(0, Number(fd.get("progress")) || 0)) });
  return (
    <Card className="fade-up mt-6 p-6">
      <form action={go} className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5"><Label htmlFor="title">Topic title</Label><Input id="title" name="title" required maxLength={60} defaultValue={initial?.title} placeholder="Effects with useEffect" /></div>
        <div className="space-y-1.5"><Label htmlFor="category">Category</Label><Input id="category" name="category" required maxLength={20} list="cats" defaultValue={initial?.category} placeholder="React" /><datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist></div>
        <div className="space-y-1.5 md:col-span-2"><Label htmlFor="description">Description</Label><Textarea id="description" name="description" required maxLength={120} defaultValue={initial?.description} placeholder="One line on what you will learn" /></div>
        <div className="space-y-1.5"><Label htmlFor="progress">Progress so far (0 to 100)</Label><Input id="progress" name="progress" type="number" min={0} max={100} defaultValue={initial?.progress ?? 0} /></div>
        <div className="flex items-end gap-2"><Button>{initial ? "Save changes" : "Save topic"}</Button><Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button></div>
      </form>
    </Card>
  );
}

export function AssignmentForm({ initial, onSubmit, onCancel }: { initial?: Assignment; onSubmit: (a: Omit<Assignment, "id">) => void; onCancel: () => void }) {
  const go = (fd: FormData) => onSubmit({ title: String(fd.get("title")).trim(), description: String(fd.get("description")).trim(), due: String(fd.get("due")) });
  return (
    <Card className="fade-up mt-6 p-6">
      <form action={go} className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5"><Label htmlFor="title">Assignment title</Label><Input id="title" name="title" required maxLength={60} defaultValue={initial?.title} placeholder="Build the study group page" /></div>
        <div className="space-y-1.5"><Label htmlFor="due">Due date</Label><Input id="due" name="due" type="date" required defaultValue={initial?.due} /></div>
        <div className="space-y-1.5 md:col-span-2"><Label htmlFor="description">Description</Label><Textarea id="description" name="description" required maxLength={120} defaultValue={initial?.description} placeholder="What needs to be done" /></div>
        <div className="flex gap-2"><Button>{initial ? "Save changes" : "Save assignment"}</Button><Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button></div>
      </form>
    </Card>
  );
}
