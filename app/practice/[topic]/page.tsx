import { PracticeClient } from "@/components/PracticeClient";
import { getTopic, topics } from "@/data/topics";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((topic) => ({ topic: topic.id }));
}

export default async function PracticeTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic: topicId } = await params;
  const topic = getTopic(topicId);
  if (!topic) {
    notFound();
  }

  return (
    <PracticeClient initialAreaId={topic.areaId} initialTopicId={topic.id} />
  );
}
