import { Badge } from "@/components/ui/badge";
const styles: Record<string, string> = {
  Completed: "bg-teal text-white border-transparent", "In progress": "bg-[#fbdc8e] text-forest border-transparent", "Due soon": "bg-[#fbdc8e] text-forest border-transparent",
  Overdue: "bg-red-600 text-white border-transparent", "Not started": "bg-white", Pending: "bg-white",
};
export function StatusBadge({ status }: { status: string }) {
  return <Badge variant="outline" className={`rounded-full ${styles[status]}`}>{status}</Badge>;
}
