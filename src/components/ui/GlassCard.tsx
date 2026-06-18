import { cn } from "@/lib/utils";
import type { ReactNode, HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingMap = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function GlassCard({ children, className, hover = false, padding = "md", ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-blue-100/80 bg-white/90 backdrop-blur-xl shadow-sm shadow-blue-500/5",
        hover && "transition-all duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/10",
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
