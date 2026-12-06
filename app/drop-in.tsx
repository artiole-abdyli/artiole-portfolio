"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function DropIn({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={shown ? "drop-in is-shown" : "drop-in"}>
      {children}
    </span>
  );
}
