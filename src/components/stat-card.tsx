import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
export function StatCard({ title, value, description, icon: Icon }: { title: string; value: string; description: string; icon: LucideIcon }) {
  return (
    <Card className="gap-3 p-6">
      <div className="flex items-center justify-between text-sm text-muted-foreground">{title}<span className="grid size-9 place-items-center rounded-lg bg-tint text-teal"><Icon size={16} /></span></div>
      <p className="text-3xl font-semibold mt-3">{value}</p><p className="text-sm text-muted-foreground">{description}</p>
    </Card>
  );
}
