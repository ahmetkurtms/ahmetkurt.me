import Link from "next/link";
import type React from "react";
import LocalTime from "./components/LocalTime";
import WaveText from "./components/WaveText";

const facts: { label: string; value: React.ReactNode }[] = [
  { label: "Currently", value: "Quality Engineering Analyst at Accenture" },
  { label: "Interests", value: "Software testing, web development, computer vision" },
  { label: "Studied", value: "Computer Engineering, Izmir Institute of Technology" },
  {
    label: "Based in",
    value: (
      <>
        Istanbul, Türkiye <span className="px-1 text-muted">/</span> <LocalTime />
      </>
    ),
  },
];

export default function Home() {
  return (
    <div>
      <h1 className="font-display text-[clamp(4rem,25vw,8.5rem)] leading-[0.9] tracking-[-0.03em]">
        <WaveText text="Ahmet" className="block" />
        <WaveText text="Kurt" className="block pl-[0.7em] sm:pl-[1.6em]" />
      </h1>

      <dl className="mt-16 border-t border-line text-[15px]">
        {facts.map(({ label, value }) => (
          <div
            key={label}
            className="grid gap-0.5 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4"
          >
            <dt className="text-sm text-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
        <Link href="/about" className="link">
          More about me →
        </Link>
        <Link href="/contact" className="link">
          Get in touch →
        </Link>
      </div>
    </div>
  );
}
