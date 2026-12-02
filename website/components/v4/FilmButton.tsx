"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type FilmButtonProps = { label: string; sub: string; closeLabel: string };

/**
 * "Watch the film" — the 26-second Holo film, fullscreen like LEGRAM's.
 * Rendered into <body> so no animated parent can trap the overlay; the frame
 * fits any screen. Esc, Close or a tap outside ends it.
 */
export default function FilmButton({ label, sub, closeLabel }: FilmButtonProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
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
      {open
        ? createPortal(
            <div
              className="v4-video"
              role="dialog"
              aria-modal="true"
              aria-label={label}
              onClick={(e) => {
                if (e.target === e.currentTarget) setOpen(false);
              }}
            >
              <div className="v4-video-frame">
                <video src="/v4/holo-film.mp4" poster="/v4/holo-film-poster.jpg" autoPlay controls playsInline preload="auto" />
              </div>
              <button type="button" className="v4-video-close" aria-label={closeLabel} title={closeLabel} onClick={() => setOpen(false)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
