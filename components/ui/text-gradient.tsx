"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const GradientText = ({
  children,
  className,
  animate = true,
}: {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}) => {
  const Component = animate ? motion.span : "span";

  return (
    <Component
      className={cn(
        "bg-gradient-to-r from-red-500 via-red-600 to-orange-500 bg-clip-text text-transparent",
        animate && "bg-[length:200%_auto] animate-[gradient_3s_ease_infinite]",
        className
      )}
    >
      {children}
    </Component>
  );
};
