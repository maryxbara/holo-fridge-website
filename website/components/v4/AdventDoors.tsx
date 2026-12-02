"use client";

import { useEffect, useState } from "react";

/** Doors open by date, like the app: on 20 December, doors 1–20 are open. */
export default function AdventDoors() {
  const [opened, setOpened] = useState(0);
  useEffect(() => {
    const now = new Date();
    if (now.getMonth() === 11) setOpened(Math.min(24, now.getDate()));
    else if (now.getMonth() === 0) setOpened(24);
  }, []);
  return (
    <div className="v4-doors" aria-hidden>
      {Array.from({ length: 24 }, (_, i) => i + 1).map((n) => (
        <div key={n} className={`v4-door${n <= opened ? " open" : ""}${n === opened ? " today" : ""}`}>
          {n}
        </div>
      ))}
    </div>
  );
}
