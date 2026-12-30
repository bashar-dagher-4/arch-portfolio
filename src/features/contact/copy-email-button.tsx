"use client";

import { useState } from "react";

type CopyEmailButtonProps = {
  email: string;
  labels: { idle: string; done: string; failed: string };
};

export function CopyEmailButton({ email, labels }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<keyof CopyEmailButtonProps["labels"]>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button type="button" onClick={copy} className="min-h-11 cursor-pointer border border-on-band/60 px-4">
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
