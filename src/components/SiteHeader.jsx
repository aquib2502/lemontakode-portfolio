"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/content/site";
import CtaLink from "@/components/ui/CtaLink";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the menu when the route changes (adjust state during render, per React guidance)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // lock body scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const isActive = (item) => [item.href, ...(item.also || [])].some((h) => pathname === h || pathname.startsWith(h + "/"));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 border-b ${
        scrolled || open ? "bg-canvas/90 backdrop-blur-md border-line" : "bg-transparent border-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" className="flex items-center gap-2.5" aria-label="LemontaKode — home">
          <Image src="/logo-light-bg-transparent.png" alt="" width={32} height={36} className="h-8 w-auto" priority />
          <span className="text-[1.05rem] font-semibold tracking-tight">
            Lemonta<span className="text-accent-deep">Kode</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  aria-current={isActive(item) ? "page" : undefined}
                  className="relative block px-4 py-2 text-[0.92rem] text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                  {isActive(item) && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-4 -bottom-0.5 h-[2px] bg-accent"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <CtaLink href="/contact" arrow={false} location="header" className="!min-h-10 !px-4 !py-2 !text-[0.88rem]">
            Let&apos;s Talk
          </CtaLink>
          <button
            type="button"
            className="relative -mr-2 grid h-11 w-11 place-items-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden className="relative block h-3 w-6">
              <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            // sized explicitly: the header's backdrop-filter makes it the containing block, so bottom-0 would collapse the panel
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-canvas md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Mobile" className="container-page pt-8">
              <ul className="divide-y divide-line border-y border-line">
                {[{ href: "/", label: "Home" }, ...NAV, { href: "/contact", label: "Let's Talk" }].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                  >
                    <Link href={item.href} className="flex min-h-14 items-center justify-between text-2xl font-medium tracking-tight">
                      {item.label}
                      <span aria-hidden className="text-muted">→</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
