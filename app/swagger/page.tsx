"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

declare global {
  interface Window {
    SwaggerUIBundle?: any;
  }
}

export default function SwaggerPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/swagger-ui-dist@5/swagger-ui.css";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js";
    script.async = true;
    script.onload = () => {
      if (window.SwaggerUIBundle && containerRef.current) {
        window.SwaggerUIBundle({
          url: "/api/swagger",
          domNode: containerRef.current,
          deepLinking: true,
          requestInterceptor: (req: any) => {
            req.credentials = "include";
            return req;
          },
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      css.remove();
      script.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-slate-900 text-white px-6 py-3 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="font-bold text-sm">ShopSavy Retail OS — API Docs</span>
          <span className="rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 text-xs">
            OpenAPI 3.0
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <Link href="/login" className="text-indigo-300 hover:text-white">
            Admin Sign In
          </Link>
          <Link href="/" className="text-slate-300 hover:text-white">
            Dashboard →
          </Link>
        </div>
      </div>
      <div ref={containerRef} />
    </div>
  );
}
