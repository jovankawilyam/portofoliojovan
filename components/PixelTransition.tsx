'use client';

import React, { useState } from "react";
import { motion } from "framer-motion";

interface PixelTransitionProps {
  firstContent: React.ReactNode;
  secondContent: React.ReactNode;
  gridSize?: number;
  pixelColor?: string;
  once?: boolean;
  animationStepDuration?: number;
  className?: string;
}

export default function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 12,
  pixelColor = "#fff",
  once = false,
  animationStepDuration = 0.3,
  className = ""
}: PixelTransitionProps) {
  const [revealed, setRevealed] = useState(false);

  const squares = Array.from({ length: gridSize * gridSize });

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-xl ${className}`}
      onMouseEnter={() => !once && setRevealed(true)}
      onMouseLeave={() => !once && setRevealed(false)}
    >
      {/* Layer 1: Image */}
      <div className="absolute inset-0 z-10">
        {firstContent}
      </div>

      {/* Pixel Blocks */}
      <div
        className="absolute inset-0 z-20 grid pointer-events-none"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`
        }}
      >
        {squares.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1 }}
            animate={{ opacity: revealed ? 0 : 1 }}
            transition={{
              delay: (i % gridSize) * (animationStepDuration / 8),
              duration: animationStepDuration,
            }}
            style={{ backgroundColor: pixelColor }}
          />
        ))}
      </div>

      {/* Layer 2: Second Content */}
      <div className="absolute inset-0 z-30">
        {secondContent}
      </div>
    </div>
  );
}
