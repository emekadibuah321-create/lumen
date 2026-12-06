import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
export function EmptyState({ icon: Icon, title, text, action, onAction }: { icon: LucideIcon; title: string; text: string; action: string; onAction: () => void }) {
  return (
    <div className="fade-up mt-6 grid place-items-center rounded-2xl border border-dashed bg-white p-12 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-tint text-teal"><Icon size={22} /></span>
      <h2 className="mt-4 text-xl font-bold">{title}</h2><p className="mt-1 max-w-sm text-sm text-muted-foreground">{text}</p>
      <Button className="mt-5" onClick={onAction}>{action}</Button>
    </div>
  );
}
