"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps {
  children: React.ReactNode;
  className?: string;
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      children,
      className,
      shimmerColor = "#ffffff",
      shimmerSize = "0.1em",
      borderRadius = "0.5rem",
      shimmerDuration = "3s",
      background = "rgba(254, 77, 57, 1)",
      onClick,
      type = "button",
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick}
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background,
          } as React.CSSProperties
        }
        className={cn(
          "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap px-6 py-3 text-white [background:var(--bg)] [border-radius:var(--radius)] transition-all duration-300 hover:scale-105 active:scale-95",
          "before:absolute before:inset-0 before:z-[-1] before:size-full before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-500",
          "before:[background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] before:[translate:-50%_-50%] before:[animation:spin_var(--speed)_linear_infinite]",
          "after:absolute after:inset-[var(--cut)] after:z-[-1] after:rounded-[calc(var(--radius)-var(--cut))] after:[background:var(--bg)]",
          "hover:before:opacity-100",
          className
        )}
      >
        {children}
      </motion.button>
    );
  }
);

ShimmerButton.displayName = "ShimmerButton";
