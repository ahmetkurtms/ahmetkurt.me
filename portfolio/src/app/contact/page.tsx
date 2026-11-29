import type { Metadata } from "next";
import { FiArrowUpRight } from "react-icons/fi";

export const metadata: Metadata = { title: "Contact" };

const channels = [
  { label: "Email", href: "mailto:ahmetkurtms@hotmail.com", handle: "ahmetkurtms@hotmail.com", external: false },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmetkurtms/", handle: "in/ahmetkurtms", external: true },
  { label: "GitHub", href: "https://github.com/ahmetkurtms", handle: "@ahmetkurtms", external: true },
];

export default function Contact() {
  return (
    <div>
      <h1 className="font-display text-6xl tracking-[-0.03em] sm:text-7xl">Contact</h1>

      <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
        Feel free to reach out by email or on any of the platforms below.
      </p>

      <ul className="mt-14 border-t border-line">
        {channels.map(({ label, href, handle, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center justify-between gap-4 border-b border-line py-5 sm:py-6"
            >
              <span className="font-display text-2xl transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                {label}
              </span>
              <span className="flex min-w-0 items-center gap-2 text-sm text-muted transition-colors group-hover:text-fg">
                <span className="truncate">{handle}</span>
                <FiArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
