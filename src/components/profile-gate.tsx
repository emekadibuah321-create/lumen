"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { deleteField, doc, onSnapshot, setDoc, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "./auth-provider";
import { Logo } from "./logo";
import { PageLoader } from "./loader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Ctx = createContext("");
export const useUsername = () => useContext(Ctx);

// Makes sure the signed-in user has a profile and a unique username before the app opens
export function ProfileGate({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [state, setState] = useState<{ username?: string } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!user) return;
    setDoc(doc(db, "profiles", user.uid), { uid: user.uid, name: user.displayName ?? "", email: deleteField() }, { merge: true });
    return onSnapshot(doc(db, "profiles", user.uid), (s) => setState({ username: s.data()?.username }));
  }, [user]);
  if (!user || !state) return <PageLoader full />;
  if (state.username) return <Ctx.Provider value={state.username}>{children}</Ctx.Provider>;

  async function claim(fd: FormData) {
    const h = String(fd.get("username")).trim().toLowerCase();
    if (!/^[a-z0-9_]{3,20}$/.test(h)) return setError("Use 3 to 20 letters, numbers or underscores.");
    try {
      await writeBatch(db).set(doc(db, "usernames", h), { uid: user!.uid }).set(doc(db, "profiles", user!.uid), { uid: user!.uid, name: user!.displayName ?? "", username: h }, { merge: true }).commit();
    } catch { setError("That username is taken. Try another."); }
  }
  return (
    <main className="grid min-h-screen place-items-center bg-forest p-6">
      <div className="w-full max-w-sm"><div className="mb-6 flex justify-center"><Logo /></div>
        <Card className="gap-4 p-6"><form action={claim} className="space-y-4">
          <div><h1 className="text-2xl font-bold">Choose your username</h1><p className="mt-1 text-sm text-muted-foreground">Study partners find and add you with this. You can&apos;t change it later.</p></div>
          <div className="space-y-1.5"><Label htmlFor="username">Username</Label><Input id="username" name="username" required maxLength={20} placeholder="ada_codes" autoComplete="off" /></div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button className="w-full">Continue</Button>
        </form></Card>
      </div>
    </main>
  );
}
