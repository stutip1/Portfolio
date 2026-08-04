"use client";

import { useEffect, useState } from "react";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const update = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", update);
    return () => window.removeEventListener("mousemove", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-0 hidden h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl md:block"
      style={{
        left: position.x,
        top: position.y,
        background: "#315b4f"
      }}
    />
  );
}
