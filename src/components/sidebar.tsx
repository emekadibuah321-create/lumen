"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { Info, LayoutDashboard, Library, ClipboardList, LogOut, MessagesSquare, Sparkles } from "lucide-react";
import { auth } from "@/lib/firebase";
import { useAuth } from "./auth-provider";
import { useUsername } from "./profile-gate";
import { Logo } from "./logo";

const links = [["/dashboard", "Dashboard", LayoutDashboard], ["/topics", "Topics", Library], ["/assignments", "Assignments", ClipboardList], ["/groups", "Study groups", MessagesSquare], ["/upgrade", "Plans", Sparkles], ["/about", "About", Info]] as const;

export function Sidebar() {
  const path = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const username = useUsername();
  const name = user?.displayName || user?.email || "";
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <aside className="bg-forest text-white md:sticky md:top-0 md:h-screen md:w-64 shrink-0 flex flex-col">
      <div className="border-b border-white/10 p-4"><Logo /></div>
      <nav className="flex md:flex-col gap-1 p-2 overflow-x-auto">
        <p className="hidden md:block px-2 py-2 text-xs text-white/60">Study</p>
        {links.map(([href, label, Icon]) => (
          <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${path === href ? "bg-forest2" : "text-white/85 hover:bg-white/5"}`}><Icon size={16} />{label}</Link>
        ))}
      </nav>
      <div className="mt-auto hidden md:flex items-center gap-3 p-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-xs font-bold text-forest">{initials}</span>
        <div className="min-w-0 text-sm"><p className="truncate font-medium">{user?.displayName || "Student"}</p><p className="truncate text-xs text-white/60">@{username}</p></div>
        <button aria-label="Sign out" onClick={() => signOut(auth).then(() => router.push("/"))} className="ml-auto text-white/60 hover:text-white"><LogOut size={16} /></button>
      </div>
    </aside>
  );
}
