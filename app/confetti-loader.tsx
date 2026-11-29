"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(() => import("./confetti"), { ssr: false });

export default function ConfettiLoader() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setShouldRender(true), {
        timeout: 2000,
      });

      return () => window.cancelIdleCallback(id);
    }

    const timeoutId = setTimeout(() => setShouldRender(true), 1);

    return () => clearTimeout(timeoutId);
  }, []);

  if (!shouldRender) {
    return null;
  }

  return <Confetti />;
}
