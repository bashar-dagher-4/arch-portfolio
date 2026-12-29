import { Hero } from "@/features/home/hero";
import { en } from "@/i18n/en";

export default function HomePage() {
  return <Hero {...en.hero} />;
}
