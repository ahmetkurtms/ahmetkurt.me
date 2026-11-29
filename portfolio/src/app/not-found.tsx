import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="font-display text-6xl tracking-[-0.03em] sm:text-7xl">Not found</h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
        This page doesn&apos;t exist.
      </p>
      <Link href="/" className="link mt-10 inline-block text-[15px]">
        Back to home →
      </Link>
    </div>
  );
}
