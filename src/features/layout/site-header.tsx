import Link from "next/link";
import { profile } from "@/config/profile";
import { site } from "@/config/site";
import { en } from "@/i18n/en";
import { Container } from "@/ui/container";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  const { links, navLabel, openMenu, closeMenu, cv } = en.header;

  return (
    <header className="border-b border-rule">
      <Container className="flex flex-wrap items-center justify-between gap-2 py-4">
        <Link href="/" className="inline-flex min-h-11 items-center font-serif text-xl">
          {site.name}
        </Link>
        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label={navLabel} className="hidden gap-8 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
          <a href={profile.cvPath} download className="inline-flex min-h-11 items-center bg-accent px-3 text-white md:px-4 hover:bg-accent-strong">
            {cv}
          </a>
          <MobileMenu links={links} navLabel={navLabel} openLabel={openMenu} closeLabel={closeMenu} />
        </div>
      </Container>
    </header>
  );
}
