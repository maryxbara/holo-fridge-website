"use client";

import { useEffect, useState } from "react";

type FilmButtonProps = { label: string; sub: string; closeLabel: string };

/** "Watch the film" — opens the 26-second Holo film in a glass modal. */
export default function FilmButton({ label, sub, closeLabel }: FilmButtonProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" className="v4-film" onClick={() => setOpen(true)}>
        <span className="v4-film-btn" aria-hidden>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
        </span>
        <span>
          {label}
          <small>{sub}</small>
        </span>
      </button>
      {open ? (
        <div className="v4-modal" role="dialog" aria-modal="true" aria-label={label} onClick={() => setOpen(false)}>
          <video src="/v4/holo-film.mp4" poster="/v4/holo-film-poster.jpg" autoPlay controls playsInline onClick={(e) => e.stopPropagation()} />
          <button type="button" className="v4-modal-x" aria-label={closeLabel} onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
      ) : null}
    </>
  );
}
