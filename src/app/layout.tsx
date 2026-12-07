import ".@/globals.css";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/components/auth-provider";
import { Toaster } from "@/components/ui/sonner";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata = {
  title: "Lumen | Study planner for students and bootcamp learners",
  description: "Track topics and assignments, see deadlines, and study with partners in group chats.",
  verification: { google: "AXP_KxC7DY_7bsknQvQaJYBlTjudgbqJ8AlDl4uPp38" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning className={`${inter.variable} antialiased`}><AuthProvider>{children}</AuthProvider><Toaster /></body></html>;
}
