import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FAR Study Desk",
    short_name: "FAR Desk",
    description:
      "CPA FAR study guides, MCQs, simulations, formula drills, exam rehearsal, and progress tracking.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f4f7f8",
    theme_color: "#0b7568",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
