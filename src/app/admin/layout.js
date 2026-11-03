import Link from "next/link";
import { getSession } from "@/lib/auth";
import { logout } from "./actions";

export const metadata = { title: "Leads", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }) {
  const session = await getSession();
  return (
    <div className="min-h-svh bg-surface">
      <header className="border-b border-line bg-canvas">
        <div className="container-page flex h-14 items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2 text-[0.95rem] font-semibold tracking-tight">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-accent" /> LemontaKode <span className="font-normal text-muted">/ Leads</span>
          </Link>
          {session && (
            <div className="flex items-center gap-4 text-[0.85rem]">
              <span className="hidden text-muted sm:inline">{session.email} · {session.role}</span>
              <form action={logout}><button className="link-u cursor-pointer">Sign out</button></form>
            </div>
          )}
        </div>
      </header>
      <div className="container-page py-8 md:py-10">{children}</div>
    </div>
  );
}
