"use client";

// Privacy-conscious, aggregate-only event tracking.
// No cookies, no identifiers, no personal data — just the event name and a few
// non-identifying properties (page path, CTA label, step number).
export function track(event, props = {}) {
  if (typeof window === "undefined") return;
  try {
    const body = JSON.stringify({ event, props, path: window.location.pathname });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/events", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } });
    }
  } catch {
    /* analytics must never break the page */
  }
}
