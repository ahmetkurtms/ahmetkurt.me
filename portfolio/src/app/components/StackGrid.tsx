export type StackItem = { name: string; icon: string };

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

export const techStack: StackItem[] = [
  { name: "C#", icon: devicon("csharp/csharp-original.svg") },
  { name: "Python", icon: devicon("python/python-original.svg") },
  { name: "HTML", icon: devicon("html5/html5-original.svg") },
  { name: "CSS", icon: devicon("css3/css3-original.svg") },
  { name: "JavaScript", icon: devicon("javascript/javascript-original.svg") },
  { name: "React", icon: devicon("react/react-original.svg") },
  { name: "PostgreSQL", icon: devicon("postgresql/postgresql-original.svg") },
];

export const tools: StackItem[] = [
  { name: "Git", icon: devicon("git/git-original.svg") },
  { name: "Playwright", icon: devicon("playwright/playwright-original.svg") },
  { name: "Postman", icon: devicon("postman/postman-original.svg") },
  { name: "Bruno", icon: "https://raw.githubusercontent.com/usebruno/bruno/main/assets/images/logo-transparent.png" },
  { name: "Azure DevOps", icon: devicon("azuredevops/azuredevops-original.svg") },
  { name: "Figma", icon: devicon("figma/figma-original.svg") },
];

export default function StackGrid({ items }: { items: StackItem[] }) {
  return (
    <ul className="grid grid-cols-4 gap-x-3 gap-y-5 sm:grid-cols-7">
      {items.map(({ name, icon }) => (
        <li key={name} className="group flex flex-col items-center gap-2">
          <div className="grid h-14 w-14 place-items-center rounded-xl border border-line bg-card transition-transform duration-300 group-hover:-translate-y-0.5">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static logos from a CDN */}
            <img src={icon} alt="" width={28} height={28} loading="lazy" className="h-7 w-7 object-contain grayscale transition duration-300 group-hover:grayscale-0 [@media(hover:none)]:grayscale-0" />
          </div>
          <span className="text-center text-xs text-muted">{name}</span>
        </li>
      ))}
    </ul>
  );
}
