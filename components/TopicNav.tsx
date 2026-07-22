import { areas } from "@/data/areas";
import { topics } from "@/data/topics";
import Link from "next/link";

export function TopicNav({ activeTopicId }: { activeTopicId?: string }) {
  return (
    <aside className="space-y-4 rounded-md border border-border bg-panel p-4">
      <h2 className="text-sm font-semibold uppercase tracking-normal text-slate-500">
        Study Topics
      </h2>
      <div className="space-y-4">
        {areas.map((area) => (
          <section key={area.id} className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">{area.shortTitle}</h3>
            <div className="space-y-1">
              {topics
                .filter((topic) => topic.areaId === area.id)
                .map((topic) => (
                  <Link
                    key={topic.id}
                    href={`/study/${area.id}/${topic.id}`}
                    className={`block rounded-md px-2 py-1.5 text-sm transition focus-visible:outline-2 ${
                      activeTopicId === topic.id
                        ? "bg-accent-soft font-semibold text-accent-strong"
                        : "text-slate-600 hover:bg-panel-muted hover:text-foreground"
                    }`}
                  >
                    {topic.name}
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </aside>
  );
}
