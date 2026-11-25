"use client";

import { useEffect, useState } from "react";

export default function PageConfetti() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [Confetti, setConfetti] = useState(null);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (motionPreference.matches) return;

    const updateDimensions = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    let idleId;
    let timeoutId;
    const loadConfetti = () => {
      import("react-confetti").then((module) =>
        setConfetti(() => module.default),
      );
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(loadConfetti, { timeout: 2000 });
    } else {
      timeoutId = window.setTimeout(loadConfetti, 1000);
    }

    return () => {
      window.removeEventListener("resize", updateDimensions);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  if (!Confetti || !dimensions.width || !dimensions.height) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      <Confetti
        width={dimensions.width}
        height={dimensions.height}
        numberOfPieces={100}
        recycle={false}
        gravity={0.16}
      />
    </div>
  );
}
