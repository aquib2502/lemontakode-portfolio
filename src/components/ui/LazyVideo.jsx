"use client";

import { useEffect, useRef } from "react";

/** Muted looping product recording. Plays only while visible; stays on first frame for reduced-motion users. */
export default function LazyVideo({ src, poster, alt, className = "", active = true }) {
  const ref = useRef(null);
  const visible = useRef(false);
  const wanted = useRef(active);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting && wanted.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  // `active` lets a parent (e.g. the carousel) play only the focused recording.
  useEffect(() => {
    wanted.current = active;
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (active && visible.current) video.play().catch(() => {});
    else if (!active) video.pause();
  }, [active]);

  return (
    <video
      ref={ref}
      className={className}
      src={poster ? src : `${src}#t=0.1`}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      role="img"
    />
  );
}
