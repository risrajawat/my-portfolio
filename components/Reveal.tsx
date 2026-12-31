"use client";
import { motion, MotionConfig } from "motion/react";

const offset = { left: { x: -100 }, right: { x: 100 }, up: { y: 60 } };

export default function Reveal({ children, from = "up", delay = 0, className }: { children: React.ReactNode; from?: keyof typeof offset; delay?: number; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ opacity: 0, ...offset[from] }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: false, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: "easeOut" }}>{children}</motion.div>
    </MotionConfig>
  );
}
