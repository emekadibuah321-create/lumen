import { cn } from "@/lib/utils";

export const Spinner = ({ className }: { className?: string }) => <span role="status" aria-label="Loading" className={cn("inline-block size-5 animate-spin rounded-full border-2 border-teal/25 border-t-teal", className)} />;
export function PageLoader({ full = false }: { full?: boolean }) {
  return <div className={cn("grid place-items-center", full ? "min-h-screen" : "min-h-[50vh]")}><div className="flex flex-col items-center gap-3"><Spinner className="size-10 border-[3px]" /><p className="text-sm text-muted-foreground">Loading…</p></div></div>;
}
