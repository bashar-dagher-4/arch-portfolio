"use client";

import { buttonStyles } from "@/ui/button-styles";
import Link from "next/link";
import { useEffect, useRef } from "react";

type MobileMenuProps = {
  links: ReadonlyArray<{ href: string; label: string }>;
  navLabel: string;
  openLabel: string;
  closeLabel: string;
};

/** A native modal <dialog> provides focus containment, Escape and focus restore. */
export function MobileMenu({ links, navLabel, openLabel, closeLabel }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    // An open modal would block the page if the screen grows past the mobile layout.
    const desktop = window.matchMedia?.("(min-width: 768px)");
    const onChange = () => desktop?.matches && close();
    desktop?.addEventListener("change", onChange);
    return () => desktop?.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        className={buttonStyles("outline")}
        onClick={() => dialog.current?.showModal()}
      >
        {openLabel}
      </button>
      <dialog
        ref={dialog}
        aria-label={navLabel}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-paper p-5 text-ink"
      >
        <div className="flex justify-end">
          <button type="button" className={buttonStyles("outline")} onClick={close}>
            {closeLabel}
          </button>
        </div>
        <nav aria-label={navLabel}>
          <ul className="mt-8 divide-y divide-rule border-y border-rule">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="block py-5 font-serif text-3xl">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
