import { useEffect } from "react";
import { X, Clock, Tag, CheckCircle2 } from "lucide-react";
import type { ResearchNote } from "../engine/types";

interface ResearchModalProps {
  note: ResearchNote | null;
  onClose: () => void;
}

export function ResearchModal({ note, onClose }: ResearchModalProps) {
  useEffect(() => {
    if (!note) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [note, onClose]);

  if (!note) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-modal-title"
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-champagne/25 bg-surface p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close research note"
          className="absolute right-4 top-4 rounded-lg border border-white/10 p-2 text-ivory/70 transition hover:border-champagne/40 hover:text-ivory"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-champagne">
          <span className="rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 font-medium">
            {note.category}
          </span>
          <span className="font-mono text-ivory/60">{note.date}</span>
          <span className="inline-flex items-center gap-1 font-mono text-ivory/60 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            {note.readMinutes} min read
          </span>
        </div>

        <h3
          id="research-modal-title"
          className="text-xl font-semibold leading-snug text-ivory md:text-2xl"
        >
          {note.title}
        </h3>

        <p className="mt-4 text-sm leading-relaxed text-ivory/80 md:text-base">
          {note.summary}
        </p>

        <div className="mt-6 rounded-xl border border-white/10 bg-obsidian/60 p-5">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-champagne">
            Key Engineering Takeaways
          </h4>
          <ul className="space-y-2.5">
            {note.keyTakeaways.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ivory/85"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Tag className="h-3.5 w-3.5 text-ivory/50" />
          {note.stack.map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-ivory/75"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
