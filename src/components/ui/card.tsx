import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <article
      className={cn("rounded-lg border border-zinc-200 bg-white p-5", className)}
      {...props}
    />
  );
}
