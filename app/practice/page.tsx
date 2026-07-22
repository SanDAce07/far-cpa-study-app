import { PracticeClient } from "@/components/PracticeClient";
import { areas } from "@/data/areas";
import { topics } from "@/data/topics";
import type { AreaId } from "@/types";

export default async function PracticePage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string; topic?: string }>;
}) {
  const params = await searchParams;
  const initialAreaId = areas.some((area) => area.id === params.area)
    ? (params.area as AreaId)
    : undefined;
  const initialTopicId = topics.some((topic) => topic.id === params.topic)
    ? params.topic
    : undefined;

  return (
    <PracticeClient
      initialAreaId={initialAreaId}
      initialTopicId={initialTopicId}
    />
  );
}
