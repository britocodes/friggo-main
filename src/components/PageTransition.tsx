import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right" | "up" | "down" | "none";
}

const variants = {
  initial: (direction: string) => {
    switch (direction) {
      case "left":
        return { x: "100%", opacity: 0.5 };
      case "right":
        return { x: "-100%", opacity: 0.5 };
      case "up":
        return { y: "100%", opacity: 0.5 };
      case "down":
        return { y: "-100%", opacity: 0.5 };
      default:
        return { opacity: 0, scale: 0.98 };
    }
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30,
      mass: 0.8
    }
  },
  exit: (direction: string) => {
    switch (direction) {
      case "left":
        return { x: "-20%", opacity: 0 };
      case "right":
        return { x: "20%", opacity: 0 };
      case "up":
        return { y: "-20%", opacity: 0 };
      case "down":
        return { y: "20%", opacity: 0 };
      default:
        return { opacity: 0, scale: 0.98 };
    }
  }
};

export function PageTransition({
  children,
  className = "",
  direction = "none"
}: PageTransitionProps) {
  return (
    <motion.div
      custom={direction}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      className={`min-h-[var(--100dvh,100dvh)] bg-background pt-safe ${className}`}
    >
      {children}
    </motion.div>
  );
}
