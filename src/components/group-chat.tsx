"use client";
import { useEffect, useRef, useState } from "react";
import { addDoc, arrayUnion, collection, deleteDoc, doc, getDoc, limitToLast, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from "firebase/firestore";
import { FileText, Paperclip, Send, Trash2, UserPlus, X } from "lucide-react";
import { db } from "@/lib/firebase";
import { toAttachment, type Attachment } from "@/lib/files";
import { useAuth } from "./auth-provider";
import { useUsername } from "./profile-gate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type Group = { id: string; name: string; ownerId: string; memberIds: string[]; members: Record<string, string> };
type Msg = { id: string; uid: string; name: string; text: string; file?: Attachment };

export function GroupChat({ group }: { group: Group }) {
  const { user } = useAuth();
  const username = useUsername();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState<Attachment | null>(null);
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const owner = group.ownerId === user?.uid;

  useEffect(() => onSnapshot(query(collection(db, `groups/${group.id}/messages`), orderBy("createdAt"), limitToLast(100)), (s) => setMsgs(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Msg))), [group.id]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  async function pick(f?: File) {
    if (!f) return;
    setInfo("");
    try { setFile(await toAttachment(f)); } catch (e) { setInfo((e as Error).message); }
  }
  async function send() {
    if (!text.trim() && !file) return;
    setBusy(true);
    await addDoc(collection(db, `groups/${group.id}/messages`), { uid: user!.uid, name: "@" + username, text: text.trim(), ...(file ? { file } : {}), createdAt: serverTimestamp() });
    setText(""); setFile(null); setBusy(false);
  }
  async function remove(id: string) {
    if (!window.confirm("Delete this message?")) return;
    setInfo("");
    try { await deleteDoc(doc(db, `groups/${group.id}/messages`, id)); } catch { setInfo("Could not delete that message."); }
  }
  async function addPartner(fd: FormData) {
    const handle = String(fd.get("username")).trim().toLowerCase().replace(/^@/, "");
    const u = await getDoc(doc(db, "usernames", handle));
    if (!u.exists()) return setInfo(`No one has the username @${handle}. Check the spelling or ask them to join Lumen.`);
    await updateDoc(doc(db, "groups", group.id), { memberIds: arrayUnion(u.data().uid), [`members.${u.data().uid}`]: "@" + handle });
    setInfo(`@${handle} was added to the group.`);
  }

  return (
    <div className="flex h-full min-h-[70vh] flex-col rounded-xl border bg-white">
      <div className="border-b p-4">
        <h2 className="serif text-xl font-bold">{group.name}</h2>
        <div className="mt-2 flex flex-wrap gap-1.5">{Object.values(group.members).map((n, i) => <span key={i} className="rounded-full bg-tint px-2.5 py-0.5 text-xs font-medium text-teal">{n}</span>)}</div>
        {owner && (
          <form action={addPartner} className="mt-3 flex gap-2"><Input name="username" required placeholder="Partner's username, e.g. ada_codes" className="max-w-xs" /><Button variant="outline" size="sm"><UserPlus size={14} />Add partner</Button></form>
        )}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto bg-background p-4">
        {msgs.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">No messages yet. Say hello or send your notes.</p>}
        {msgs.map((m) => {
          const mine = m.uid === user?.uid;
          const del = (mine || owner) ? (
            <button aria-label="Delete message" title="Delete message" onClick={() => remove(m.id)} className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-tint hover:text-red-600 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100">
              <Trash2 size={14} />
            </button>
          ) : null;
          return (
            <div key={m.id} className={`group flex items-center gap-1 ${mine ? "justify-end" : ""}`}>
              {mine && del}
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${mine ? "bg-teal text-white" : "bg-white border"}`}>
                {!mine && <p className="mb-0.5 text-xs font-semibold text-teal">{m.name}</p>}
                {m.file?.kind === "image" && <a href={m.file.data} download={m.file.name}><img src={m.file.data} alt={m.file.name} className="mb-1 max-h-60 rounded-lg" /></a>}
                {m.file?.kind === "pdf" && <a href={m.file.data} download={m.file.name} className="mb-1 flex items-center gap-2 rounded-lg bg-black/10 px-3 py-2 underline"><FileText size={16} />{m.file.name}</a>}
                {m.text && <p className="whitespace-pre-wrap">{m.text}</p>}
              </div>
              {!mine && del}
            </div>
          );
        })}
        <div ref={end} />
      </div>
      <div className="border-t p-3">
        {info && <p className="mb-2 text-sm text-amber-700">{info}</p>}
        {file && <p className="mb-2 flex items-center gap-2 text-sm"><FileText size={14} />{file.name}<button aria-label="Remove file" onClick={() => setFile(null)}><X size={14} /></button></p>}
        <div className="flex gap-2">
          <label className="grid size-9 cursor-pointer place-items-center rounded-md border hover:bg-tint" aria-label="Attach a photo or PDF"><Paperclip size={16} /><input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} /></label>
          <Input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Message your study group" />
          <Button onClick={send} disabled={busy}><Send size={14} />Send</Button>
        </div>
      </div>
    </div>
  );
}
