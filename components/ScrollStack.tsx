'use client';

import React from "react";
import { motion } from "framer-motion";

interface ScrollStackProps {
  children: React.ReactNode;
}

export default function ScrollStack({ children }: ScrollStackProps) {
  return <div className="space-y-10">{children}</div>;
}

export function ScrollStackItem({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="p-6 rounded-xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-md"
    >
      {children}
    </motion.div>
  );
}
