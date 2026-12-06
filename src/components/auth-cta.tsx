"use client";
import Link from "next/link";
import { useAuth } from "./auth-provider";
import { Button } from "@/components/ui/button";

// The single entry point: signed-out visitors go to sign in or sign up, signed-in users go straight to the app
export function AuthCta({ label = "Get started free", className = "" }: { label?: string; className?: string }) {
  const { user, loading } = useAuth();
  return (
    <Button asChild size="lg" className={`bg-gold font-semibold text-forest transition hover:-translate-y-0.5 hover:bg-gold/90 ${className}`}>
      <Link href={!loading && user ? "/dashboard" : "/signin"}>{!loading && user ? "Open your dashboard" : label}</Link>
    </Button>
  );
}
