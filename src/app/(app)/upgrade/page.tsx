"use client";
import Script from "next/script";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { useStudy } from "@/components/study-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FREE_LIMIT, PRO_PRICE } from "@/lib/data";

type Pop = new () => { newTransaction: (o: object) => void };
export default function Upgrade() {
  const { user } = useAuth();
  const { pro, upgrade } = useStudy();
  function pay() {
    const P = (window as unknown as { PaystackPop?: Pop }).PaystackPop;
    const key = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
    if (!P || !key) return toast.error("Payments are not configured yet. Add your Paystack public key.");
    new P().newTransaction({
      key, email: user!.email, amount: PRO_PRICE * 100, currency: "NGN",
      onSuccess: async (t: { reference: string }) => {
        const r = await fetch(`/api/paystack/verify?reference=${t.reference}`).then((x) => x.json()).catch(() => ({ ok: false }));
        if (r.ok) { upgrade(); toast.success("Welcome to Lumen Pro!"); } else toast.error("We could not confirm that payment.");
      },
      onCancel: () => toast("Payment cancelled"),
    });
  }
  const free = [`Up to ${FREE_LIMIT} topics`, `Up to ${FREE_LIMIT} assignments`, "Study groups and chat"];
  const prof = ["Unlimited topics", "Unlimited assignments", "Study groups and chat", "Support the product"];
  return (
    <div>
      <Script src="https://js.paystack.co/v2/inline.js" strategy="afterInteractive" />
      <h1 className="fade-up text-4xl font-bold">Plans</h1><p className="fade-up mt-2 text-muted-foreground">Start free. Upgrade when your syllabus outgrows it.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Card className="fade-up gap-4 p-6"><h2 className="text-xl font-bold">Free</h2><p className="text-3xl font-bold">₦0</p><ul className="space-y-2 text-sm">{free.map((x) => <li key={x} className="flex gap-2"><Check size={16} className="text-teal" />{x}</li>)}</ul></Card>
        <Card className="fade-up gap-4 border-teal p-6" style={{ animationDelay: "80ms" }}><h2 className="flex items-center gap-2 text-xl font-bold"><Sparkles size={18} className="text-gold" />Lumen Pro</h2><p className="text-3xl font-bold">₦{PRO_PRICE.toLocaleString()}<span className="text-sm font-normal text-muted-foreground"> / month</span></p>
          <ul className="space-y-2 text-sm">{prof.map((x) => <li key={x} className="flex gap-2"><Check size={16} className="text-teal" />{x}</li>)}</ul>
          {pro ? <p className="rounded-md bg-tint p-3 text-sm font-medium text-teal">You are on Lumen Pro. Thank you!</p> : <Button onClick={pay}>Pay ₦{PRO_PRICE.toLocaleString()} with Paystack</Button>}</Card>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Test mode: use Paystack&apos;s test card numbers. No real money moves with a test key.</p>
    </div>
  );
}
