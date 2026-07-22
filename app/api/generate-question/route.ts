import { USE_AI_GENERATION } from "@/lib/config";

export async function POST() {
  return Response.json(
    {
      enabled: USE_AI_GENERATION,
      message:
        "AI-generated questions are not implemented in v1. The app currently uses the fixed FAR question bank.",
    },
    { status: 501 },
  );
}
