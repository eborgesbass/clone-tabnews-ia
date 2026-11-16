"use client";

import { useCallback, useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

const getViewportSize = () => ({
  width: window.innerWidth,
  height: window.innerHeight,
});

export default function Confetti() {
  const [size, setSize] = useState(getViewportSize);
  const [finished, setFinished] = useState(false);
  const [reducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    let frame = 0;

    const updateSize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setSize(getViewportSize()));
    };

    window.addEventListener("resize", updateSize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const handleConfettiComplete = useCallback(() => setFinished(true), []);

  if (reducedMotion || finished || size.width === 0 || size.height === 0) {
    return null;
  }

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={500}
      gravity={0.25}
      onConfettiComplete={handleConfettiComplete}
    />
  );
}
