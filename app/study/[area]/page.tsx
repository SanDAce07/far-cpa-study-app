import { PageHeader } from "@/components/PageHeader";
import { getArea } from "@/data/areas";
import { getTopicsByArea } from "@/data/topics";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { AreaId } from "@/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ area: "area-1" }, { area: "area-2" }, { area: "area-3" }];
}

export default async function StudyAreaPage({
  params,
}: {
  params: Promise<{ area: AreaId }>;
}) {
  const { area: areaId } = await params;
  const area = getArea(areaId);
  if (!area) {
    notFound();
  }

  const areaTopics = getTopicsByArea(area.id);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={area.weight}
        title={area.title}
        description={area.description}
      />
      <section className="grid gap-3">
        {areaTopics.map((topic) => (
          <article
            key={topic.id}
            className="rounded-md border border-border bg-panel p-4 shadow-sm transition hover:border-accent/40 hover:shadow-[var(--shadow-soft)]"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {topic.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {topic.summary}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link
                  href={`/study/${area.id}/${topic.id}`}
                  className="rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong focus-visible:outline-2"
                >
                  Study
                </Link>
                <Link
                  href={`/practice/${topic.id}`}
                  className="rounded-md border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-2"
                >
                  Practice
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
