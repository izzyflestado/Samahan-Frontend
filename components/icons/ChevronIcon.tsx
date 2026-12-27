// Right-pointing chevron used by the card arrow and the gallery buttons.
export default function ChevronIcon({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`size-4 ${flip ? "rotate-180" : ""}`}>
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
