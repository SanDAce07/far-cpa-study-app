"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navGroups = [
  {
    title: "Today",
    items: [{ href: "/", label: "Home" }],
  },
  {
    title: "Learn",
    items: [
      { href: "/study", label: "Study areas" },
      { href: "/course-guide", label: "F1-F6 notes" },
      { href: "/blueprint", label: "Blueprint map" },
    ],
  },
  {
    title: "Practice",
    items: [
      { href: "/practice", label: "MCQs" },
      { href: "/simulations", label: "Simulations" },
      { href: "/drills", label: "Formula drills" },
      { href: "/test-mode", label: "Mini test" },
      { href: "/exam", label: "Full exam" },
    ],
  },
  {
    title: "Review",
    items: [{ href: "/progress", label: "Progress" }],
  },
];

const mobileNavItems = [
  { href: "/", label: "Home" },
  { href: "/study", label: "Study" },
  { href: "/practice", label: "MCQs" },
  { href: "/exam", label: "Exam" },
  { href: "/progress", label: "Progress" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[292px_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <aside className="hidden border-r border-border/80 bg-[linear-gradient(180deg,#ffffff_0%,#fbfcfb_58%,#f0f5f1_100%)] px-5 py-5 shadow-[10px_0_34px_rgba(28,43,39,0.06)] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <BrandLockup />
        <nav aria-label="Primary navigation" className="mt-8 space-y-7">
          {navGroups.map((group) => (
            <section key={group.title}>
              <h2 className="px-3 text-xs font-semibold uppercase tracking-normal text-slate-400">
                {group.title}
              </h2>
              <div className="mt-2 space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    pathname={pathname}
                  />
                ))}
              </div>
            </section>
          ))}
        </nav>
        <div className="mt-auto rounded-md border border-border/80 bg-white/70 p-3 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-normal text-accent-strong">
            Local workspace
          </p>
          <p className="mt-1 text-xs font-medium leading-5 text-slate-500">
            Progress is saved in this browser.
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 shadow-[0_8px_30px_rgba(28,43,39,0.07)] backdrop-blur lg:hidden">
          <div className="px-4 py-3 sm:px-6">
            <BrandLockup />
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 sm:px-6 lg:px-9 lg:py-8"
        >
          {children}
        </main>

        <nav
          aria-label="Mobile primary navigation"
          className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-border bg-white/95 px-2 py-2 shadow-[0_-8px_30px_rgba(28,43,39,0.08)] backdrop-blur lg:hidden"
        >
          {mobileNavItems.map((item) => (
            <MobileNavLink
              key={item.href}
              href={item.href}
              label={item.label}
              pathname={pathname}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}

function BrandLockup() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[linear-gradient(135deg,var(--accent-strong),var(--accent))] text-sm font-bold text-white shadow-[0_12px_24px_rgba(18,103,95,0.2)]">
        FAR
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-bold text-foreground">
          FAR Study Desk
        </span>
        <span className="block truncate text-xs font-medium text-slate-500">
          CPA exam prep workspace
        </span>
      </span>
    </Link>
  );
}

function NavLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const active =
    href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`block rounded-md px-3 py-2.5 text-sm font-semibold transition focus-visible:outline-2 ${
        active
          ? "bg-foreground text-white shadow-[0_10px_22px_rgba(23,33,31,0.14)]"
          : "text-slate-600 hover:bg-white hover:text-foreground hover:shadow-sm"
      }`}
    >
      {label}
    </Link>
  );
}

function MobileNavLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const active =
    href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`mx-1 rounded-md px-2 py-2 text-center text-xs font-semibold transition focus-visible:outline-2 ${
        active
          ? "bg-foreground text-white shadow-sm"
          : "text-slate-600 hover:bg-panel-muted hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}
