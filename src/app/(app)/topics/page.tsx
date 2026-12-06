"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BookOpen, CalendarPlus, Pencil, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/empty-state";
import { TopicForm } from "@/components/item-forms";
import { StatusBadge } from "@/components/status-badge";
import { useStudy } from "@/components/study-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FREE_LIMIT, categoriesOf, fmt, topicStatus } from "@/lib/data";

const filters = ["All", "In progress", "Completed", "Not started"];
export default function Topics() {
  const router = useRouter();
  const { topics, addTopic, editTopic, removeTopic, pro } = useStudy();
  const [f, setF] = useState("All");
  const [form, setForm] = useState<"new" | number | null>(null);
  const shown = topics.filter((t) => f === "All" || topicStatus(t) === f);
  const editing = typeof form === "number" ? topics.find((t) => t.id === form) : undefined;
  const openNew = () => {
    if (!pro && topics.length >= FREE_LIMIT) return toast.error(`The free plan holds ${FREE_LIMIT} topics.`, { action: { label: "Upgrade", onClick: () => router.push("/upgrade") } });
    setForm("new");
  };
  return (
    <div>
      <div className="fade-up flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="text-4xl font-bold">Learning topics</h1><p className="mt-2 text-muted-foreground">Everything you are learning, with category, progress and status.</p></div>
        <Button onClick={() => (form === null ? openNew() : setForm(null))}>{form === null ? <Plus size={16} /> : <X size={16} />}{form === null ? "Add topic" : "Close"}</Button>
      </div>
      {form !== null && <TopicForm key={String(form)} initial={editing} categories={categoriesOf(topics)} onCancel={() => setForm(null)}
        onSubmit={(t) => { if (editing) { editTopic(editing.id, t); toast.success("Topic updated"); } else { addTopic(t); toast.success("Topic added"); } setForm(null); }} />}
      {topics.length === 0 && form === null ? <EmptyState icon={BookOpen} title="No topics yet" text="Add the subjects you are learning, then update your progress as you go." action="Add your first topic" onAction={openNew} /> : topics.length > 0 && (
        <>
          <Tabs value={f} onValueChange={setF} className="mt-6"><TabsList>{filters.map((x) => <TabsTrigger key={x} value={x}>{x === "All" ? `All (${topics.length})` : x}</TabsTrigger>)}</TabsList></Tabs>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((t, i) => (
              <Card key={t.id} style={{ animationDelay: `${i * 60}ms` }} className="fade-up gap-3 p-6 transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center justify-between"><span className="rounded-md bg-tint px-2 py-0.5 text-xs font-medium text-teal">{t.category}</span><StatusBadge status={topicStatus(t)} /></div>
                <h2 className="mt-2 text-xl font-bold">{t.title}</h2><p className="text-muted-foreground">{t.description}</p>
                <div className="mt-3"><div className="mb-1 flex justify-between text-sm text-muted-foreground"><span>Progress</span><span>{t.progress}%</span></div><Progress value={t.progress} className="h-1.5" /></div>
                <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground"><span className="flex items-center gap-2"><CalendarPlus size={14} />Added {fmt(t.added)}</span>
                  <span className="flex gap-3">
                    <button aria-label={`Edit ${t.title}`} onClick={() => setForm(t.id)} className="hover:text-teal"><Pencil size={14} /></button>
                    <button aria-label={`Delete ${t.title}`} onClick={() => { removeTopic(t.id); toast("Topic deleted"); }} className="hover:text-red-600"><Trash2 size={14} /></button></span></div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
