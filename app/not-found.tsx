import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-md border border-border bg-panel p-6 shadow-[var(--shadow-card)]">
      <p className="text-sm font-semibold uppercase tracking-normal text-accent-strong">
        Page not found
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-foreground">
        This study page is not in the FAR desk.
      </h1>
      <p className="mt-3 text-base leading-7 text-slate-600">
        The topic, simulation, or guide may have moved. Return to the dashboard
        or browse the full study library.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/"
          className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-strong focus-visible:outline-2"
        >
          Dashboard
        </Link>
        <Link
          href="/study"
          className="rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
        >
          Study library
        </Link>
      </div>
    </div>
  );
}
