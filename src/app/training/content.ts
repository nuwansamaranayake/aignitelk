// AI Training guides. Each guide is a standalone HTML page in public/training/<slug>.html,
// served at /training/<slug> by nginx (try_files $uri.html). Add a guide: drop its HTML
// in public/training, add an entry here and a <url> in public/sitemap.xml.
export const PAGE_PATH = "/training";

export type Guide = {
  slug: string;
  title: string;
  sinhala?: string;
  summary: string;
  level: string;
  language: string;
  updated: string; // ISO date, shown as "Updated"
  video?: { label: string; url: string };
};

export const intro = {
  eyebrow: "AI Training",
  title: "Free guides for working with AI",
  sub: "Step-by-step guides from our videos and workshops. Every prompt has a Copy button. Open a guide, follow the steps, and make the thing yourself.",
};

export const guides: Guide[] = [
  {
    slug: "claude-remotion-video-guide",
    title: "Make videos with Claude and Remotion",
    sinhala: "Claude එක්ක video හදමු",
    summary:
      "Put your clips in a folder, tell Claude what you want, get a finished MP4. Setup, the simple-vlog skill, every prompt, and fixes for common problems.",
    level: "Beginner",
    language: "Sinhala and English",
    updated: "2026-12-01",
    video: { label: "Here With Nuwan on YouTube", url: "https://www.youtube.com/@HereWithNuwan" },
  },
];
