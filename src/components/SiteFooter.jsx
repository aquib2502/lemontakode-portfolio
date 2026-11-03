"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/content/site";

const WORD = "LEMONTAKODE".split("");

export default function SiteFooter() {
  const pathname = usePathname();
  const mark = useRef(null);

  // GSAP: letters rise into place as the wordmark scrolls into view (skipped for reduced motion).
  useEffect(() => {
    const el = mark.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx;
    let off = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (off) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo("[data-l]", { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.045, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      }, el);
    })();
    return () => {
      off = true;
      ctx && ctx.revert();
    };
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  const links = [...NAV, { href: "/case-studies", label: "Case Studies" }, { href: "/business-solutions", label: "Business" }, { href: "/personal-solutions", label: "Personal" }, { href: "/privacy", label: "Privacy" }];
  const socials = [
    SITE.linkedin && { href: SITE.linkedin, label: "LinkedIn" },
    SITE.github && { href: SITE.github, label: "GitHub" },
  ].filter(Boolean);

  return (
    <footer className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden className="grid-paper-dark absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <svg aria-hidden className="absolute -right-20 top-10 -z-10 h-[28rem] w-[28rem] text-white/[0.06]" viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="2" />
        <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="container-page pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[clamp(2rem,4.6vw,3.8rem)] font-semibold leading-[1] tracking-[-0.04em]">
              Technology should remove complexity,<br className="hidden sm:block" /> <span className="text-lemon">not add to it.</span>
            </p>
            <Link href="/contact" className="btn btn-yellow mt-10">
              Start a project
              <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-5">
            <nav aria-label="Footer">
              <h2 className="eyebrow !text-white/50">Explore</h2>
              <ul className="mt-5 space-y-1.5">
                {links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="inline-block py-1 text-[0.98rem] text-white/85 hover:text-lemon">{l.label}</Link></li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="eyebrow !text-white/50">Get in touch</h2>
              <ul className="mt-5 space-y-1.5 text-[0.98rem]">
                <li><a href={`mailto:${SITE.email}`} className="inline-block break-all py-1 text-white/85 hover:text-lemon">{SITE.email}</a></li>
                {SITE.phone && <li><a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="inline-block py-1 text-white/85 hover:text-lemon">{SITE.phone}</a></li>}
                {socials.map((s) => (
                  <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-white/85 hover:text-lemon">{s.label} ↗</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[0.82rem] text-white/55">
          <span className="flex items-center gap-3"><Image src="/logo-dark-bg-transparent.png" alt="" width={22} height={26} className="h-6 w-auto" />Make work simpler. Make life easier.</span>
          <span>© {new Date().getFullYear()} LemontaKode Tech</span>
        </div>
      </div>

      {/* Signature wordmark: spans the viewport, cropped at the bottom edge */}
      <div ref={mark} aria-hidden className="relative mt-6 select-none overflow-hidden">
        <p className="whitespace-nowrap text-center font-semibold uppercase leading-[0.78] tracking-[-0.06em] text-[13.4vw] -mb-[1.7vw] translate-y-[0.5vw]" style={{ color: "#ffc928" }}>
          {WORD.map((c, i) => (
            <span key={i} data-l className="inline-block" style={{ color: i >= 7 ? "#ffffff" : undefined }}>{c}</span>
          ))}
        </p>
      </div>
    </footer>
  );
}
