import Link from "next/link";
import { buttonStyles } from "@/ui/button-styles";
import { Container } from "@/ui/container";
import { MediaFrame } from "@/ui/media";

type HeroProps = {
  title: string;
  intro: string;
  drawingLabel: string;
  cta: string;
};

/** Presentation only: content arrives through props. */
export function Hero({ title, intro, drawingLabel, cta }: HeroProps) {
  return (
    <section aria-labelledby="hero-title">
      <Container className="grid items-center gap-12 py-16 md:grid-cols-[3fr_2fr] md:py-24">
        <div>
          <h1
            id="hero-title"
            className="max-w-[12em] font-serif text-4xl leading-tight font-medium md:text-6xl"
          >
            {title}
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed">{intro}</p>
          <Link href="/#work" className={`${buttonStyles("primary")} mt-8`}>
            {cta}
          </Link>
        </div>
        <MediaFrame media={{ alt: drawingLabel, caption: drawingLabel, width: 1600, height: 1200, fit: "contain" }} />
      </Container>
    </section>
  );
}
