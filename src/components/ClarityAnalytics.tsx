"use client";

import { useEffect } from "react";

export default function ClarityAnalytics() {
  useEffect(() => {
    const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
    if (!projectId) return;

    // Inject Microsoft Clarity script only once
    if (typeof window === "undefined") return;
    if ((window as Record<string, unknown>)["clarity"]) return;

    (function (
      c: Record<string, unknown>,
      l: Document,
      a: string,
      r: string,
      i: string
    ) {
      c[a] =
        c[a] ||
        function (...args: unknown[]) {
          ((c[a] as { q: unknown[] }).q =
            (c[a] as { q: unknown[] }).q || []).push(args);
        };
      const t = l.createElement(r) as HTMLScriptElement;
      t.async = true;
      t.src = "https://www.clarity.ms/tag/" + i;
      const y = l.getElementsByTagName(r)[0];
      y.parentNode!.insertBefore(t, y);
    })(
      window as unknown as Record<string, unknown>,
      document,
      "clarity",
      "script",
      projectId
    );
  }, []);

  return null;
}
