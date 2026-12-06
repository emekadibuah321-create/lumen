"use client";
import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { cn } from "@/lib/utils";
export function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root className={cn("peer size-5 shrink-0 rounded border border-input shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=checked]:bg-teal data-[state=checked]:text-white data-[state=checked]:border-navy", className)} {...props}>
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-xs">✓</CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
