import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ContentBlock } from "@/components/content-block";
import { SectionDivider } from "@/components/section-divider";
import { SkillRow } from "@/components/skill-row";
import { getExperiences } from "@/lib/content";
import { skills } from "@/content/skills";

const SITE_URL = "https://jubs.studio";
const PAGE_URL = `${SITE_URL}/about/`;
const PAGE_DESCRIPTION =
  "Julia Hoffmann Buratto. CTO at Mutav, leading product at Rivool. Cofounded Notus, launched Chainless on App Store / Play Store with full KYC.";
const OG_IMAGE = "/images/projects/heimdall/cover.png";

export const metadata: Metadata = {
  title: "About — Julia Hoffmann · jubs.studio",
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    siteName: "jubs.studio",
    title: "About — Julia Hoffmann Buratto",
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "About Julia Hoffmann Buratto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoffz_eth",
    creator: "@hoffz_eth",
    title: "About — Julia Hoffmann Buratto",
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default async function AboutPage() {
  const experiences = await getExperiences();
  return (
    <main className="pt-16">
      <Container as="header" variant="narrow" className="py-16">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
          About
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          Julia Hoffmann Buratto
        </h1>
        <div className="mt-4 h-0.5 w-16 bg-secondary" />
        <p className="mt-6 font-mono text-xs uppercase tracking-wider text-muted">
          CTO at Mutav · Product at Rivool · Florianópolis
        </p>
      </Container>

      <SectionDivider />

      <ContentBlock label="Background">
        <p>
          Cofounder & COO at Notus from 2023 to 2025 — a Brazilian crypto fintech — running
          operations through Chainless&apos;s public launch at Blockchain Rio. Before that,
          sole designer for Heimdall (crypto data platform), building a complete
          Figma-to-Tailwind design system. From 2025 to 2026, Design Engineer at Shippit,
          where I led front-end and architecture for BWB Tokenization, a client project.
          Today I am CTO at Mutav (onchain rental-guarantee reserves) and lead product at
          Rivool, a Brazilian fintech.
        </p>
      </ContentBlock>

      <ContentBlock label="What I do">
        <p>
          Product Engineer who ships end-to-end. Cofounded Notus and ran operations as
          COO through Chainless&apos;s launch on App Store / Play Store with full KYC —
          120 onboards on day one at Blockchain Rio. At Shippit I led front-end and
          architecture for BWB Tokenization: authorization system,
          milestone-driven docs, and the production code behind it. Years in Figma
          taught me how systems should feel; now I build them in React, TypeScript,
          and Convex. On the side: component libraries (CypherCN), AI coding tools
          (Get Shit Pretty), and AI rules that teach agents to follow design patterns.
        </p>
      </ContentBlock>

      <ContentBlock label="Get in touch">
        <p>
          Open to interesting conversations — collaboration, technical questions, or just
          trading notes on design engineering and AI tooling. Reach out via{" "}
          <a
            href="https://www.linkedin.com/in/julia-hoffmann-/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:underline"
          >
            LinkedIn
          </a>{" "}
          or{" "}
          <a
            href="https://x.com/hoffz_eth"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:underline"
          >
            X
          </a>
          .
        </p>
      </ContentBlock>

      <SectionDivider />

      <Container as="section" variant="narrow" className="pt-12 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
          Skills
        </p>
      </Container>
      <div aria-hidden className="h-px w-full bg-border" />
      {skills.map((s) => (
        <SkillRow key={s.slug} skill={s} />
      ))}

      <SectionDivider />

      <Container as="section" variant="narrow" className="py-12">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          Recognition
        </p>
        <ul className="flex flex-col gap-4">
          {experiences.map((e) => (
            <li
              key={e.slug}
              className="grid grid-cols-1 gap-1 md:grid-cols-[1fr_auto] md:items-baseline md:gap-6"
            >
              <span className="text-base font-medium">{e.name}</span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                {e.meta}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
