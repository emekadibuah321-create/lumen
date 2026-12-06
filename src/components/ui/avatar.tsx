"use client";
import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";
export const Avatar = ({ className, ...p }: React.ComponentProps<typeof AvatarPrimitive.Root>) => <AvatarPrimitive.Root className={cn("relative flex size-8 shrink-0 overflow-hidden rounded-full", className)} {...p} />;
export const AvatarImage = ({ className, ...p }: React.ComponentProps<typeof AvatarPrimitive.Image>) => <AvatarPrimitive.Image className={cn("aspect-square size-full", className)} {...p} />;
export const AvatarFallback = ({ className, ...p }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) => <AvatarPrimitive.Fallback className={cn("bg-white flex size-full items-center justify-center rounded-full font-bold", className)} {...p} />;
