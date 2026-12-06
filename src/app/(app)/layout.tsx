"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { PageLoader } from "@/components/loader";
import { ProfileGate } from "@/components/profile-gate";
import { Sidebar } from "@/components/sidebar";
import { StudyProvider } from "@/components/study-provider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => { if (!loading && !user) router.replace("/signin"); }, [loading, user, router]);
  if (loading || !user) return <PageLoader full />;
  return (
    <ProfileGate>
      <div className="flex min-h-screen flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 min-w-0 p-6 md:p-8"><StudyProvider>{children}</StudyProvider></main>
      </div>
    </ProfileGate>
  );
}
