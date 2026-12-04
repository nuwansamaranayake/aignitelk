import type { Metadata } from "next";
import { Noto_Sans_Sinhala } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { breadcrumbs } from "@/lib/seo";
import { PAGE_PATH, guides, intro } from "./content";

const sinhala = Noto_Sans_Sinhala({ subsets: ["sinhala"], display: "swap" });

const title = "AI Training: free guides | AiGNITE Software";
const description =
  "Free step-by-step AI guides from AiGNITE Software, in Sinhala and English. Make videos with Claude and Remotion, with every prompt ready to copy.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PAGE_PATH },
  openGraph: { title, description, url: PAGE_PATH, siteName: "AiGNITE Software", locale: "en_US", type: "website" },
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function TrainingPage() {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs("AI Training", PAGE_PATH)).replace(/</g, "\\u003c"),
        }}
      />
      <SiteNav />
      <main className="pt-[84px]">
        <section aria-labelledby="training-title" className="mx-auto max-w-6xl px-6 pb-10 pt-10 md:pt-14">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-lk-saffron">{intro.eyebrow}</p>
          <h1 id="training-title" className="mt-3 font-heading text-4xl font-bold tracking-tight text-lk-maroon sm:text-5xl">
            {intro.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">{intro.sub}</p>
        </section>

        <section aria-label="Guides" className="mx-auto max-w-6xl px-6 pb-20">
          <ul className="grid gap-6 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug} className="flex flex-col rounded-2xl border border-border bg-bg-surface p-6 shadow-lk-2">
                <h2 className="font-heading text-2xl font-bold text-text-primary">
                  <a
                    href={`/training/${g.slug}`}
                    className="hover:text-lk-maroon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lk-maroon"
                  >
                    {g.title}
                  </a>
                </h2>
                {g.sinhala && (
                  <p lang="si" className={`mt-1 text-lg text-text-muted ${sinhala.className}`}>
                    {g.sinhala}
                  </p>
                )}
                <p className="mt-3 leading-relaxed text-text-muted">{g.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                  <li className="rounded-full bg-bg-alt px-3 py-1">{g.level}</li>
                  <li className="rounded-full bg-bg-alt px-3 py-1">{g.language}</li>
                  <li className="rounded-full bg-bg-alt px-3 py-1">Updated {formatDate(g.updated)}</li>
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={`/training/${g.slug}`}
                    className="inline-flex items-center justify-center rounded-lg bg-lk-maroon px-5 py-2.5 font-semibold text-white transition-colors hover:bg-lk-maroon-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lk-maroon"
                  >
                    Open the guide
                  </a>
                  {g.video && (
                    <a
                      href={g.video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-lk-maroon underline-offset-4 hover:underline"
                    >
                      {g.video.label}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
