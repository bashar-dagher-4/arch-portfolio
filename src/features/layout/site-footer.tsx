import { profile } from "@/config/profile";
import { CopyEmailButton } from "@/features/contact/copy-email-button";
import { en } from "@/i18n/en";
import { Container } from "@/ui/container";

export function SiteFooter() {
  const { title, intro, copy } = en.footer;
  const linkClass = "inline-flex min-h-11 items-center underline underline-offset-4";

  return (
    <footer id="contact" className="bg-band py-16 text-on-band md:py-20">
      <Container>
        <h2 className="font-serif text-3xl">{title}</h2>
        <p className="mt-3 max-w-md">{intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
          <a className={linkClass} href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyEmailButton email={profile.email} labels={copy} />
          <a className={linkClass} href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
          {profile.social.map((item) => (
            <a key={item.label} className={linkClass} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
