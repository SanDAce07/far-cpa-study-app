import Link from "next/link";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/study", label: "Study" },
  { href: "/course-guide", label: "F1-F6" },
  { href: "/practice", label: "Practice" },
  { href: "/simulations", label: "Sims" },
  { href: "/drills", label: "Drills" },
  { href: "/exam", label: "Exam" },
  { href: "/blueprint", label: "Blueprint" },
  { href: "/progress", label: "Progress" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-panel">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <Link href="/" className="flex flex-col">
            <span className="text-lg font-semibold tracking-normal text-foreground">
              FAR Study Desk
            </span>
            <span className="text-sm text-slate-600">
              CPA Financial Accounting and Reporting
            </span>
          </Link>
          <nav aria-label="Primary navigation" className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md border border-border px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-accent hover:bg-accent-soft hover:text-accent-strong focus-visible:outline-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
