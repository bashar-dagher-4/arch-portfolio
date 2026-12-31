/** One look for every control. Works for <button>, <a> and <Link>. */
const base =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-control px-3 font-semibold transition-colors motion-reduce:transition-none md:px-4";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  outline: "border border-ink/30 hover:border-ink hover:bg-ink/5",
  outlineOnBand: "border border-on-band/40 hover:border-on-band hover:bg-on-band/10",
} as const;

export function buttonStyles(variant: keyof typeof variants) {
  return `${base} ${variants[variant]}`;
}
