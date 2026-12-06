import { cn } from "@/lib/utils";
export function Progress({ value, className }: { value: number; className?: string }) {
  return <div role="progressbar" aria-valuenow={value} className={cn("h-2 rounded-full bg-track", className)}><div className="h-full rounded-full bg-teal" style={{ width: `${value}%` }} /></div>;
}
