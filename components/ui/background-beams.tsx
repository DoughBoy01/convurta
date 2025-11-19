"use client";
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({ className }: { className?: string }) => {
  const beams = [
    {
      initialX: 10,
      translateX: 10,
      duration: 7,
      repeatDelay: 3,
      delay: 2,
    },
    {
      initialX: 600,
      translateX: 600,
      duration: 3,
      repeatDelay: 3,
      delay: 4,
    },
    {
      initialX: 100,
      translateX: 100,
      duration: 7,
      repeatDelay: 7,
      className: "h-6",
    },
    {
      initialX: 400,
      translateX: 400,
      duration: 5,
      repeatDelay: 14,
      delay: 4,
    },
    {
      initialX: 800,
      translateX: 800,
      duration: 11,
      repeatDelay: 2,
      className: "h-20",
    },
    {
      initialX: 1000,
      translateX: 1000,
      duration: 4,
      repeatDelay: 2,
      className: "h-12",
    },
    {
      initialX: 1200,
      translateX: 1200,
      duration: 6,
      repeatDelay: 4,
      delay: 2,
      className: "h-6",
    },
  ];

  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-black",
        className
      )}
    >
      {beams.map((beam, idx) => (
        <motion.div
          key={`beam-${idx}`}
          initial={{ x: beam.initialX, y: "-200px" }}
          animate={{
            x: beam.translateX,
            y: "1800px",
          }}
          transition={{
            duration: beam.duration || 7,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: beam.delay || 0,
            repeatDelay: beam.repeatDelay || 0,
          }}
          className={cn(
            "absolute top-0 h-2 w-px rounded-full bg-gradient-to-t from-red-500 via-red-400 to-transparent",
            beam.className
          )}
        />
      ))}
    </div>
  );
};
