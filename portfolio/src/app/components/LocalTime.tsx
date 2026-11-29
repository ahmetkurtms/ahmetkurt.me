"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Istanbul",
  hour: "2-digit",
  minute: "2-digit",
});

// Rendered only after mount (server has no idea of "now"), with a fixed
// width so the line doesn't shift when the time appears.
export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-block w-[5ch] tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}
