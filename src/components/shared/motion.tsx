"use client";

import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/app-context";
import {
  fadeUp,
  pageTransition,
  staggerContainer,
  staggerItem,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Respects Settings → Reduce motion via MotionConfig. */
export function AppMotionProvider({ children }: { children: React.ReactNode }) {
  const { prefs } = useApp();
  return (
    <MotionConfig
      reducedMotion={prefs.accessibility.reduceMotion ? "always" : "user"}
    >
      {children}
    </MotionConfig>
  );
}

export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      variants={pageTransition}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </motion.div>
  );
}

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  /** When true, animate when scrolled into view instead of on mount. */
  inView?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  inView = false,
  ...props
}: RevealProps) {
  const common = {
    variants: fadeUp,
    className,
    transition: { delay },
    ...props,
  };

  if (inView) {
    return (
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-48px" }}
        {...common}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div initial="hidden" animate="show" {...common}>
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  inView = true,
}: {
  children: React.ReactNode;
  className?: string;
  inView?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      {...(inView
        ? { whileInView: "show", viewport: { once: true, margin: "-40px" } }
        : { animate: "show" })}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

export function HoverLift({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={cn(className)}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      {children}
    </motion.div>
  );
}
