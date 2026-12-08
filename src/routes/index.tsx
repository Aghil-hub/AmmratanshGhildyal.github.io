import { createFileRoute } from "@tanstack/react-router";

import { About, Footer } from "@/components/site/About";
import { Experience } from "@/components/site/Experience";
import { Header } from "@/components/site/Header";
import { Hero, ImpactStrip } from "@/components/site/Hero";
import { MoreWork, SelectedWork } from "@/components/site/Work";
import { LINKS, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

const SHARE_IMAGE = `${SITE_URL}images/og-card.png`;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ammratansh Ghildyal",
  url: SITE_URL,
  image: `${SITE_URL}images/MyImage.jpg`,
  jobTitle: "Product Analyst · BI",
  description: SITE_DESCRIPTION,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Illinois Urbana-Champaign",
  },
  sameAs: [LINKS.linkedin, LINKS.github, LINKS.tableau],
};

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(PERSON_JSON_LD) }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <ImpactStrip />
        <SelectedWork />
        <MoreWork />
        <Experience />
        <About />
      </main>
      <Footer />
    </div>
  );
}
