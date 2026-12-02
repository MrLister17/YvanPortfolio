"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

export function ContactActions() {
  const [status, setStatus] = useState("");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.email);
      setStatus("Email copied.");
    } catch {
      setStatus(`Copy unavailable. Email: ${portfolioConfig.email}`);
    }
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className="contact-actions">
      <a className="button" href={`mailto:${portfolioConfig.email}?subject=${encodeURIComponent("Portfolio inquiry for Lester Yvan P. Ramirez")}`}><Mail aria-hidden="true" /> Email me</a>
      <button className="button button-secondary" onClick={copyEmail}>{status === "Email copied." ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />} {status === "Email copied." ? "Email copied" : "Copy email"}</button>
      <p className={`copy-status ${status ? "copy-status-visible" : ""}`} role="status" aria-live="polite">{status}</p>
    </div>
  );
}
