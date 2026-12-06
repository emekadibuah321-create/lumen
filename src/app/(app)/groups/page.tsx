"use client";
import { useEffect, useState } from "react";
import { addDoc, collection, onSnapshot, query, where } from "firebase/firestore";
import { Plus, Users } from "lucide-react";
import { db } from "@/lib/firebase";
import { useAuth } from "@/components/auth-provider";
import { useUsername } from "@/components/profile-gate";
import dynamic from "next/dynamic";
import type { Group } from "@/components/group-chat";
import { PageLoader } from "@/components/loader";

const GroupChat = dynamic(() => import("@/components/group-chat").then((m) => m.GroupChat), { loading: () => <PageLoader /> });
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Groups() {
  const { user } = useAuth();
  const username = useUsername();
  const [groups, setGroups] = useState<Group[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  useEffect(() => user ? onSnapshot(query(collection(db, "groups"), where("memberIds", "array-contains", user.uid)), (s) => setGroups(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Group))) : undefined, [user]);
  const current = groups.find((g) => g.id === sel) ?? groups[0];
  async function create(fd: FormData) {
    const name = String(fd.get("name")).trim();
    const ref = await addDoc(collection(db, "groups"), { name, ownerId: user!.uid, memberIds: [user!.uid], members: { [user!.uid]: "@" + username } });
    setSel(ref.id);
  }
  return (
    <div>
      <h1 className="text-4xl font-bold">Study groups</h1>
      <p className="mt-2 text-muted-foreground">Add partners by their username, chat, and send photos of your notes or PDFs.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-[260px_1fr]">
        <div className="space-y-3">
          <form action={create} className="flex gap-2"><Input name="name" required maxLength={30} placeholder="New group name" /><Button size="sm" aria-label="Create group"><Plus size={14} /></Button></form>
          {groups.map((g) => (
            <button key={g.id} onClick={() => setSel(g.id)} className={`w-full rounded-xl border p-4 text-left ${current?.id === g.id ? "border-teal bg-tint" : "bg-white hover:bg-tint/50"}`}>
              <p className="font-semibold">{g.name}</p><p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Users size={12} />{g.memberIds.length} member{g.memberIds.length > 1 ? "s" : ""}</p>
            </button>
          ))}
          {groups.length === 0 && <p className="text-sm text-muted-foreground">Create your first group, then add partners by username.</p>}
        </div>
        {current ? <GroupChat key={current.id} group={current} /> : <div className="grid place-items-center rounded-xl border bg-white p-10 text-muted-foreground">Create a group to start chatting.</div>}
      </div>
    </div>
  );
}
