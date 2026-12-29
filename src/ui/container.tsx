import type { ComponentPropsWithoutRef } from "react";

/** Shared page width and side padding. */
export function Container({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-12 ${className}`} {...props} />;
}
