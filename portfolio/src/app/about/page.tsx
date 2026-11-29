import type { Metadata } from "next";
import type React from "react";
import StackGrid, { techStack, tools } from "../components/StackGrid";

export const metadata: Metadata = { title: "About" };

type Role = {
  title: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description?: string;
};

const experience: Role[] = [
  {
    title: "Quality Engineering Analyst",
    company: "Accenture",
    type: "Full-time",
    period: "Nov 2026 - Present",
    location: "Istanbul, Türkiye · On-site",
  },
  {
    title: "Junior Software Engineer",
    company: "Int Tech Solutions",
    type: "Full-time",
    period: "Oct 2026 - Nov 2026",
    location: "Ankara, Türkiye · Remote",
    description: "Developed frontend features for an AI-powered risk analysis platform using React and TypeScript.",
  },
  {
    title: "Test Camp Participant",
    company: "Commencis",
    type: "Part-time",
    period: "Mar 2026 - Apr 2026",
    location: "Istanbul, Türkiye · Remote",
    description: "Completed a software testing program covering QA fundamentals and test design techniques.",
  },
  {
    title: "Frontend Developer Intern",
    company: "Jotform",
    type: "Internship",
    period: "Aug 2025 - Sep 2025",
    location: "İzmir, Türkiye · On-site",
    description: "Built a real-time collaboration feature using React and TypeScript.",
  },
  {
    title: "Software Engineer Intern",
    company: "3 Faktöriyel Bilgi Teknolojileri",
    type: "Part-time",
    period: "Dec 2023 - Jun 2024",
    location: "İzmir, Türkiye · On-site",
    description: "Developed UI with Vue/Nuxt and prepared web documentation.",
  },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-20">
      <h2 className="mb-6 font-display text-3xl tracking-[-0.01em]">{title}</h2>
      {children}
    </section>
  );
}

export default function About() {
  return (
    <div>
      <h1 className="font-display text-6xl tracking-[-0.03em] sm:text-7xl">About</h1>

      <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
        Computer Engineering graduate from IZTECH, currently working as a Quality Engineering
        Analyst at Accenture. Interested in software testing, web development and computer vision.
      </p>

      <Section title="Experience">
        <ol className="border-t border-line">
          {experience.map((r) => (
            <li key={r.company} className="border-b border-line py-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-base font-semibold">{r.title}</h3>
                <span className="shrink-0 text-sm tabular-nums text-muted">{r.period}</span>
              </div>
              <p className="mt-1 text-[15px]">
                {r.company} <span className="text-muted">· {r.type}</span>
              </p>
              <p className="mt-0.5 text-sm text-muted">{r.location}</p>
              {r.description && (
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed">{r.description}</p>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Publication">
        <a
          href="https://ieeexplore.ieee.org/document/11772340"
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-xl border border-line p-5 transition-colors hover:bg-card"
        >
          <p className="text-[15px] font-medium leading-snug">
            Detection and Classification of Aerial Objects Under Multimodal, Multi Resolution, and
            Small Object Conditions
          </p>
          <p className="mt-2 text-sm text-muted">
            IEEE · ASYU 2026{" "}
            <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </p>
        </a>
      </Section>

      <Section title="Tech Stack">
        <StackGrid items={techStack} />
      </Section>

      <Section title="Tools">
        <StackGrid items={tools} />
      </Section>
    </div>
  );
}
