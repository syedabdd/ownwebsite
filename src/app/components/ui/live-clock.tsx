"use client";

import { useEffect, useState } from "react";

/** Current time in India (IST), ticking every second. */
const LiveClock = ({ className, seconds = true }: { className?: string; seconds?: boolean }) => {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      ...(seconds ? { second: "2-digit" } : {}),
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()).toUpperCase());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [seconds]);

  return (
    <span className={`tabular-nums ${className ?? ""}`} suppressHydrationWarning>
      {time}
    </span>
  );
};

export default LiveClock;
