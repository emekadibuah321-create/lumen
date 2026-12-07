"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, updateProfile } from "firebase/auth";
import { auth, google } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";

export default function SignIn() {
  const router = useRouter();
  const [up, setUp] = useState(false);
  const [error, setError] = useState("");
  const go = async (fn: () => Promise<unknown>) => {
    setError("");
    try { await fn(); router.push("/dashboard"); } catch (e) { const c = (e as { code?: string }).code; setError(c === "auth/popup-closed-by-user" ? "" : c === "auth/invalid-credential" ? "Incorrect email or password." : c === "auth/email-already-in-use" ? "That email already has an account." : "Something went wrong. Please try again."); }
  };
  const submit = (fd: FormData) => go(async () => {
    const email = String(fd.get("email")), pw = String(fd.get("password"));
    if (!up) return signInWithEmailAndPassword(auth, email, pw);
    const { user } = await createUserWithEmailAndPassword(auth, email, pw);
    await updateProfile(user, { displayName: String(fd.get("name")) });
  });
  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-forest p-6">
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
    <div className="blob absolute -left-20 -top-20 h-80 w-80 rounded-full bg-primary/60 blur-3xl" />
    <div className="blob blob-delay absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-gold/30 blur-3xl" />
    <div className="blob blob-slow absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-teal/50 blur-3xl" />
  </div>
      <div className="w-full max-w-sm"><div className="mb-6 flex justify-center"><Logo /></div>
        <Card className="gap-4 p-6">
          <div><h1 className="text-2xl font-bold">{up ? "Create your account" : "Welcome back"}</h1><p className="text-sm text-muted-foreground">Sign in to see your topics and assignments.</p></div>
          <Button variant="outline" onClick={() => go(() => signInWithPopup(auth, google))}>Continue with Google</Button>
          <form action={submit} className="space-y-3">
            {up && <div className="space-y-1.5"><Label htmlFor="name">Full name</Label><Input id="name" name="name" required /></div>}
            <div className="space-y-1.5"><Label htmlFor="email">Email address</Label><Input id="email" name="email" type="email" required /></div>
            <div className="space-y-1.5"><Label htmlFor="password">Password</Label><Input id="password" name="password" type="password" minLength={6} required /></div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button className="w-full">{up ? "Create account" : "Sign in"}</Button>
          </form>
          <button onClick={() => setUp(!up)} className="text-sm text-teal underline">{up ? "Already have an account? Sign in" : "New here? Create an account"}</button>
        </Card>
      </div>
    </main>
  );
}
