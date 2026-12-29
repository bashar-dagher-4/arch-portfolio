/** Stands in for a plan or section until the real drawing exists. */
export function DrawingPlaceholder({ label }: { label: string }) {
  return (
    <div className="relative flex aspect-4/3 w-full items-center justify-center border border-ink">
      <svg
        aria-hidden="true"
        viewBox="0 0 4 3"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full stroke-muted"
      >
        <path d="M0 0L4 3M4 0L0 3" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative bg-paper px-3 py-1 text-muted">{label}</span>
    </div>
  );
}
