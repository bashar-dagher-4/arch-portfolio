import { Container } from "@/ui/container";
import { DrawingPlaceholder } from "@/ui/drawing-placeholder";

type HeroProps = {
  title: string;
  intro: string;
  drawingLabel: string;
};

/** Presentation only: content arrives through props. */
export function Hero({ title, intro, drawingLabel }: HeroProps) {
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
        </div>
        <DrawingPlaceholder label={drawingLabel} />
      </Container>
    </section>
  );
}
