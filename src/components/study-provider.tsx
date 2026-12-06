"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Assignment, Topic } from "@/lib/data";
import { useAuth } from "./auth-provider";
import { PageLoader } from "./loader";

type NewTopic = Omit<Topic, "id" | "added">;
type NewAssignment = Omit<Assignment, "id">;
type Ctx = {
  done: string[]; toggle: (id: string) => void; pro: boolean; upgrade: () => void;
  topics: Topic[]; addTopic: (t: NewTopic) => void; editTopic: (id: number, t: NewTopic) => void; removeTopic: (id: number) => void;
  assignments: Assignment[]; addAssignment: (a: NewAssignment) => void; editAssignment: (id: string, a: NewAssignment) => void; removeAssignment: (id: string) => void;
};
const noop = () => {};
const StudyCtx = createContext<Ctx>({ done: [], toggle: noop, pro: false, upgrade: noop, topics: [], addTopic: noop, editTopic: noop, removeTopic: noop, assignments: [], addAssignment: noop, editAssignment: noop, removeAssignment: noop });
export const useStudy = () => useContext(StudyCtx);

type Data = { done: string[]; topics: Topic[]; assignments: Assignment[]; plan: string };

// Everything a student sets up is saved in their own Firestore document. New accounts start empty.
export function StudyProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [data, setData] = useState<Data | null>(null);
  useEffect(() => user ? onSnapshot(doc(db, "users", user.uid), (s) => {
    const d = s.data() ?? {};
    setData({ done: d.done ?? [], topics: d.topics ?? d.customTopics ?? [], assignments: d.assignments ?? d.customAssignments ?? [], plan: d.plan ?? "free" });
  }) : undefined, [user]);
  if (!user || !data) return <PageLoader />;
  const save = (next: Data) => {
    setData(next);
    setDoc(doc(db, "users", user.uid), { ...next, name: user.displayName ?? "", email: user.email ?? "" }, { merge: true });
  };
  const value: Ctx = {
    ...data, pro: data.plan === "pro", upgrade: () => save({ ...data, plan: "pro" }),
    toggle: (id) => save({ ...data, done: data.done.includes(id) ? data.done.filter((x) => x !== id) : [...data.done, id] }),
    addTopic: (t) => save({ ...data, topics: [...data.topics, { ...t, id: Date.now(), added: new Date().toISOString().slice(0, 10) }] }),
    editTopic: (id, t) => save({ ...data, topics: data.topics.map((x) => (x.id === id ? { ...x, ...t } : x)) }),
    removeTopic: (id) => save({ ...data, topics: data.topics.filter((t) => t.id !== id) }),
    addAssignment: (a) => save({ ...data, assignments: [...data.assignments, { ...a, id: `a${Date.now()}` }] }),
    editAssignment: (id, a) => save({ ...data, assignments: data.assignments.map((x) => (x.id === id ? { ...x, ...a } : x)) }),
    removeAssignment: (id) => save({ ...data, assignments: data.assignments.filter((a) => a.id !== id), done: data.done.filter((x) => x !== id) }),
  };
  return <StudyCtx.Provider value={value}>{children}</StudyCtx.Provider>;
}
